import {
  BarChartV2Icon,
  CoinStackIcon,
  GiftIcon,
  HandshakeIcon,
  PeopleIcon,
  ShieldIcon,
  StarIcon,
  TrophyIcon,
} from "@/components/icons";

// Icons for the `icon` keys in constants/profile.js
export const PROFILE_ICONS = {
  bars: BarChartV2Icon,
  coins: CoinStackIcon,
  gift: GiftIcon,
  handshake: HandshakeIcon,
  people: PeopleIcon,
  shield: ShieldIcon,
  star: StarIcon,
  trophy: TrophyIcon,
};

/** +71, -25 or 0 */
export function signedPoints(points) {
  return points > 0 ? `+${points}` : String(points);
}

export function pointsTone(points) {
  if (!points) return "text-primary";
  return points > 0 ? "text-success" : "text-danger";
}
