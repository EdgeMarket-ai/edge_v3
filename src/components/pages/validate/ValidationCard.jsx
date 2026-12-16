import Image from "next/image";
import Link from "next/link";
import { BrainIcon, CheckIcon, ShieldIcon } from "@/components/icons";
import { validationPath } from "@/constants/routes";
import { VALIDATIONS_COPY } from "@/constants/validations";

/**
 * A validation in the row below the featured one: the match photo with the brand
 * badge, ACTIVE badge, team emblems (a shield until crests exist), match title and
 * league drawn on top. The card is its own @container, so cqw sizes scale with it.
 */
export default function ValidationCard({ item }) {
  return (
    <Link
      href={validationPath(item.id)}
      className="@container card-neon-blue relative block aspect-[2.4/1] overflow-hidden rounded-[20px] border-2 border-menu-line font-mulish transition hover:brightness-110"
    >
      <Image
        src={item.image}
        alt={`${item.homeTeam} ${VALIDATIONS_COPY.vsLabel} ${item.awayTeam}`}
        fill
        sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
        className="object-cover"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-3/5 bg-linear-to-t from-banner-shade/85 to-transparent"
      />

      <span className="absolute top-[3.5cqw] left-[3.5cqw] flex items-center gap-[1.5cqw] text-vcard-brand font-extrabold">
        <span className="grid size-[6.5cqw] place-items-center rounded-full border-2 border-arrow-border bg-page/80">
          <BrainIcon className="size-[3.7cqw] text-gold" />
        </span>
        <span>
          <span className="text-banner-yellow">{VALIDATIONS_COPY.brandStart}</span>
          <span className="text-blue">{VALIDATIONS_COPY.brandEnd}</span>
        </span>
      </span>

      <span className="absolute top-[3.5cqw] right-[3.5cqw] flex h-[6.5cqw] items-center gap-[1cqw] rounded-full border-2 border-active-badge bg-banner-badge/70 px-[2.1cqw] text-vcard-badge font-semibold text-active-badge">
        <span className="grid size-[3.7cqw] place-items-center rounded-full border-[0.45cqw] border-active-badge">
          <CheckIcon className="size-[2.2cqw]" />
        </span>
        {VALIDATIONS_COPY.activeBadge}
      </span>

      {["left-[4cqw]", "right-[4cqw]"].map((side) => (
        <span
          key={side}
          aria-hidden="true"
          className={`absolute top-1/2 ${side} grid size-[17cqw] -translate-y-[20%] place-items-center rounded-full border-[0.7cqw] border-white bg-banner-emblem text-white`}
        >
          <ShieldIcon className="h-[7cqw] w-[6cqw]" />
        </span>
      ))}

      <div className="absolute inset-x-[22cqw] bottom-[3cqw] flex flex-col items-center gap-[1cqw] text-center">
        <p className="text-vcard-title font-bold leading-[1.05] text-white [text-shadow:0_2px_6px_rgba(0,0,0,0.85)]">
          {item.homeTeam} {VALIDATIONS_COPY.vsLabel}
          <br />
          {item.awayTeam}
        </p>
        <span className="rounded-[0.8cqw] bg-banner-yellow px-[3cqw] py-[0.6cqw] text-vcard-league font-extrabold whitespace-nowrap text-on-accent uppercase">
          {item.league}
        </span>
      </div>
    </Link>
  );
}
