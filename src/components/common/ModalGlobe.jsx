import Image from "next/image";
import { CONNECT_GLOBE_IMAGE } from "@/constants/connect";

/**
 * The globe along a modal's bottom edge (the Connect Wallet, X and Email modals).
 * The photo's globe sits right of centre (its arc centred at about 70% of the
 * width), so the photo is centred on that point and drawn twice the modal's width,
 * a little flattened, so the arc is level and meets both bottom corners. Its own
 * edges stay outside the modal. Put it inside a `relative overflow-hidden` dialog;
 * `className` can hide it (e.g. "hidden md:block").
 */
export default function ModalGlobe({ className = "" }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-x-0 bottom-0 h-20 overflow-hidden opacity-(--globe-opacity) mix-blend-lighten md:h-24 light:mix-blend-normal ${className}`}
    >
      <Image
        src={CONNECT_GLOBE_IMAGE}
        alt=""
        width={1792}
        height={768}
        sizes="(min-width: 768px) 1600px, 200vw"
        className="absolute top-4 left-1/2 h-100 w-[200%] max-w-none -translate-x-[69.5%] md:top-6 md:h-115"
      />
    </div>
  );
}
