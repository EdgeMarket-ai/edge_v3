import Icon from "./icon";

// Circled "i": the incorrect-prediction note on the market page (user-provided SVG).
export default function InfoIcon(props) {
  return (
    <Icon viewBox="0 0 28 28" strokeWidth={2.3004} {...props}>
      <path d="M25.3045 13.8018C25.3045 20.1542 20.1549 25.3038 13.8025 25.3038C7.45016 25.3038 2.30054 20.1542 2.30054 13.8018C2.30054 7.44943 7.45016 2.2998 13.8025 2.2998C20.1549 2.2998 25.3045 7.44943 25.3045 13.8018Z" />
      <path d="M13.803 18.403V13.8022" />
      <path d="M13.803 9.20068H13.813" />
    </Icon>
  );
}
