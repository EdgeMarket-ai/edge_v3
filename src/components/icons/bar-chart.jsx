import Icon from "./icon";

// Three rising bars (from bars.svg); animates on hover.
export default function BarChartIcon({ className = "", ...props }) {
  return (
    <Icon viewBox="0 0 31 31" strokeWidth={2.52} className={`anim-hover ${className}`.trim()} {...props}>
      <path className="anim-bars-3" transform="translate(22.6799 12.6007)" pathLength="1" d="M0 12.6V0" />
      <path className="anim-bars-2" transform="translate(15.1199 5.0407)" pathLength="1" d="M0 20.16V0" />
      <path className="anim-bars-1" transform="translate(7.5599 17.64)" pathLength="1" d="M0 7.56V0" />
    </Icon>
  );
}
