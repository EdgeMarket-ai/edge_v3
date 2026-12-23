import { useId } from "react";
import Icon from "./icon";

// OKX Wallet logo (user-provided SVG).
export default function OkxWalletIcon(props) {
  const clipId = useId();
  return (
    <Icon viewBox="0 0 93 93" color="none" {...props}>
      <g clipPath={`url(#${clipId})`}>
        <path
          d="M81.7344 0H11.1456C4.99006 0 0 4.99006 0 11.1456V81.7344C0 87.8899 4.99006 92.88 11.1456 92.88H81.7344C87.8899 92.88 92.88 87.8899 92.88 81.7344V11.1456C92.88 4.99006 87.8899 0 81.7344 0Z"
          fill="black"
        />
        <path d="M37.1523 16.7188H16.7188V37.1523H37.1523V16.7188Z" fill="white" />
        <path d="M76.1621 16.7188H55.7285V37.1523H76.1621V16.7188Z" fill="white" />
        <path d="M37.1523 55.7285H16.7188V76.1621H37.1523V55.7285Z" fill="white" />
        <path d="M76.1621 55.7285H55.7285V76.1621H76.1621V55.7285Z" fill="white" />
        <path d="M56.6563 36.2231H36.2227V56.6567H56.6563V36.2231Z" fill="white" />
      </g>
      <defs>
        <clipPath id={clipId}>
          <rect width="92.88" height="92.88" fill="white" />
        </clipPath>
      </defs>
    </Icon>
  );
}
