import Icon from "./icon";

// Ticked box: Vote row in the hamburger menu (user-provided SVG).
export default function CheckboxIcon(props) {
  return (
    <Icon viewBox="0 0 17 17" strokeWidth={1.275} {...props}>
      <path d="M3.54167 2.125H13.4583C14.2407 2.125 14.875 2.75926 14.875 3.54167V13.4583C14.875 14.2407 14.2407 14.875 13.4583 14.875H3.54167C2.75926 14.875 2.125 14.2407 2.125 13.4583V3.54167C2.125 2.75926 2.75926 2.125 3.54167 2.125Z" />
      <path d="M6.375 8.49992L7.79167 9.91659L10.625 7.08325" />
    </Icon>
  );
}
