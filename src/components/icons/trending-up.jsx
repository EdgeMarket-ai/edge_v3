import Icon from "./icon";

// Rising line with an arrowhead: Predictions in the account dropdown (user-provided SVG).
export default function TrendingUpIcon(props) {
  return (
    <Icon viewBox="0 0 18 18" strokeWidth={1.425} {...props}>
      <path d="M12 5.25H16.5V9.75" />
      <path d="M16.5 5.25L10.125 11.625L6.375 7.875L1.5 12.75" />
    </Icon>
  );
}
