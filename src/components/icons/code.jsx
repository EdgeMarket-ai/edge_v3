import Icon from "./icon";

// Code brackets: "Developers" heading in the hamburger menu (user-provided SVG).
export default function CodeIcon(props) {
  return (
    <Icon viewBox="0 0 20 20" strokeWidth={1.5} {...props}>
      <path d="M13.3334 15L18.3334 10L13.3334 5" />
      <path d="M6.66663 5L1.66663 10L6.66663 15" />
      <path d="M11.6667 3.33325L8.33337 16.6666" />
    </Icon>
  );
}
