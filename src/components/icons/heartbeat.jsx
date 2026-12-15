import Icon from "./icon";

// Heartbeat / pulse mark in the market card's "ACTIVE" badge (user-provided SVG).
export default function HeartbeatIcon(props) {
  return (
    <Icon viewBox="0 0 19 15" strokeWidth={1.66667} {...props}>
      <path d="M0.833344 7.50004H5.00001L7.50001 0.833374L10.8333 14.1667L13.3333 7.50004H17.5" />
    </Icon>
  );
}
