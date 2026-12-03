import Link from "next/link";
import { DemoSequence } from "./demo-sequence";
import { FactCounters } from "./fact-counters";
import { Magnetic } from "./magnetic";
import { FORM_ANCHOR } from "@/config/site";

export function DemoBand() {
  return (
    <section id="demo" className="night on-dark section" aria-labelledby="demo-title">
      <div className="wrap">
        <div className="grid items-center gap-12 lg:grid-cols-[5fr_7fr] lg:gap-16">
          <div>
            <p className="eyebrow" data-reveal>
              See the product
            </p>
            <h2 id="demo-title" className="h-section mt-4" data-reveal style={{ ["--i" as string]: 1 }}>
              See the real product, <span className="accent">with your clients in mind.</span>
            </h2>
            <p className="lede mt-5" data-reveal style={{ ["--i" as string]: 2 }}>
              Tell us about your consultancy and we will give you a walkthrough of the real product, with sample data, built
              around the clients and team you have.
            </p>
            <div className="mt-8 flex flex-wrap gap-3" data-reveal style={{ ["--i" as string]: 3 }}>
              <Magnetic>
                <Link href={`#${FORM_ANCHOR}`} className="btn btn-primary whitespace-nowrap">
                  Book a walkthrough
                </Link>
              </Magnetic>
            </div>
            <ul className="mt-8 space-y-2 text-[0.9375rem]" data-reveal style={{ ["--i" as string]: 4 }}>
              <li>We show you the consultant side and the portal your clients would use.</li>
              <li>The demo holds sample data only. Nothing in it is emailed or sent on WhatsApp.</li>
              <li>Ask us if you would like a demo to try yourself.</li>
            </ul>
          </div>
          <div data-reveal style={{ ["--i" as string]: 2 }}>
            <DemoSequence />
          </div>
        </div>
        <FactCounters />
      </div>
    </section>
  );
}
