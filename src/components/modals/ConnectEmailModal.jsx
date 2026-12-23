"use client";

import { useId, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon, CheckIcon, LockIcon, MailIcon } from "@/components/icons";
import { CONNECT_ART, CONNECT_EMAIL_MODAL_COPY as COPY, MIN_PASSWORD_LENGTH } from "@/constants/connect";
import { ROUTES } from "@/constants/routes";
import ConnectMethodModal, { ConnectBadge } from "./ConnectMethodModal";

const FIELD =
  "flex h-11 items-center rounded-full border border-divider/50 bg-page/60 text-sm text-primary transition focus-within:border-blue md:h-12 md:text-lg";

/** Desktop art: the EdgeMarket card in an envelope on a glowing ring (the mail badge is in the header). */
function EmailArt() {
  return (
    <div className="relative h-64 w-64">
      <Image src={CONNECT_ART.platformRing} alt="" width={371} height={119} loading="eager" className="absolute top-40 left-0 w-64" />
      <Image src={CONNECT_ART.envelope} alt="" width={356} height={242} loading="eager" className="absolute top-12 left-4 w-56" />
      <Image src={CONNECT_ART.card} alt="" width={297} height={220} loading="eager" className="absolute top-0 left-6 w-52" />
    </div>
  );
}

/** One pill input: an icon, a divider, the field and (for passwords) Show / Hide. */
function Field({ icon, type = "text", reveal = false, ...inputProps }) {
  const [shown, setShown] = useState(false);
  return (
    <label className={FIELD}>
      <span aria-hidden="true" className="flex w-11 shrink-0 justify-center md:w-14">
        {icon}
      </span>
      <span aria-hidden="true" className="h-6 w-px shrink-0 bg-divider/40" />
      <input
        type={reveal && shown ? "text" : type}
        className="h-full min-w-0 flex-1 bg-transparent px-3 outline-none placeholder:text-body/60 md:px-4"
        {...inputProps}
      />
      {reveal ? (
        // Text stand-in until the design's eye icon is provided
        <button
          type="button"
          onClick={() => setShown((value) => !value)}
          aria-label={shown ? COPY.hidePassword : COPY.showPassword}
          aria-pressed={shown}
          className="mr-1.5 shrink-0 cursor-pointer rounded-full px-3 text-xs font-semibold text-body/80 transition hover:text-primary md:text-sm"
        >
          {shown ? COPY.hideLabel : COPY.showLabel}
        </button>
      ) : null}
    </label>
  );
}

/**
 * The sign-up form. Its own component so the fields start empty each time the
 * modal opens (ConnectMethodModal renders it only while open).
 */
function EmailForm({ onCreate, onLogIn }) {
  const errorId = useId();
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    if (password.length < MIN_PASSWORD_LENGTH) return setError(COPY.passwordTooShort);
    if (password !== confirm) return setError(COPY.passwordMismatch);
    setError("");
    onCreate(new FormData(event.currentTarget).get("email"));
  }

  const lockIcon = <LockIcon size={18} className="md:size-6" />;

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3">
      <Field
        icon={<MailIcon size={18} className="md:size-6" />}
        type="email"
        name="email"
        required
        autoComplete="email"
        placeholder={COPY.emailPlaceholder}
        aria-label={COPY.emailPlaceholder}
      />
      <Field
        icon={lockIcon}
        type="password"
        reveal
        required
        autoComplete="new-password"
        value={password}
        onChange={(event) => setPassword(event.target.value)}
        placeholder={COPY.passwordPlaceholder}
        aria-label={COPY.passwordPlaceholder}
        aria-describedby={error ? errorId : undefined}
      />
      <Field
        icon={lockIcon}
        type="password"
        reveal
        required
        autoComplete="new-password"
        value={confirm}
        onChange={(event) => setConfirm(event.target.value)}
        placeholder={COPY.confirmPlaceholder}
        aria-label={COPY.confirmPlaceholder}
        aria-describedby={error ? errorId : undefined}
      />
      {error ? (
        <p id={errorId} role="alert" className="px-4 text-xs font-medium text-danger md:text-sm">
          {error}
        </p>
      ) : null}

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

      <button
        type="submit"
        className="btn-predict mt-1 flex h-12 w-full cursor-pointer items-center justify-center gap-3 rounded-full text-lg font-bold text-on-accent transition hover:brightness-105 md:h-14 md:text-2xl"
      >
        <MailIcon size={20} strokeWidth={1.6} className="md:size-7" />
        {COPY.submitLabel}
      </button>

      <p className="flex items-center gap-4 text-sm text-body/80 md:px-6 md:text-lg">
        <span aria-hidden="true" className="h-px flex-1 bg-divider/40" />
        {COPY.orLabel}
        <span aria-hidden="true" className="h-px flex-1 bg-divider/40" />
      </p>

      <button
        type="button"
        onClick={onLogIn}
        className="mx-auto flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-divider/60 bg-page/60 text-xs text-body/90 transition hover:border-primary md:h-12 md:max-w-md md:text-lg"
      >
        {COPY.haveAccount}
        <strong className="flex items-center gap-1.5 font-bold text-yellow md:text-xl">
          {COPY.logInLabel}
          <ArrowRightIcon size={14} className="md:size-5" />
        </strong>
      </button>
    </form>
  );
}

/**
 * "Connect with Email": email, password (twice), the terms box, Create Account and
 * Log In. Create Account (`onCreate`) and Log In (`onLogIn`) are stand-ins that sign
 * the visitor in until the account API exists.
 */
export default function ConnectEmailModal({ open, onClose, onCreate, onLogIn }) {
  return (
    <ConnectMethodModal
      open={open}
      onClose={onClose}
      closeLabel={COPY.closeLabel}
      title={COPY.title}
      subtitle={COPY.subtitle}
      badge={
        <ConnectBadge tone="email">
          <MailIcon size={28} strokeWidth={1.4} />
        </ConnectBadge>
      }
      badgeLarge={
        <ConnectBadge tone="email" size="lg">
          <MailIcon size={60} strokeWidth={1.4} />
        </ConnectBadge>
      }
      art={<EmailArt />}
    >
      <EmailForm onCreate={onCreate} onLogIn={onLogIn} />
    </ConnectMethodModal>
  );
}
