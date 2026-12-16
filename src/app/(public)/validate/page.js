import Image from "next/image";
import PageWrapper from "@/components/layout/PageWrapper";
import ValidationsClient from "@/components/pages/validate/ValidationsClient";

export default function ValidatePage() {
  // The small globe in the top-right corner, as on the market page
  // (`.hero-globe-corner` in globals.css)
  const backdrop = (
    <div aria-hidden="true" className="hero-globe hero-globe-corner">
      <Image
        src="/images/hero-earth.jpg"
        alt=""
        width={1792}
        height={768}
        preload
        sizes="(min-width: 48rem) 55vw, 56vw"
        className="h-auto w-full"
      />
    </div>
  );

  return (
    <PageWrapper backdrop={backdrop}>
      <ValidationsClient />
    </PageWrapper>
  );
}
