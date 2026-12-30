"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ChatIcon,
  CheckIcon,
  QuestionIcon,
  SettingsIcon,
  ShieldIcon,
  StarIcon,
  TelegramBadgeIcon,
  UserPlusIcon,
  VerifiedIcon,
  XLogoIcon,
} from "@/components/icons";
import { PROFILE_COPY, PROFILE_USER } from "@/constants/profile";
import { ROUTES } from "@/constants/routes";
import { PROFILE_ICONS } from "./profileUi";

const SOCIAL_ICONS = {
  telegram: <TelegramBadgeIcon size={18} className="shrink-0 text-white" />,
  x: <XLogoIcon size={14} className="shrink-0" />,
};

const BADGE_CLASS =
  "flex h-16 min-w-0 items-center justify-center gap-2 rounded-2xl px-2 sm:gap-3 sm:px-4 xl:h-18 2xl:h-20";
const OUTLINE_CLASS = "border border-neutral-outline bg-electric-card";
const ROUND_BUTTON_CLASS = `${OUTLINE_CLASS} grid h-10 w-12 shrink-0 place-items-center rounded-full text-primary transition hover:border-electric hover:text-yellow`;

const RankIcon = PROFILE_ICONS.bars;

function OutlineBadge({ icon, label, value, valueClassName }) {
  return (
    <div className={`${BADGE_CLASS} ${OUTLINE_CLASS}`}>
      {icon}
      <div className="min-w-0 text-center">
        <p className="truncate text-xs text-primary sm:text-sm">{label}</p>
        <p className={`truncate text-sm font-bold sm:text-lg 2xl:text-xl ${valueClassName}`}>{value}</p>
      </div>
    </div>
  );
}

/** Who the profile belongs to, their reputation, rank and level, and Follow. */
export default function ProfileHeader({ user = PROFILE_USER }) {
  const [following, setFollowing] = useState(false);
  const FollowIcon = following ? CheckIcon : UserPlusIcon;

  return (
    <section className="flex flex-wrap items-center gap-4 xl:flex-nowrap xl:gap-5 2xl:gap-6">
      <div className="flex w-full min-w-0 items-center gap-4 md:w-auto 2xl:gap-7">
        <div
          aria-hidden="true"
          className="card-electric card-electric-avatar flex size-24 shrink-0 items-center justify-center gap-1 rounded-2xl text-primary sm:size-26 2xl:ml-10 2xl:w-34"
        >
          <span className="text-4xl font-bold 2xl:text-5xl">{user.initial}</span>
          <span className="grid size-8 place-items-center rounded-md border-3 border-current 2xl:size-9">
            <QuestionIcon size={16} />
          </span>
        </div>

        <div className="min-w-0">
          <h1 className="flex items-center gap-2.5 text-2xl leading-tight font-bold text-primary sm:text-3xl 2xl:text-4xl">
            <span className="truncate">{user.name}</span>
            {user.verified ? (
              <VerifiedIcon title={PROFILE_COPY.verifiedLabel} className="size-8 shrink-0 text-verified 2xl:size-10" />
            ) : null}
          </h1>
          <p className="truncate text-sm text-body sm:text-base 2xl:text-lg">{user.handle}</p>
          <ul className="mt-1.5 flex flex-wrap gap-2">
            {user.socials.map(({ id, label, handle }) => (
              <li
                key={id}
                title={label}
                className={`${OUTLINE_CLASS} flex h-8 items-center gap-1.5 rounded-full px-2.5 text-xs text-primary 2xl:gap-2 2xl:px-3 2xl:text-sm`}
              >
                {SOCIAL_ICONS[id]}
                <span className="sr-only">{label}</span>
                {handle}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="grid w-full grid-cols-3 gap-2 sm:gap-4 md:order-last xl:order-none xl:flex xl:w-auto xl:shrink-0 2xl:gap-5">
        <div className={`${BADGE_CLASS} pill-orange-neon flex-col gap-0! text-yellow`}>
          <p className="flex items-center gap-1.5 text-xl leading-tight font-bold sm:text-2xl 2xl:text-3xl">
            <StarIcon fill="currentColor" className="size-5 shrink-0 sm:size-6 2xl:size-8" />
            {user.reputation}
          </p>
          <p className="text-xs font-semibold uppercase sm:text-base 2xl:text-lg">{PROFILE_COPY.reputationLabel}</p>
        </div>
        <OutlineBadge
          icon={<RankIcon className="hidden size-9 shrink-0 text-yellow sm:block 2xl:size-10" />}
          label={PROFILE_COPY.rankLabel}
          value={user.rank}
          valueClassName="text-primary"
        />
        <OutlineBadge
          icon={<ShieldIcon className="hidden size-8 shrink-0 text-yellow sm:block 2xl:size-9" />}
          label={PROFILE_COPY.levelLabel}
          value={user.level}
          valueClassName="text-yellow"
        />
      </div>

      <div className="flex w-full items-center gap-3 md:ml-auto md:w-auto xl:ml-0 xl:gap-4 2xl:gap-5">
        <div className="order-last flex gap-3 md:order-none xl:flex-col xl:gap-2.5">
          <Link href={ROUTES.messages} aria-label={PROFILE_COPY.messageLabel} className={ROUND_BUTTON_CLASS}>
            <ChatIcon size={22} />
          </Link>
          <Link href={ROUTES.settings} aria-label={PROFILE_COPY.settingsLabel} className={ROUND_BUTTON_CLASS}>
            <SettingsIcon size={22} />
          </Link>
        </div>
        <button
          type="button"
          aria-pressed={following}
          onClick={() => setFollowing((current) => !current)}
          className="pill-orange-neon flex h-11 flex-1 cursor-pointer items-center justify-center gap-2.5 rounded-full text-base font-semibold text-primary transition md:w-36 md:flex-none xl:self-end 2xl:w-42 2xl:text-xl"
        >
          <FollowIcon size={22} className="shrink-0 text-yellow" />
          {following ? PROFILE_COPY.followingLabel : PROFILE_COPY.followLabel}
        </button>
      </div>
    </section>
  );
}
