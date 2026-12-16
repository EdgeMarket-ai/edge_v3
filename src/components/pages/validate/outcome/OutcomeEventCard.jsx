import Image from "next/image";
import { BrainIcon, TrophyIcon } from "@/components/icons";
import { VALIDATIONS_COPY } from "@/constants/validations";

/**
 * The event photo with the EdgeMarket badge, the league badge and the title drawn
 * on top (the question in two parts, or "Home vs Away" for a match). From lg up it
 * stretches to the vote panel's height. `children` are the phone carousel arrows.
 * Sizes in cqw are shares of the banner's width.
 */
export default function OutcomeEventCard({ item, children }) {
  const isMatch = Boolean(item.homeTeam);
  const alt = isMatch ? `${item.homeTeam} ${VALIDATIONS_COPY.vsLabel} ${item.awayTeam}` : item.imageAlt;

  return (
    <div className="@container card-neon-blue relative aspect-[2.15/1] overflow-hidden rounded-[22px] border-2 border-menu-line font-mulish lg:aspect-auto lg:h-full lg:min-h-72">
      <Image src={item.image} alt={alt} fill preload sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-banner-shade/80 to-transparent"
      />

      <span className="absolute top-[3cqw] left-[3cqw] flex items-center gap-[1.5cqw] text-vfeat-brand font-extrabold">
        <span className="grid size-[6cqw] place-items-center rounded-full border-2 border-arrow-border bg-page/80">
          <BrainIcon className="size-[3.4cqw] text-gold" />
        </span>
        <span>
          <span className="text-banner-yellow">{VALIDATIONS_COPY.brandStart}</span>
          <span className="text-blue">{VALIDATIONS_COPY.brandEnd}</span>
        </span>
      </span>

      <span className="league-badge absolute top-[3cqw] right-[3cqw] flex h-[6cqw] items-center gap-[1.2cqw] rounded-full px-[2.5cqw] text-vfeat-badge font-extrabold text-banner-yellow uppercase">
        <TrophyIcon className="size-[3.2cqw]" />
        {item.league}
      </span>

      <div className="absolute inset-x-[14cqw] bottom-[3cqw] flex flex-col items-center gap-[1cqw] text-center italic leading-tight font-extrabold">
        {isMatch ? (
          <p className="text-vfeat-title text-white [text-shadow:0_2px_6px_rgba(0,0,0,0.85)]">
            {item.homeTeam} <span className="text-banner-yellow">{VALIDATIONS_COPY.vsLabel}</span> {item.awayTeam}
          </p>
        ) : (
          <>
            <p className="text-vfeat-title text-white [text-shadow:0_2px_6px_rgba(0,0,0,0.85)]">{item.titleLead}</p>
            <p className="rounded-[1cqw] bg-banner-yellow px-[2.5cqw] py-[0.6cqw] text-vfeat-title text-on-accent">
              {item.titleHighlight}
            </p>
          </>
        )}
      </div>

      {children}
    </div>
  );
}
