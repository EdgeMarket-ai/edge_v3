import Icon from "./icon";

// Scalloped badge with a tick: a verified account. The badge fills with the text
// colour; the tick is white on it.
export default function VerifiedIcon(props) {
  return (
    <Icon viewBox="0 0 24 24" strokeWidth={2.2} {...props}>
      <path
        fill="currentColor"
        stroke="none"
        d="M21.2 12A4 4 0 0 1 18.5 18.5 4 4 0 0 1 12 21.2 4 4 0 0 1 5.5 18.5 4 4 0 0 1 2.8 12 4 4 0 0 1 5.5 5.5 4 4 0 0 1 12 2.8 4 4 0 0 1 18.5 5.5 4 4 0 0 1 21.2 12Z"
      />
      <path className="stroke-white" d="m8 12.3 2.8 2.8 5.2-5.7" />
    </Icon>
  );
}
