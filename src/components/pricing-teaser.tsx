import Link from "next/link";
import { PlanCards } from "./plan-cards";
import { SHOW_PRICES } from "@/config/site";

export function PricingTeaser() {
  return (
    <section className="section bg-card" aria-labelledby="pricing-title">
      <div className="wrap">
        <p className="eyebrow" data-reveal>
          Pricing
        </p>
        <h2 id="pricing-title" className="h-section mt-4 max-w-3xl" data-reveal style={{ ["--i" as string]: 1 }}>
          Plans that grow with <span className="accent accent-ink">your clients</span>.
        </h2>
        <p className="lede mt-5" data-reveal style={{ ["--i" as string]: 2 }}>
          {SHOW_PRICES
            ? "Pricing follows the size of your consultancy: how many clients you run and how many people use it."
            : "Plans follow the size of your consultancy: how many clients you run and how many people use it. Talk to us and we will suggest the right one."}
        </p>
        <div className="mt-12">
          <PlanCards />
        </div>
        <p className="mt-6">
          <Link href="/pricing" className="btn btn-quiet">
            See the plans in full
          </Link>
        </p>
      </div>
    </section>
  );
}
