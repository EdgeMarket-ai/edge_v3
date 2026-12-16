import Icon from "./icon";

// Animated BNB Chain mark in the market card's "Live on" badge (from BNB Chain mark.svg).
export default function DiamondIcon(props) {
  return (
    <Icon viewBox="0 0 17 17" strokeWidth={1.0625} {...props}>
      <g className="anim-bnb-flip">
        <path
          transform="translate(1.417 1.416)"
          d="M10.6593 2.14558L14.1667 4.25V9.91667L7.08333 14.1667L0 9.91667V4.25L7.08333 0L10.5907 2.10442"
        />
        <path
          transform="translate(4.9587 4.2493)"
          d="M5.3468 1.08308L7.08333 2.125V6.375L3.54167 8.5L0 6.375V2.125L3.54167 0L5.2782 1.04192"
        />
        <path transform="translate(8.5003 7.791)" d="M0 0V1.41667" />
      </g>
    </Icon>
  );
}
