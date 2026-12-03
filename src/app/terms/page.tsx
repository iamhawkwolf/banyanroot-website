import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { APP_URL } from "@/config/site";

export const metadata: Metadata = {
  title: "Terms",
  description: "The terms for using the Banyanroot website and its live demo.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <>
      <PageHero eyebrow="Terms" title={<>Using this <span className="accent">website</span>.</>}>
        <p>Short and plain. Last updated 3 December 2026.</p>
      </PageHero>

      <section className="section bg-frame">
        <div className="wrap max-w-[760px]">
          <div className="prose-site">
            <h2>This website</h2>
            <p>
              This website describes Banyanroot, HR consultancy software for India. You may read it and use the enquiry
              form to ask us about the product. Please give true details when you do.
            </p>

            <h2>The live demo</h2>
            <p>
              The <a href={APP_URL} target="_blank" rel="noopener">live demo</a> is for looking around. It holds sample
              data only, it may be reset at any time, and it is provided as it is. Please do not enter real personal
              details, passwords or confidential information into it. Nothing in the demo is sent by email or WhatsApp.
            </p>

            <h2>What we say about the product</h2>
            <p>
              We describe the product as it works today. Plans, limits and prices shown here are a guide. Your plan,
              fees and the terms of service are agreed with you in writing before you become a customer.
            </p>

            <h2>Our content</h2>
            <p>
              The Banyanroot name, logo, screenshots and text belong to us. Please do not copy or reuse them without
              asking.
            </p>

            <h2>Limits</h2>
            <p>
              We work to keep this website accurate and available, but we cannot promise it is always error-free or
              always online. To the extent the law allows, we are not liable for loss from using this website. Nothing
              here limits rights you have under Indian law.
            </p>

            <h2>Your details</h2>
            <p>
              How we handle what you send us is on the <Link href="/privacy">privacy page</Link>.
            </p>

            <h2>Law</h2>
            <p>These terms are governed by the laws of India.</p>
          </div>
        </div>
      </section>
    </>
  );
}
