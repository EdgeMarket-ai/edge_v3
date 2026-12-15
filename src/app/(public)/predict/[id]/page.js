import { Suspense } from "react";
import Image from "next/image";
import { notFound } from "next/navigation";
import Loader from "@/components/common/Loader";
import PageWrapper from "@/components/layout/PageWrapper";
import MarketDetailClient from "@/components/pages/predict/MarketDetailClient";
import { MARKETS } from "@/constants/markets";

// Every market page is built ahead of time (Cache Components needs at least one)
export function generateStaticParams() {
  return MARKETS.map(({ id }) => ({ id }));
}

export default async function MarketPage({ params }) {
  const { id } = await params;
  if (!MARKETS.some((market) => market.id === id)) notFound();

  // A small globe in the top-right corner, and the same photo rising behind the
  // bottom of the page (`.hero-globe-corner` and `.bottom-globe` in globals.css)
  const backdrop = (
    <>
      <div aria-hidden="true" className="hero-globe hero-globe-corner">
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
      <div aria-hidden="true" className="bottom-globe">
        <Image src="/images/hero-earth.jpg" alt="" width={1792} height={768} sizes="100vw" className="h-auto w-full" />
      </div>
    </>
  );

  return (
    <PageWrapper backdrop={backdrop}>
      {/* The outcome picked on the market card arrives as ?pick=, read in the browser */}
      <Suspense fallback={<Loader />}>
        <MarketDetailClient marketId={id} />
      </Suspense>
    </PageWrapper>
  );
}
