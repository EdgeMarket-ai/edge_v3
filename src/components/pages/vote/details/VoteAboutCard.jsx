import { DocumentIcon, PeopleIcon, TargetIcon } from "@/components/icons";
import { VOTE_DETAIL_COPY } from "@/constants/votes";
import { DETAIL_CARD, voteMeta } from "../voteUi";


function Stat({ icon, label, children }) {
  return (
    <li className="flex min-w-0 flex-auto items-start gap-1.5 px-1.5 first:pl-0 last:pr-0 xs:gap-2 xs:px-2">
      <span aria-hidden="true" className="mt-0.5 shrink-0 text-primary">
        {icon}
      </span>
      <span className="flex min-w-0 flex-col leading-tight">
        <span className="text-10 text-body/80 xs:text-xs md:text-10 xl:text-xs">{label}</span>
        <strong className="text-xs font-semibold text-primary xs:text-sm md:text-xs">{children}</strong>
      </span>
    </li>
  );
}

/**
 * About This Vote: the description, then country, category and participants.
 */
export default function VoteAboutCard({ vote, participants }) {
  const { category, country, CategoryIcon } = voteMeta(vote);

  const stats = (
    <ul className="flex divide-x divide-divider/30">
      <Stat icon={<TargetIcon size={18} />} label={VOTE_DETAIL_COPY.countryLabel}>
        {country.label}
      </Stat>
      {/* The design's four-squares icon goes here once its SVG is provided */}
      <Stat icon={<CategoryIcon size={18} className={category.tone} />} label={VOTE_DETAIL_COPY.categoryLabel}>
        {category.label}
      </Stat>
      <Stat icon={<PeopleIcon size={18} />} label={VOTE_DETAIL_COPY.participantsLabel}>
        {participants}
      </Stat>
    </ul>
  );

  const about = (
    <>
      <h3 className="flex items-center gap-2 text-base font-semibold text-primary md:text-lg">
        <DocumentIcon size={20} className="shrink-0 md:size-6" />
        {VOTE_DETAIL_COPY.aboutTitle}
      </h3>
      {/* Fixed height: a long description scrolls instead of growing the card */}
      <p className="no-scrollbar mt-2 h-15 overflow-y-auto text-xs leading-relaxed text-body/90">{vote.description}</p>
    </>
  );

  return (
    <section className={DETAIL_CARD}>
      {about}
      <div className="mt-3 border-t border-divider/30 pt-3">{stats}</div>
    </section>
  );
}
