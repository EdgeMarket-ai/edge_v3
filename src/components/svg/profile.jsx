import Icon from "./icon";

// Single person. Hand-drawn stand-in until the Figma export is available
// (the previous file was an accidental copy of people.jsx).
export default function ProfileIcon(props) {
  return (
    <Icon viewBox="0 0 24 24" strokeWidth={2} {...props}>
      <circle cx="12" cy="7.5" r="4.5" />
      <path d="M4 21v-1.5A5.5 5.5 0 0 1 9.5 14h5a5.5 5.5 0 0 1 5.5 5.5V21" />
    </Icon>
  );
}
