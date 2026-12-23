import { useId } from "react";
import Icon from "./icon";

export default function BarChartV2Icon({ color = "currentColor", ...props }) {
  const filterId = useId();

  return (
    <Icon viewBox="0 0 99 99" color={color} strokeWidth={7.66667} {...props}>
      <g filter={`url(#${filterId})`}>
        {/* First bar */}
        <path
          d="M27.2487 59.8334H17.6654C15.5483 59.8334 13.832 61.5496 13.832 63.6667V80.9167C13.832 83.0338 15.5483 84.7501 17.6654 84.7501H27.2487C29.3658 84.7501 31.082 83.0338 31.082 80.9167V63.6667C31.082 61.5496 29.3658 59.8334 27.2487 59.8334Z"
          fill={color}
          stroke={color}
        />

        {/* Second bar */}
        <path
          d="M54.0846 42.5834H44.5013C42.3842 42.5834 40.668 44.2996 40.668 46.4167V80.9167C40.668 83.0338 42.3842 84.7501 44.5013 84.7501H54.0846C56.2017 84.7501 57.918 83.0338 57.918 80.9167V46.4167C57.918 44.2996 56.2017 42.5834 54.0846 42.5834Z"
          fill={color}
          stroke={color}
        />

        {/* Third bar */}
        <path
          d="M80.9167 48.3334H71.3333C69.2162 48.3334 67.5 50.0496 67.5 52.1667V80.9167C67.5 83.0338 69.2162 84.7501 71.3333 84.7501H80.9167C83.0338 84.7501 84.75 83.0338 84.75 80.9167V52.1667C84.75 50.0496 83.0338 48.3334 80.9167 48.3334Z"
          fill={color}
          stroke={color}
        />

        {/* Trending line */}
        <path d="M15.75 44.5001L38.75 25.3334L54.0833 36.8334L80.9167 13.8334" />

        {/* Arrow */}
        <path d="M63.668 13.8334H84.7513V34.9167" />
      </g>

      <defs>
        <filter
          id={filterId}
          x="-5.75"
          y="-7.6666"
          width="112"
          height="112"
          filterUnits="userSpaceOnUse"
          colorInterpolationFilters="sRGB"
        >
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feColorMatrix
            in="SourceAlpha"
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
            result="hardAlpha"
          />
          <feOffset />
          <feGaussianBlur stdDeviation="5" />
          <feColorMatrix
            type="matrix"
            values="0 0 0 0 1 0 0 0 0 0.721569 0 0 0 0 0 0 0 0 0.8 0"
          />
          <feBlend
            mode="normal"
            in2="BackgroundImageFix"
            result="effect1_dropShadow"
          />
          <feBlend
            mode="normal"
            in="SourceGraphic"
            in2="effect1_dropShadow"
            result="shape"
          />
        </filter>
      </defs>
    </Icon>
  );
}
