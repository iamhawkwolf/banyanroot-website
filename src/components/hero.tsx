import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { AnimatedGlyph } from "./animated-glyph";
import { BrowserFrame } from "./browser-frame";
import { HeroParallax } from "./hero-parallax";
import { Magnetic } from "./magnetic";
import { APP_URL, FORM_ANCHOR } from "@/config/site";
import { SHOTS } from "@/config/content";

export function Hero() {
  return (
    <section className="night on-dark relative overflow-hidden pb-24 pt-[104px] lg:pt-[120px]" aria-labelledby="hero-title">
      <HeroParallax className="wrap relative">
        {/* Glow behind the tree */}
        <div
          aria-hidden="true"
          className="glow pointer-events-none absolute -right-24 -top-24 h-[640px] w-[640px] max-w-[120vw] rounded-full lg:right-[-60px] lg:top-[-40px] lg:h-[820px] lg:w-[820px]"
        />

        <div className="relative grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-6">
          <div className="pt-6 lg:pt-12">
            <p className="eyebrow hero-in" style={{ ["--d" as string]: 60 }}>
              HR consultancy software for India
            </p>
            <h1 id="hero-title" className="h-hero hero-in mt-6" style={{ ["--d" as string]: 140 }}>
              HR consultancy, <span className="accent">one login</span>.
            </h1>
            <p className="lede hero-in mt-6" style={{ ["--d" as string]: 260 }}>
              Run every client, requisition, candidate and compliance date for your consultancy in one place, built for
              how Indian consultancies work.
            </p>
            <div className="hero-in mt-9 flex flex-col gap-3 sm:flex-row" style={{ ["--d" as string]: 380 }}>
              <Magnetic>
                <Link href={`#${FORM_ANCHOR}`} className="btn btn-primary w-full sm:w-auto">
                  Book a walkthrough
                </Link>
              </Magnetic>
              <Magnetic>
                <a href={APP_URL} target="_blank" rel="noopener" className="btn btn-ghost-dark w-full sm:w-auto">
                  Try the live demo
                  <ArrowUpRight size={18} aria-hidden="true" />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </Magnetic>
            </div>
            <p className="hero-in mt-4 text-sm !text-white/60" style={{ ["--d" as string]: 460 }}>
              No sign-up for the demo: choose Explore as Admin.
            </p>
          </div>

          <div className="par relative mx-auto aspect-square w-[min(72vw,300px)] lg:w-[min(36vw,460px)]" style={{ ["--dx" as string]: "-18px", ["--dy" as string]: "-12px" }}>
            <div className="float-slow h-full w-full">
              <AnimatedGlyph className="h-full w-full" />
            </div>
          </div>
        </div>

        {/* The product, rising into view */}
        <div className="relative mt-12 lg:mt-14" style={{ perspective: "1600px" }}>
          <div
            className="par frame-rise mx-auto max-w-[1080px]"
            style={{ ["--dx" as string]: "14px", ["--dy" as string]: "8px" }}
          >
            <BrowserFrame shot={SHOTS.dashboard} priority sizes="(min-width: 1200px) 1080px, 100vw" />
          </div>
          <p className="mt-5 text-center text-sm !text-white/60">
            The real product, with sample data. Tap &ldquo;Try the live demo&rdquo; to click around.
          </p>
        </div>
      </HeroParallax>
    </section>
  );
}
