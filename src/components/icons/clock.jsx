import { useId } from "react";
import Icon from "./icon";

// Clock: the Validation History title, Pending results and the Validate Truth tab
// (user-provided SVG). `glow` adds the design's soft glow in the icon's own colour
// (yellow in the design); the viewBox leaves room around the clock for it.
export default function ClockIcon({ glow = false, ...props }) {
  const filterId = useId();
  return (
    <Icon viewBox="0 0 31 31" strokeWidth={1.98611} {...props}>
      <g filter={glow ? `url(#${filterId})` : undefined}>
        <path d="M24.0487 15.0209C24.0487 20.0068 20.0068 24.0487 15.0209 24.0487C10.035 24.0487 5.99316 20.0068 5.99316 15.0209C5.99316 10.035 10.035 5.99316 15.0209 5.99316C20.0068 5.99316 24.0487 10.035 24.0487 15.0209Z" />
        <path d="M15.0205 9.60425V15.0209L18.6316 16.8265" />
      </g>
      {glow ? (
        <defs>
          <filter id={filterId} x="-0.8125" y="-0.8125" width="31.667" height="31.6667" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
            <feDropShadow dx="0" dy="0" stdDeviation="2.5" floodColor="currentColor" floodOpacity="0.6" />
          </filter>
        </defs>
      ) : null}
    </Icon>
  );
}
