import Icon from "./icon";

// Rising market bars (from Market bars.svg); animates on hover.
export default function TrendIcon({ className = "", ...props }) {
  return (
    <Icon viewBox="0 0 22 23" strokeWidth={2.29167} className={`anim-hover ${className}`.trim()} {...props}>
      <g transform="translate(1.75 1.91667)">
        <path className="anim-trend-1" transform="translate(0 12.8333)" pathLength="1" d="M0 6.41667V0" />
        <path className="anim-trend-2" transform="translate(4.58333 9.16602)" pathLength="1" d="M0 10.0833V0" />
        <path className="anim-trend-3" transform="translate(9.16667 5.49935)" pathLength="1" d="M0 13.75V0" />
        <path className="anim-trend-4" transform="translate(13.75 1.83268)" pathLength="1" d="M0 17.4167V0" />
        <path className="anim-trend-5" transform="translate(18.4167 -0.000651479)" pathLength="1" d="M0 19.25V0" />
      </g>
    </Icon>
  );
}
