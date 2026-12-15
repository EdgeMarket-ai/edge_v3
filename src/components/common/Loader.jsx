const dotBase =
  "absolute h-full w-[30%] after:absolute after:left-0 after:h-0 after:w-full after:rounded-full after:bg-primary after:pb-[100%] after:content-['']";

/**
 * Three-body spinner (keyframes defined in globals.css).
 */
export default function Loader({ className = "min-h-[65vh]" }) {
  return (
    <div className={`flex w-full items-center justify-center ${className}`}>
      <div
        role="status"
        aria-label="Loading"
        className="relative inline-block size-[35px] animate-[spin78236_2s_linear_infinite]"
      >
        <div
          className={`${dotBase} bottom-[5%] left-0 origin-[50%_85%] rotate-[60deg] after:bottom-0 after:animate-[wobble1_0.8s_ease-in-out_-0.24s_infinite]`}
        />
        <div
          className={`${dotBase} right-0 bottom-[5%] origin-[50%_85%] -rotate-[60deg] after:bottom-0 after:animate-[wobble1_0.8s_ease-in-out_-0.12s_infinite]`}
        />
        <div
          className={`${dotBase} -bottom-[5%] left-0 translate-x-[116.666%] after:top-0 after:animate-[wobble2_0.8s_ease-in-out_infinite]`}
        />
        <span className="sr-only">Loading...</span>
      </div>
    </div>
  );
}
