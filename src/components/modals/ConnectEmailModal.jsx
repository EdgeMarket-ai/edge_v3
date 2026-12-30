"use client";

import { useState } from "react";
import Image from "next/image";
import { MailIcon } from "@/components/icons";
import { CONNECT_ART, CONNECT_EMAIL_MODAL_COPY as COPY, EMAIL_MODAL_PHONE_HEIGHT, EMAIL_STEPS } from "@/constants/connect";
import { useEmailAuth } from "@/hooks/useEmailAuth";
import ConnectMethodModal, { ConnectBadge } from "./ConnectMethodModal";
import EmailAccountForm from "./EmailAccountForm";
import EmailCodeForm from "./EmailCodeForm";
import EmailLogInForm from "./EmailLogInForm";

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

/** Its own component so every opening starts at the first step with empty fields. */
function EmailModalContent({ onClose, onSignedIn }) {
  // Log In first: an account is created only once, and its form is one click away
  const [step, setStep] = useState("login");
  const [email, setEmail] = useState("");
  // Typed before the code step and sent together with the code. Kept only here, in memory.
  const [password, setPassword] = useState("");
  // Where "Change email" on the code step goes back to
  const [codeFrom, setCodeFrom] = useState("signup");
  const { pending, error, clearError, sendCode, verifyCode, logIn } = useEmailAuth();

  function goTo(nextStep, typedEmail = email) {
    clearError();
    setPassword("");
    setEmail(typedEmail);
    setStep(nextStep);
  }

  async function handleAccount(details) {
    if (!(await sendCode(details.email))) return;
    setEmail(details.email);
    setPassword(details.password);
    setCodeFrom(step);
    setStep("code");
  }

  async function finish(signIn) {
    if (await signIn) onSignedIn();
  }

  const shared = { pending, error };

  return (
    <ConnectMethodModal
      open
      onClose={onClose}
      closeLabel={COPY.closeLabel}
      title={COPY.title}
      subtitle={EMAIL_STEPS[step].subtitle}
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
      phoneHeight={EMAIL_MODAL_PHONE_HEIGHT}
    >
      {step === "login" ? (
        <EmailLogInForm
          {...shared}
          defaultEmail={email}
          onSubmit={(details) => finish(logIn(details))}
          onForgot={(typedEmail) => goTo("reset", typedEmail)}
          onCreate={(typedEmail) => goTo("signup", typedEmail)}
        />
      ) : step === "code" ? (
        <EmailCodeForm
          {...shared}
          email={email}
          onSubmit={(code) => finish(verifyCode({ email, code, password }))}
          onResend={() => sendCode(email)}
          onBack={() => goTo(codeFrom)}
        />
      ) : (
        <EmailAccountForm
          key={step}
          step={step}
          {...shared}
          defaultEmail={email}
          onSubmit={handleAccount}
          onLogIn={() => goTo("login")}
        />
      )}
    </ConnectMethodModal>
  );
}

/**
 * "Connect with Email": log in, create an account, or set a new password. A new account and
 * a new password are confirmed with a code by email. `onSignedIn` runs once the visitor is in.
 */
export default function ConnectEmailModal({ open, onClose, onSignedIn }) {
  return open ? <EmailModalContent onClose={onClose} onSignedIn={onSignedIn} /> : null;
}
