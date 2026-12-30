import Icon from "./icon";

// Two stacks of coins: Liquidity, rewards and pool amounts on the Profile page.
export default function CoinStackIcon(props) {
  return (
    <Icon viewBox="0 0 28 26" strokeWidth={1.9} {...props}>
      <ellipse cx="18.5" cy="4.5" rx="7.5" ry="2.8" />
      <path d="M11 4.5v3.6c0 1.5 3.4 2.8 7.5 2.8S26 9.6 26 8.1V4.5" />
      <path d="M26 8.1v3.6c0 1.4-2.5 2.4-5.8 2.7M26 11.7v3.6c0 1.4-2.5 2.4-5.8 2.7" />
      <ellipse cx="9.5" cy="14" rx="7.5" ry="2.8" />
      <path d="M2 14v3.6c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8V14" />
      <path d="M2 17.6v3.6c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8v-3.6" />
    </Icon>
  );
}
