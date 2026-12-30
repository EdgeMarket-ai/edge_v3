import { CheckIcon, CloseIcon } from "@/components/icons";

/** Green tick for gained reputation, red cross for lost, grey dot for none. `className` sets its size. */
export default function StatusDot({ points, className = "size-6" }) {
  const shape = `grid shrink-0 place-items-center rounded-full ${className}`;
  if (!points) return <span aria-hidden="true" className={`${shape} bg-neutral-outline`} />;

  const Mark = points > 0 ? CheckIcon : CloseIcon;
  return (
    <span aria-hidden="true" className={`${shape} text-white ${points > 0 ? "bg-status-good" : "bg-status-bad"}`}>
      <Mark strokeWidth={3} className="size-3/5" />
    </span>
  );
}
