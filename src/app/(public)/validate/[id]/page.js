import { Suspense } from "react";
import Image from "next/image";
import { notFound } from "next/navigation";
import Loader from "@/components/common/Loader";
import PageWrapper from "@/components/layout/PageWrapper";
import OutcomeClient from "@/components/pages/validate/outcome/OutcomeClient";
import { ALL_VALIDATIONS } from "@/constants/validations";

// Every validation page is built ahead of time (Cache Components needs at least one)
export function generateStaticParams() {
  return ALL_VALIDATIONS.map(({ id }) => ({ id }));
}

export default async function ValidateOutcomePage({ params }) {
  const { id } = await params;
  if (!ALL_VALIDATIONS.some((item) => item.id === id)) notFound();

  // The globe in the top-right corner, as on the Validations page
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
      {/* Keyed so moving to another validation clears the picked outcome. The open
          tabs arrive as ?tab= and ?view=, read in the browser */}
      <Suspense fallback={<Loader />}>
        <OutcomeClient key={id} validationId={id} />
      </Suspense>
    </PageWrapper>
  );
}
