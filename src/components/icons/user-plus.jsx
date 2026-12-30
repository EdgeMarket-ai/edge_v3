import Icon from "./icon";

// Person with a plus: the Follow button on the Profile page.
export default function UserPlusIcon(props) {
  return (
    <Icon viewBox="0 0 24 24" strokeWidth={2} {...props}>
      <circle cx="9" cy="7.5" r="4" />
      <path d="M2 20.5V19a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v1.5" />
      <path d="M19.5 8v6M16.5 11h6" />
    </Icon>
  );
}
