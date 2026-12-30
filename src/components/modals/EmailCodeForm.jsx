import { useEffect, useId, useState } from "react";
import { LockIcon } from "@/components/icons";
import { CONNECT_EMAIL_MODAL_COPY as COPY, EMAIL_CODE_LENGTH, EMAIL_STEPS, RESEND_WAIT_SECONDS } from "@/constants/connect";
import EmailField from "./EmailField";
import { EMAIL_FORM_CLASS, EmailFormError, EmailSubmitButton, FIELD_ICON_CLASS } from "./EmailFormParts";

const LINK_CLASS =
  "cursor-pointer font-semibold text-yellow underline underline-offset-2 disabled:cursor-default disabled:text-body/60 disabled:no-underline";

/**
 * The 6-digit code from the email. `onResend` returns true when a new email is on its way;
 * the button is then off for the time the backend also makes us wait.
 */
export default function EmailCodeForm({ email, pending, error, onSubmit, onResend, onBack }) {
  const errorId = useId();
  const [code, setCode] = useState("");
  const [secondsLeft, setSecondsLeft] = useState(RESEND_WAIT_SECONDS);
  const waiting = secondsLeft > 0;

  useEffect(() => {
    if (!waiting) return;
    // By the clock and not by counting ticks: browsers slow timers down while the visitor reads their email
    const readyAt = Date.now() + RESEND_WAIT_SECONDS * 1000;
    const timer = setInterval(() => setSecondsLeft(Math.max(0, Math.ceil((readyAt - Date.now()) / 1000))), 1000);
    return () => clearInterval(timer);
  }, [waiting]);

  function handleSubmit(event) {
    event.preventDefault();
    onSubmit(code);
  }

  async function handleResend() {
    if (!(await onResend())) return;
    setCode("");
    setSecondsLeft(RESEND_WAIT_SECONDS);
  }

  return (
    <form onSubmit={handleSubmit} className={EMAIL_FORM_CLASS}>
      <p className="px-4 text-center text-sm text-body/90 md:text-lg">
        {COPY.codeSentTo} <strong className="font-bold break-all text-primary">{email}</strong>
      </p>
      <EmailField
        icon={<LockIcon size={18} className={FIELD_ICON_CLASS} />}
        name="code"
        required
        autoFocus
        inputMode="numeric"
        autoComplete="one-time-code"
        pattern={`[0-9]{${EMAIL_CODE_LENGTH}}`}
        title={COPY.codePlaceholder}
        value={code}
        // A pasted "123 456" or "123-456" is fine too
        onChange={(event) => setCode(event.target.value.replace(/\D/g, "").slice(0, EMAIL_CODE_LENGTH))}
        placeholder={COPY.codePlaceholder}
        aria-label={COPY.codePlaceholder}
        aria-describedby={error ? errorId : undefined}
        inputClassName={code ? "font-bold tracking-[0.4em] text-yellow" : ""}
      />
      <EmailFormError id={errorId}>{error}</EmailFormError>

      <EmailSubmitButton pending={pending}>{EMAIL_STEPS.code.submitLabel}</EmailSubmitButton>

      <p className="text-center text-xs text-body/80 md:text-base">{COPY.codeHint}</p>
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 px-4 text-xs md:text-base">
        <button type="button" onClick={onBack} disabled={pending} className={LINK_CLASS}>
          {COPY.changeEmailLabel}
        </button>
        <button type="button" onClick={handleResend} disabled={waiting || pending} className={LINK_CLASS}>
          {waiting ? `${COPY.resendInLabel} ${secondsLeft}s` : COPY.resendLabel}
        </button>
      </div>
    </form>
  );
}
