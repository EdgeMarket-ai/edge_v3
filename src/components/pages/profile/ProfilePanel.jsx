/**
 * Neon card with an icon, a title and an optional `action` on the title's right.
 * The title row stays put; the body takes the remaining height, so a card with a
 * fixed height scrolls inside when its content needs more.
 */
export default function ProfilePanel({ icon, title, action = null, className = "", bodyClassName = "", children }) {
  return (
    <section className={`card-electric flex min-h-0 min-w-0 flex-col rounded-[20px] px-4 py-3 sm:px-6 ${className}`}>
      <div className="flex shrink-0 items-center gap-3 pb-2 sm:gap-4">
        <span className="flex w-8 shrink-0 justify-center text-yellow">{icon}</span>
        <h2 className="flex min-w-0 flex-1 items-center gap-2 text-base font-semibold text-primary md:text-sm lg:text-base xl:text-lg 2xl:text-xl">
          {title}
        </h2>
        {action}
      </div>
      <div className={`no-scrollbar relative min-h-0 flex-1 overflow-y-auto ${bodyClassName}`}>{children}</div>
    </section>
  );
}
