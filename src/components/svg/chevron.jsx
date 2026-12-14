import Icon from "./icon";

const PATHS = {
  left: "M15 4L7 12L15 20",
  right: "M9 4L17 12L9 20",
  up: "M4 15L12 7L20 15",
  down: "M4 9L12 17L20 9",
};

export default function ChevronIcon({ direction = "right", ...props }) {
  const d = PATHS[direction] ?? PATHS.right;

  return (
    <Icon viewBox="0 0 24 24" strokeWidth={3.5} {...props}>
      <path d={d} />
    </Icon>
  );
}
