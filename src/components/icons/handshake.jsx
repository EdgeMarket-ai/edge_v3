import Icon from "./icon";

// Handshake: Sponsorship on the Profile page.
export default function HandshakeIcon(props) {
  return (
    <Icon viewBox="0 0 32 24" strokeWidth={1.9} {...props}>
      {/* Sleeves */}
      <path d="M1.5 5.5 6 3.5l4 10.5-4 2M30.5 5.5 26 3.5 22 14l4 2" />
      {/* Backs of the hands, the right thumb over the left hand */}
      <path d="M7 6.2l5.2-.9 3.8 1.5 3.8-1.5 5.2.9" />
      <path d="M16 6.8l-4 3.7a1.7 1.7 0 0 0 2.3 2.5l2.7-1.9 5.2 4.6" />
      {/* Fingers */}
      <path d="M9.6 14.2l4.6 4.9a1.6 1.6 0 0 0 2.4-2M16.2 19.3l.6.6a1.6 1.6 0 0 0 2.4-2.2M19 18.6a1.6 1.6 0 0 0 2.3-2.2l-.4-.4M21.3 16.9a1.5 1.5 0 0 0 1.4-2.3" />
    </Icon>
  );
}
