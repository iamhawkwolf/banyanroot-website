import type { Metadata } from "next";
import { BuiltForIndia } from "@/components/built-for-india";
import { DemoBand } from "@/components/demo-band";
import { FaqSection } from "@/components/faq-section";
import { FeaturesBento } from "@/components/features-bento";
import { FinalCta } from "@/components/final-cta";
import { LazyEnquiryForm } from "@/components/lazy-enquiry-form";
import { Hero } from "@/components/hero";
import { JsonLd } from "@/components/json-ld";
import { PlatformScroll } from "@/components/platform-scroll";
import { PricingTeaser } from "@/components/pricing-teaser";
import { ProblemStrip } from "@/components/problem-strip";
import { ProofPlaceholder } from "@/components/proof-placeholder";
import { WhoFor } from "@/components/who-for";
import { CONTACT_EMAIL, SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/config/site";

export const metadata: Metadata = {
  title: { absolute: "Banyanroot: HR consultancy software for India" },
  description:
    "Banyanroot is HR consultancy software for India: clients, requisitions, candidate pool and resume upload, pipeline, tasks and PF, ESI, PT and TDS compliance dates in one login.",
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Organization",
              "@id": `${SITE_URL}/#organization`,
              name: SITE_NAME,
              url: SITE_URL,
              logo: `${SITE_URL}/icon.svg`,
              ...(CONTACT_EMAIL ? { email: CONTACT_EMAIL } : {}),
            },
            {
              "@type": "SoftwareApplication",
              name: SITE_NAME,
              url: SITE_URL,
              description: SITE_DESCRIPTION,
              applicationCategory: "BusinessApplication",
              operatingSystem: "Web",
              publisher: { "@id": `${SITE_URL}/#organization` },
              audience: { "@type": "Audience", audienceType: "HR consultancies and recruitment agencies in India" },
            },
          ],
        }}
      />
      <Hero />
      <ProblemStrip />
      <PlatformScroll />
      <FeaturesBento />
      <DemoBand />
      <BuiltForIndia />
      <WhoFor />
      <ProofPlaceholder />
      <PricingTeaser />
      <FaqSection />
      <FinalCta form={<LazyEnquiryForm source="home" />} />
    </>
  );
}
