import Icon from "./icon";

// Robot: "Bots" heading in the hamburger menu (user-provided SVG).
export default function RobotIcon(props) {
  return (
    <Icon viewBox="0 0 20 20" strokeWidth={1.5} {...props}>
      <path d="M9.99996 6.66659V3.33325H6.66663" />
      <path d="M5.00004 6.66675H15C15.9205 6.66675 16.6667 7.41294 16.6667 8.33341V15.0001C16.6667 15.9206 15.9205 16.6667 15 16.6667H5.00004C4.07957 16.6667 3.33337 15.9206 3.33337 15.0001V8.33341C3.33337 7.41294 4.07957 6.66675 5.00004 6.66675Z" />
      <path d="M1.66663 11.6667H3.33329" />
      <path d="M16.6666 11.6667H18.3333" />
      <path d="M12.5 10.8333V12.4999" />
      <path d="M7.5 10.8333V12.4999" />
    </Icon>
  );
}
