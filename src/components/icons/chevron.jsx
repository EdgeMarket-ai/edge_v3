import { CHEVRON_PATHS } from "@/constants/icons";
import Icon from "./icon";

export default function ChevronIcon({ direction = "right", ...props }) {
  const d = CHEVRON_PATHS[direction] ?? CHEVRON_PATHS.right;

  return (
    <Icon viewBox="0 0 24 24" strokeWidth={3.5} {...props}>
      <path d={d} />
    </Icon>
  );
}
