import Icon from "./icon";

// X (Twitter) logo: social link in the hamburger menu (user-provided SVG). A filled
// shape, unlike the line icons, so it fills with the text colour instead of stroking.
export default function XLogoIcon(props) {
  return (
    <Icon viewBox="0 0 12 11" {...props}>
      <path
        fill="currentColor"
        stroke="none"
        d="M9.20292 0H10.9948L7.08013 4.47417L11.6854 10.5625H8.0795L5.25525 6.86996L2.02367 10.5625H0.23075L4.41783 5.77688L0 0H3.69742L6.25029 3.37513L9.20292 0ZM8.57404 9.49H9.56692L3.15792 1.01617H2.09246L8.57404 9.49Z"
      />
    </Icon>
  );
}
