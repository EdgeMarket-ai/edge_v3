import { CheckIcon, ClockIcon, CloseIcon, TargetIcon } from "@/components/icons";
import { VALIDATION_HISTORY_COPY } from "@/constants/validations";

function ringIcon(Icon, tone) {
  return (
    <span className={`grid size-full place-items-center rounded-full border-[2.5px] ${tone}`}>
      <Icon className="size-1/2" strokeWidth={3} />
    </span>
  );
}

/**
 * Totals row: Total, Correct, Incorrect, Pending and Accuracy (correct out of
 * total). Five columns with dividers at every size; phones get smaller type.
 */
export default function HistoryStats({ stats }) {
  const accuracy = stats.total ? Math.round((stats.correct / stats.total) * 100) : 0;
  const items = [
    { id: "total", value: stats.total, label: VALIDATION_HISTORY_COPY.totalLabel, icon: <TargetIcon className="size-full text-primary" /> },
    { id: "correct", value: stats.correct, label: VALIDATION_HISTORY_COPY.correctLabel, icon: ringIcon(CheckIcon, "border-success text-success") },
    { id: "incorrect", value: stats.incorrect, label: VALIDATION_HISTORY_COPY.incorrectLabel, icon: ringIcon(CloseIcon, "border-danger text-danger") },
    { id: "pending", value: stats.pending, label: VALIDATION_HISTORY_COPY.pendingLabel, icon: <ClockIcon glow className="size-[130%] text-gold" /> },
    { id: "accuracy", value: `${accuracy}%`, label: VALIDATION_HISTORY_COPY.accuracyLabel, icon: <TargetIcon className="size-full text-primary" /> },
  ];

  return (
    <ul className="card-neon-blue grid grid-cols-5 divide-x divide-divider/25 rounded-[22px] border-2 border-menu-line px-1 py-3 md:px-2 md:py-4">
      {items.map(({ id, value, label, icon }) => (
        <li key={id} className="flex min-w-0 items-center justify-center gap-1.5 px-1 md:gap-3 md:px-3">
          <span aria-hidden="true" className="grid size-6 shrink-0 place-items-center md:size-11">
            {icon}
          </span>
          <span className="flex min-w-0 flex-col leading-tight">
            <strong className="text-base font-bold text-primary md:text-3xl">{value}</strong>
            <span className="text-10 text-body/80 md:text-sm">{label}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}
