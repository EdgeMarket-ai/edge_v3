import { useId, useState } from "react";
import { LockIcon, MailIcon } from "@/components/icons";
import { CONNECT_EMAIL_MODAL_COPY as COPY, EMAIL_STEPS, MAX_PASSWORD_LENGTH } from "@/constants/connect";
import EmailField from "./EmailField";
import { EMAIL_FORM_CLASS, EmailFormError, EmailStepSwitch, EmailSubmitButton, FIELD_ICON_CLASS } from "./EmailFormParts";

/** Email and password. `onForgot(email)` and `onCreate(email)` take the typed address along. */
export default function EmailLogInForm({ defaultEmail, pending, error, onSubmit, onForgot, onCreate }) {
  const errorId = useId();
  const [email, setEmail] = useState(defaultEmail);

  function handleSubmit(event) {
    event.preventDefault();
    onSubmit({ email: email.trim(), password: new FormData(event.currentTarget).get("password") });
  }

  return (
    <form onSubmit={handleSubmit} className={EMAIL_FORM_CLASS}>
      <EmailField
        icon={<MailIcon size={18} className={FIELD_ICON_CLASS} />}
        type="email"
        name="email"
        required
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        autoComplete="username"
        placeholder={COPY.emailPlaceholder}
        aria-label={COPY.emailPlaceholder}
      />
      <EmailField
        icon={<LockIcon size={18} className={FIELD_ICON_CLASS} />}
        type="password"
        name="password"
        reveal
        required
        maxLength={MAX_PASSWORD_LENGTH}
        autoComplete="current-password"
        placeholder={EMAIL_STEPS.login.passwordPlaceholder}
        aria-label={EMAIL_STEPS.login.passwordPlaceholder}
        aria-describedby={error ? errorId : undefined}
      />
      <EmailFormError id={errorId}>{error}</EmailFormError>

      <button
        type="button"
        onClick={() => onForgot(email.trim())}
        className="mr-4 cursor-pointer self-end text-xs font-semibold text-yellow underline underline-offset-2 md:text-base"
      >
        {COPY.forgotLabel}
      </button>

      <EmailSubmitButton pending={pending}>{EMAIL_STEPS.login.submitLabel}</EmailSubmitButton>
      <EmailStepSwitch
        question={EMAIL_STEPS.login.switchQuestion}
        label={EMAIL_STEPS.signup.submitLabel}
        onClick={() => onCreate(email.trim())}
      />
    </form>
  );
}
