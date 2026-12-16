import Link from "next/link";
import { ArrowRightIcon, ShieldIcon } from "@/components/icons";
import { OUTCOME_COPY } from "@/constants/validations";
import { ROUTES } from "@/constants/routes";

/** Back to the Validations page, the gold shield title and the subtitle. */
export default function OutcomeHeader() {
  return (
    <div>
      <Link
        href={ROUTES.validation}
        className="inline-flex items-center gap-1.5 text-sm text-body/80 transition hover:text-primary"
      >
        <ArrowRightIcon size={14} className="rotate-180" />
        {OUTCOME_COPY.backLabel}
      </Link>
      <h1 className="mt-1 flex items-center gap-2.5 text-3xl font-extrabold italic leading-tight text-primary sm:text-4xl lg:text-5xl">
        <ShieldIcon size={36} className="shrink-0 text-gold lg:size-11" />
        {OUTCOME_COPY.title}
      </h1>
      <p className="mt-1 text-sm text-body/85 md:text-base lg:text-lg">{OUTCOME_COPY.subtitle}</p>
    </div>
  );
}
