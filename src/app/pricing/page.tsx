import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { PlanCards } from "@/components/plan-cards";
import { SHOW_PRICES } from "@/config/site";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Banyanroot plans follow the size of your consultancy: how many clients you run and how many people use it. Starter, Growth, Pro and Enterprise.",
  alternates: { canonical: "/pricing" },
};

export default function PricingPage() {
  return (
    <>
      <PageHero eyebrow="Pricing" title={<>Plans that grow with <span className="accent">your clients</span>.</>}>
        <p>
          {SHOW_PRICES
            ? "Pricing follows the size of your consultancy: how many clients you run and how many people use it."
            : "Plans follow the size of your consultancy: how many clients you run and how many people use it. Talk to us and we will suggest the right one."}
        </p>
      </PageHero>

      <section className="section bg-frame" aria-labelledby="plans-title">
        <div className="wrap">
          <h2 id="plans-title" className="sr-only">
            Plans
          </h2>
          <PlanCards />

          <div className="mt-20 grid gap-6 md:grid-cols-2">
            <div className="glass p-7" data-reveal>
              <h3 className="h-card">How we choose your plan</h3>
              <p className="mt-3 text-ink-2">
                Two questions: how many clients do you serve today, and in a year? And how many of your team will log in?
                That gives the plan. We will say it plainly on a call or in writing.
              </p>
            </div>
            <div className="glass p-7" data-reveal style={{ ["--i" as string]: 1 }}>
              <h3 className="h-card">Several branches?</h3>
              <p className="mt-3 text-ink-2">
                Each branch runs as a separate account today. A head-office view that rolls up all branches is planned
                and is not built yet, and we will not promise a date. Tell us how your firm is set up and we will be
                honest about what fits.
              </p>
            </div>
          </div>

          <div className="mt-12 flex flex-col gap-3 sm:flex-row">
            <Link href="/contact" className="btn btn-primary-light">
              Book a walkthrough
            </Link>
            <Link href="/#faq" className="btn btn-quiet">
              Read the questions we hear most
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
