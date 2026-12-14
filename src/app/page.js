import Image from "next/image";
import Navbar from "@/components/layout/Navbar";
import MarketsPageClient from "@/components/markets/MarketsPageClient";

export default function Home() {
  return (
    <div className="relative isolate min-h-screen overflow-x-clip text-primary">
      {/* Globe backdrop: fixed to the viewport so it stays visible on every screen
          size and while scrolling. On phones it is framed on the globe (≈64% across
          the photo); from xl up it matches the Figma crop. */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <Image
          src="/images/hero-earth.jpg"
          alt=""
          fill
          loading="eager"
          fetchPriority="high"
          sizes="100vw"
          className="object-cover object-[64%_0%] opacity-(--globe-opacity) md:object-[58%_0%] xl:object-top"
        />
        <div className="absolute inset-0 bg-linear-to-b from-page/0 via-page/35 to-page/90 light:from-page/30 light:via-page/55" />
      </div>

      <div className="flex min-h-screen flex-col">
        <Navbar />
        <main className="flex-1">
          <MarketsPageClient />
        </main>
      </div>
    </div>
  );
}
