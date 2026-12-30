/**
 * Body of the step-by-step "Connect with …" modals (X, Telegram): numbered steps,
 * each with its icon, then the yellow Connect button and Cancel.
 * - `steps`: [{ id, icon, label, compact }]; `icons` maps each step's `icon` to an element.
 *   `compact` sets a long label smaller so it stays on one line (as in the Telegram design).
 * - `pendingLabel` replaces `connectLabel` and the button is off while `pending`.
 * - `connectIcon` sits before `connectLabel` on the Connect button.
 */
export default function ConnectSteps({ stepsLabel, steps, icons, connectIcon, connectLabel, pendingLabel, pending = false, cancelLabel, onConnect, onCancel }) {
  return (
    <>
      <ol aria-label={stepsLabel} className="flex flex-col gap-2.5 md:gap-3">
        {steps.map(({ id, icon, label, compact }, index) => (
          <li
            key={id}
            className="flex h-11 items-center gap-3 rounded-full border border-divider/50 bg-page/60 pr-4 pl-1.5 text-sm text-primary md:h-12 md:gap-4 md:pl-2 md:text-base lg:text-lg"
          >
            <span className="grid size-8 shrink-0 place-items-center rounded-full bg-linear-to-b from-vote-cyan to-brand-blue text-base font-bold text-on-accent shadow-[0_0_10px_var(--color-vote-cyan)] light:shadow-none md:size-9 md:text-lg">
              {index + 1}
            </span>
            <span aria-hidden="true" className="hidden h-7 w-px shrink-0 bg-divider/40 md:block" />
            <span aria-hidden="true" className="hidden w-6 shrink-0 justify-center text-vote-cyan md:flex">
              {icons[icon]}
            </span>
            <span className={`min-w-0 ${compact ? "text-xs md:text-sm" : ""}`}>{label}</span>
          </li>
        ))}
      </ol>

      <div className="mt-5 flex flex-col gap-3 md:mt-6 md:items-center md:gap-4">
        <button
          type="button"
          onClick={onConnect}
          disabled={pending}
          aria-busy={pending}
          className="btn-predict flex h-12 w-full cursor-pointer items-center justify-center gap-3 rounded-full text-lg font-bold text-on-accent transition hover:brightness-105 disabled:cursor-default disabled:opacity-60 md:h-14 md:max-w-md md:text-2xl"
        >
          {connectIcon}
          {pending ? pendingLabel : connectLabel}
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="flex h-11 w-full cursor-pointer items-center justify-center rounded-full border border-divider/60 bg-page/60 text-base font-semibold text-primary transition hover:border-primary md:h-12 md:max-w-md md:text-xl"
        >
          {cancelLabel}
        </button>
      </div>
    </>
  );
}
