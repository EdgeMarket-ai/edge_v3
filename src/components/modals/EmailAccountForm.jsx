import { useId, useState } from "react";
import Link from "next/link";
import { CheckIcon, LockIcon, MailIcon } from "@/components/icons";
import {
  CONNECT_EMAIL_MODAL_COPY as COPY,
  EMAIL_STEPS,
  MAX_PASSWORD_LENGTH,
  MIN_PASSWORD_LENGTH,
} from "@/constants/connect";
import { ROUTES } from "@/constants/routes";
import EmailField from "./EmailField";
import { EMAIL_FORM_CLASS, EmailFormError, EmailStepSwitch, EmailSubmitButton, FIELD_ICON_CLASS } from "./EmailFormParts";

/**
 * Email and a password typed twice: for a new account (`step` signup, with the terms box)
 * and for a forgotten password (`step` reset). `onSubmit({ email, password })` runs when
 * the two passwords match.
 */
export default function EmailAccountForm({ step, defaultEmail, pending, error, onSubmit, onLogIn }) {
  const errorId = useId();
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const { submitLabel, passwordPlaceholder, switchQuestion } = EMAIL_STEPS[step];
  const shownError = passwordError || error;

  function handleSubmit(event) {
    event.preventDefault();
    if (password.length < MIN_PASSWORD_LENGTH) return setPasswordError(COPY.passwordTooShort);
    if (password !== confirm) return setPasswordError(COPY.passwordMismatch);
    setPasswordError("");
    onSubmit({ email: new FormData(event.currentTarget).get("email").trim(), password });
  }

  const passwordProps = {
    icon: <LockIcon size={18} className={FIELD_ICON_CLASS} />,
    type: "password",
    reveal: true,
    required: true,
    maxLength: MAX_PASSWORD_LENGTH,
    autoComplete: "new-password",
    "aria-describedby": shownError ? errorId : undefined,
  };

  return (
    <form onSubmit={handleSubmit} className={EMAIL_FORM_CLASS}>
      <EmailField
        icon={<MailIcon size={18} className={FIELD_ICON_CLASS} />}
        type="email"
        name="email"
        required
        defaultValue={defaultEmail}
        autoComplete="email"
        placeholder={COPY.emailPlaceholder}
        aria-label={COPY.emailPlaceholder}
      />
      <EmailField
        {...passwordProps}
        value={password}
        onChange={(event) => setPassword(event.target.value)}
        placeholder={passwordPlaceholder}
        aria-label={passwordPlaceholder}
      />
      <EmailField
        {...passwordProps}
        value={confirm}
        onChange={(event) => setConfirm(event.target.value)}
        placeholder={COPY.confirmPlaceholder}
        aria-label={COPY.confirmPlaceholder}
      />
      <EmailFormError id={errorId}>{shownError}</EmailFormError>

      {step === "signup" ? (
        <label className="flex cursor-pointer items-start gap-2.5 text-xs text-body/90 md:ml-6 md:items-center md:text-base">
          <input type="checkbox" required className="peer sr-only" />
          <span
            aria-hidden="true"
            className="grid size-5 shrink-0 place-items-center rounded border-2 border-divider/70 text-transparent transition peer-checked:border-brand-blue peer-checked:bg-brand-blue peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-blue md:size-6"
          >
            <CheckIcon className="size-3 md:size-4" strokeWidth={3.5} />
          </span>
          <span>
            {COPY.termsStart}{" "}
            <Link href={ROUTES.terms} className="font-semibold text-yellow underline underline-offset-2">
              {COPY.termsLink}
            </Link>{" "}
            {COPY.termsAnd}{" "}
            <Link href={ROUTES.privacy} className="font-semibold text-yellow underline underline-offset-2">
              {COPY.privacyLink}
            </Link>
          </span>
        </label>
      ) : null}

      <EmailSubmitButton pending={pending}>{submitLabel}</EmailSubmitButton>
      <EmailStepSwitch question={switchQuestion} label={COPY.logInLabel} onClick={onLogIn} />
    </form>
  );
}
