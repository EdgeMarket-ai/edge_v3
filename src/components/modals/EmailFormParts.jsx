import { ArrowRightIcon, MailIcon } from "@/components/icons";
import { CONNECT_EMAIL_MODAL_COPY as COPY } from "@/constants/connect";

// The pieces every step of ConnectEmailModal shares

export const EMAIL_FORM_CLASS = "flex flex-col gap-3";
export const FIELD_ICON_CLASS = "md:size-6";

/** Why the last try failed. */
export function EmailFormError({ id, children }) {
  if (!children) return null;
  return (
    <p id={id} role="alert" className="px-4 text-xs font-medium text-danger md:text-sm">
      {children}
    </p>
  );
}

/** The wide yellow button. Off, with its own text, while the backend works. */
export function EmailSubmitButton({ pending, children }) {
  return (
    <button
      type="submit"
      disabled={pending}
      aria-busy={pending}
      className="btn-predict mt-1 flex h-12 w-full shrink-0 cursor-pointer items-center justify-center gap-3 rounded-full text-lg font-bold text-on-accent transition hover:brightness-105 disabled:cursor-default disabled:opacity-60 md:h-14 md:text-2xl"
    >
      <MailIcon size={20} strokeWidth={1.6} className="md:size-7" />
      {pending ? COPY.pendingLabel : children}
    </button>
  );
}

/** "or", and the button to another step. */
export function EmailStepSwitch({ question, label, onClick }) {
  return (
    <>
      <p className="flex items-center gap-4 text-sm text-body/80 md:px-6 md:text-lg">
        <span aria-hidden="true" className="h-px flex-1 bg-divider/40" />
        {COPY.orLabel}
        <span aria-hidden="true" className="h-px flex-1 bg-divider/40" />
      </p>

      <button
        type="button"
        onClick={onClick}
        className="mx-auto flex h-11 w-full shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full border border-divider/60 bg-page/60 text-xs text-body/90 transition hover:border-primary md:h-12 md:max-w-md md:text-lg"
      >
        {question}
        <strong className="flex items-center gap-1.5 font-bold text-yellow md:text-xl">
          {label}
          <ArrowRightIcon size={14} className="md:size-5" />
        </strong>
      </button>
    </>
  );
}
