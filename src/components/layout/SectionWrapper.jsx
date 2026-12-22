/**
 * Standard content section wrapper with consistent horizontal/vertical spacing
 * and optional centered mode for compact forms or utility views.
 */
export default function SectionWrapper({
  children,
  centered = false,
  medium = false,
  as: Component = "section",
  className = "",
  ...props
}) {
  const layoutClass = centered
    ? "mx-auto flex w-full max-w-xl flex-col items-center justify-center px-6 py-16 sm:px-8 sm:py-20 lg:px-12"
    : medium
      ? "flex w-full flex-col gap-4 px-4 pb-3 pt-4 sm:gap-5 sm:px-2 lg:px-16"
      : "flex w-full flex-col gap-4 px-4 pb-16 pt-4 sm:gap-5 sm:px-8 lg:px-16";

  return (
    <Component className={`${layoutClass} ${className}`} {...props}>
      {children}
    </Component>
  );
}
