import { useId } from "react";
import Icon from "./icon";

// Trust Wallet shield logo (user-provided SVG).
export default function TrustWalletIcon(props) {
  const gradientId = useId();
  return (
    <Icon viewBox="0 0 82 92" color="none" {...props}>
      <path d="M0 13.2766L40.8984 0V91.9119C11.685 79.6562 0 56.1677 0 42.8929V13.2766Z" fill="#0500FF" />
      <path
        d="M81.7988 13.2766L40.9004 0V91.9119C70.1138 79.6562 81.7988 56.1677 81.7988 42.8929V13.2766Z"
        fill={`url(#${gradientId})`}
      />
      <defs>
        <linearGradient
          id={gradientId}
          x1="71.0206"
          y1="-6.40695"
          x2="40.195"
          y2="90.7046"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0.02" stopColor="#0000FF" />
          <stop offset="0.08" stopColor="#0094FF" />
          <stop offset="0.16" stopColor="#48FF91" />
          <stop offset="0.42" stopColor="#0094FF" />
          <stop offset="0.68" stopColor="#0038FF" />
          <stop offset="0.9" stopColor="#0500FF" />
        </linearGradient>
      </defs>
    </Icon>
  );
}
