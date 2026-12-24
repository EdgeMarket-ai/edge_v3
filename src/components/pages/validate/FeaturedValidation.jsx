import Image from "next/image";
import Link from "next/link";
import {
  BrainIcon,
  CheckIcon,
  CoinsIcon,
  GaugeIcon,
  InfoIcon,
  PeopleIcon,
} from "@/components/icons";
import { validationPath } from "@/constants/routes";
import { VALIDATIONS_COPY } from "@/constants/validations";

/**
 * The large card: the event photo with its title drawn on top, the question with
 * the Yes / No split, validators, rewards and conviction, and Validate Outcome.
 * Three columns from lg up, stacked below. Banner sizes in cqw scale with the photo.
 */
export default function FeaturedValidation({ item }) {
  return (
    <Link href={validationPath(item.id)}>
      <article className="card-neon-blue grid gap-4 rounded-[22px] border-2 border-menu-line p-3 font-mulish md:p-4 lg:grid-cols-12 lg:items-center lg:gap-6">
        <div className="@container relative aspect-[2.15/1] overflow-hidden rounded-2xl lg:col-span-5">
          <Image
            src={item.image}
            alt={item.imageAlt}
            fill
            preload
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-banner-shade/80 to-transparent"
          />

          <span className="absolute top-[3cqw] left-[3cqw] flex items-center gap-[1.5cqw] text-vfeat-brand font-extrabold">
            <span className="grid size-[6cqw] place-items-center rounded-full border-2 border-arrow-border bg-page/80">
              <BrainIcon className="size-[3.4cqw] text-gold" />
            </span>
            <span>
              <span className="text-banner-yellow">
                {VALIDATIONS_COPY.brandStart}
              </span>
              <span className="text-blue">{VALIDATIONS_COPY.brandEnd}</span>
            </span>
          </span>

          <span className="absolute top-[3cqw] right-[3cqw] flex h-[5.8cqw] items-center gap-[1.1cqw] rounded-full border-2 border-active-badge bg-banner-badge/70 px-[2.3cqw] text-vfeat-badge font-semibold text-active-badge">
            <span className="grid size-[2.8cqw] place-items-center rounded-full bg-active-tick text-white">
              <CheckIcon strokeWidth={3.5} className="size-[1.7cqw]" />
            </span>
            {VALIDATIONS_COPY.activeBadge}
          </span>

          <div className="absolute inset-x-[3cqw] bottom-[3cqw] flex flex-col items-center gap-[1cqw] text-center italic leading-tight font-extrabold">
            <p className="text-vfeat-title text-white [text-shadow:0_2px_6px_rgba(0,0,0,0.85)]">
              {item.titleLead}
            </p>
            <p className="rounded-[1cqw] bg-banner-yellow px-[2.5cqw] py-[0.6cqw] text-vfeat-title text-on-accent">
              {item.titleHighlight}
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-2.5 lg:col-span-5">
          <h2 className="text-lg font-semibold leading-snug text-primary md:text-xl">
            {item.question}
          </h2>

          <ul className="flex flex-col gap-2">
            {item.outcomes.map(({ id, label, share }) => (
              <li
                key={id}
                className="relative flex h-8 items-center justify-between overflow-hidden rounded-full border-2 border-blue/80 px-4 text-sm text-primary md:text-base"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-y-0 left-0 bg-blue/25"
                  style={{ width: `${share}%` }}
                />
                <span className="relative">{label}</span>
                <span className="relative">{share}%</span>
              </li>
            ))}
          </ul>

          <div className="grid grid-cols-2 border-t border-divider/30 pt-2.5 text-sm text-body/85 md:text-base">
            <p className="flex items-center gap-2 pr-3">
              <PeopleIcon size={18} className="shrink-0" />
              {VALIDATIONS_COPY.validatorsLabel}
              <strong className="font-semibold text-primary">
                {item.validators}
              </strong>
            </p>
            <p className="flex items-center gap-2 border-l border-divider/30 pl-4">
              <CoinsIcon size={26} className="shrink-0 text-gold" />
              <span className="max-w-20 text-xs leading-tight md:text-sm">
                {VALIDATIONS_COPY.rewardsLabel}
              </span>
              <strong className="ml-auto font-semibold text-primary">
                {item.rewards}
              </strong>
            </p>
          </div>

          <p className="flex h-8 items-center justify-center gap-2 rounded-full border-2 border-blue/80 text-sm font-medium uppercase text-primary md:text-base">
            <GaugeIcon size={16} className="shrink-0" />
            {item.conviction}% {VALIDATIONS_COPY.convictionSuffix}
            <span title={VALIDATIONS_COPY.convictionInfo}>
              <InfoIcon size={15} className="shrink-0" />
              <span className="sr-only">{VALIDATIONS_COPY.convictionInfo}</span>
            </span>
          </p>
        </div>

        <Link
          href={validationPath(item.id)}
          className="pill-orange-neon flex h-14 cursor-pointer items-center justify-center rounded-2xl border-neon-stroke px-4 text-center text-lg font-medium uppercase leading-tight text-primary transition lg:col-span-2 lg:h-28 lg:text-xl"
        >
          {VALIDATIONS_COPY.validateLabel}
        </Link>
      </article>
    </Link>
  );
}
