import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { DemoSequence } from "./demo-sequence";
import { FactCounters } from "./fact-counters";
import { Magnetic } from "./magnetic";
import { APP_URL, FORM_ANCHOR } from "@/config/site";

export function DemoBand() {
  return (
    <section id="demo" className="night on-dark section" aria-labelledby="demo-title">
      <div className="wrap">
        <div className="grid items-center gap-12 lg:grid-cols-[5fr_7fr] lg:gap-16">
          <div>
            <p className="eyebrow" data-reveal>
              See it live
            </p>
            <h2 id="demo-title" className="h-section mt-4" data-reveal style={{ ["--i" as string]: 1 }}>
              Click around the real product. <span className="accent">No sign-up.</span>
            </h2>
            <p className="lede mt-5" data-reveal style={{ ["--i" as string]: 2 }}>
              Open the live demo and choose Explore as Admin. There is no password. Inside, a Take the tour button walks
              you through it.
            </p>
            <div className="mt-8 flex flex-wrap gap-3" data-reveal style={{ ["--i" as string]: 3 }}>
              <Magnetic>
                <a href={APP_URL} target="_blank" rel="noopener" className="btn btn-primary whitespace-nowrap">
                  Try the live demo, no sign-up
                  <ArrowUpRight size={18} aria-hidden="true" />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </Magnetic>
              <Link href={`#${FORM_ANCHOR}`} className="btn btn-ghost-dark whitespace-nowrap">
                Book a walkthrough
              </Link>
            </div>
            <ul className="mt-8 space-y-2 text-[0.9375rem]" data-reveal style={{ ["--i" as string]: 4 }}>
              <li>You can also explore as a Consultant or as a Client, to see the portal your clients would use.</li>
              <li>The demo holds sample data only. Please do not enter real personal details.</li>
              <li>Nothing is ever emailed or sent on WhatsApp from the demo.</li>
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
