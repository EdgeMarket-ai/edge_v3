import Image from "next/image";
import PageWrapper from "@/components/layout/PageWrapper";
import MarketsPageClient from "@/components/pages/markets/MarketsPageClient";

export default function Home() {
  // One globe photo for every screen size. Its size, crop and fade (the mobile
  // design below md, the Figma desktop crop and gradient from md up) are set by
  // `.hero-globe` in globals.css.
  const backdrop = (
    <div aria-hidden="true" className="hero-globe">
      <Image
        src="/images/hero-earth.jpg"
        alt=""
        width={1792}
        height={768}
        preload
        sizes="(min-width: 48rem) 122vw, 56vw"
        className="h-auto w-full"
      />
    </div>
  );

  return (
    <PageWrapper backdrop={backdrop}>
      <MarketsPageClient />
    </PageWrapper>
  );
}
