/**
 * Top of a "Connect with …" modal: the method's badge beside the title and subtitle.
 * - From md: the large badge (`badgeLarge`) on the left, the title and subtitle beside it.
 * - Phones: one centred column, the small `badge` above the title.
 * Its own component so the header can be laid out separately from the art and form below it.
 */
export default function ConnectModalHeader({ titleId, subtitleId, title, subtitle, badge, badgeLarge }) {
  return (
    <header className="flex shrink-0 flex-col items-center text-center md:flex-row md:items-center md:gap-6 md:pr-10 md:text-left">
      <div className="md:hidden">{badge}</div>
      <div aria-hidden="true" className="hidden shrink-0 md:block">
        {badgeLarge}
      </div>
      <div className="min-w-0">
        <h2 id={titleId} className="mt-3 text-2xl font-extrabold leading-tight text-primary md:mt-0 md:text-4xl">
          {title}
        </h2>
        <p id={subtitleId} className="mt-1.5 text-xs leading-snug text-body/80 md:mt-2 md:text-base">
          {subtitle}
        </p>
      </div>
    </header>
  );
}
