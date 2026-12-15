import Icon from "./icon";

// Three rising bars: "Market Ends" on market cards, the Analytics tab, User
// History and the league tag on the market page (user-provided SVG).
export default function BarChartIcon(props) {
  return (
    <Icon viewBox="0 0 30 30" strokeWidth={2.99052} {...props}>
      <path d="M22.4285 24.921V12.4604" />
      <path d="M14.9524 24.9217V4.98486" />
      <path d="M7.47632 24.9221V17.4458" />
    </Icon>
  );
}
