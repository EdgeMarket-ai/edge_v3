/**
 * Shared wrapper for every icon in this folder.
 *
 * - Renders at the icon's own viewBox size (its Figma size) unless `size` is set.
 *   `size` sets the height; the width follows the icon's aspect ratio.
 * - `color` sets the stroke. It defaults to `currentColor`, so the icon takes the
 *   surrounding text colour and Tailwind `text-*` classes recolour it.
 * - Decorative by default (hidden from screen readers). Pass `title` when the
 *   icon carries meaning on its own, e.g. an icon-only button.
 * - Any other prop (className, style, onClick, strokeWidth…) goes to the <svg>.
 */
export default function Icon({
  viewBox,
  size,
  color = "currentColor",
  title,
  children,
  ...props
}) {
  const [, , vbWidth, vbHeight] = viewBox.split(" ").map(Number);
  const height = size ?? vbHeight;
  const width = size ? (size * vbWidth) / vbHeight : vbWidth;
  const a11y = title
    ? { role: "img" }
    : { "aria-hidden": true, focusable: "false" };

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={width}
      height={height}
      viewBox={viewBox}
      fill="none"
      stroke={color}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...a11y}
      {...props}
    >
      {title ? <title>{title}</title> : null}
      {children}
    </svg>
  );
}
