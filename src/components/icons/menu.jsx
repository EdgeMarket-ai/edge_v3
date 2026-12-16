import { useId } from "react";
import Icon from "./icon";

// Hamburger: three rounded bars with a two-layer blue glow (user-provided SVG). The
// viewBox leaves room around the bars for the glow; the bars take the text colour.
// Filter ids come from useId so two menu icons on a page never share them.
const BARS_Y = [12, 20.5, 29];

// `glow={false}` draws the plain bars (the Validations tab on the Validate Outcome page).
export default function MenuIcon({ glow = true, ...props }) {
  const id = useId();
  return (
    <Icon viewBox="0 0 52 44" stroke="none" {...props}>
      {BARS_Y.map((y, index) => (
        <g key={y} filter={glow ? `url(#${id}-${index})` : undefined}>
          <rect x="12" y={y} width="28" height="3" rx="1.5" fill="currentColor" />
        </g>
      ))}
      {glow ? (
      <defs>
        {BARS_Y.map((y, index) => (
          <filter
            key={y}
            id={`${id}-${index}`}
            x="0"
            y={y - 12}
            width="52"
            height="27"
            filterUnits="userSpaceOnUse"
            colorInterpolationFilters="sRGB"
          >
            <feFlood floodOpacity="0" result="BackgroundImageFix" />
            <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
            <feOffset />
            <feGaussianBlur stdDeviation="3" />
            <feColorMatrix type="matrix" values="0 0 0 0 0.37 0 0 0 0 0.78 0 0 0 0 1 0 0 0 0.95 0" />
            <feBlend mode="normal" in2="BackgroundImageFix" result="effect1" />
            <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
            <feOffset />
            <feGaussianBlur stdDeviation="6" />
            <feColorMatrix type="matrix" values="0 0 0 0 0.2 0 0 0 0 0.6 0 0 0 0 1 0 0 0 0.7 0" />
            <feBlend mode="normal" in2="effect1" result="effect2" />
            <feBlend mode="normal" in="SourceGraphic" in2="effect2" result="shape" />
          </filter>
        ))}
      </defs>
      ) : null}
    </Icon>
  );
}
