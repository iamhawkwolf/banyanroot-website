"use client";

import { useEffect, useRef, useState } from "react";
import { BrowserFrame } from "./browser-frame";
import { Glyph } from "./logo";
import { STEPS } from "@/config/content";
import { getLenis, subscribeLenis } from "@/lib/lenis-store";

type Mode = "static" | "pinned";

/**
 * "The platform in one scroll".
 * Desktop with motion: the section pins and the banyan grows as you scroll (GSAP ScrollTrigger, scrubbed).
 * Phones, short screens and reduced motion: a plain stacked list with simple reveals.
 * The server renders the stacked list, so it works without JavaScript.
 */
export function PlatformScroll() {
  const [mode, setMode] = useState<Mode>("static");

  useEffect(() => {
    const wide = window.matchMedia("(min-width: 1024px) and (min-height: 640px)");
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setMode(wide.matches && !calm.matches ? "pinned" : "static");
    update();
    wide.addEventListener("change", update);
    calm.addEventListener("change", update);
    return () => {
      wide.removeEventListener("change", update);
      calm.removeEventListener("change", update);
    };
  }, []);

  return (
    <section id="platform" className="night on-dark relative" aria-labelledby="platform-title">
      {mode === "pinned" ? <Pinned /> : <Stacked />}
    </section>
  );
}

/* ---------- Stacked version (phones, reduced motion, no JS) ---------- */
function Stacked() {
  return (
    <div className="wrap section">
      <p className="eyebrow" data-reveal>
        The platform in one scroll
      </p>
      <h2 id="platform-title" className="h-section mt-4 max-w-3xl" data-reveal style={{ ["--i" as string]: 1 }}>
        The crown is your clients. The roots are <span className="accent">one shared base</span>.
      </h2>
      <div className="mt-6 flex items-center gap-5" data-reveal style={{ ["--i" as string]: 2 }}>
        <Glyph className="h-24 w-24 flex-none text-white" />
        <p className="max-w-md text-[0.9375rem]">
          Every client branches out from the top. Candidates, compliance and billing grow from the same roots.
        </p>
      </div>
      <ol className="mt-14 space-y-16 lg:space-y-24">
        {STEPS.map((s, i) => (
          <li key={s.key} className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
            <div data-reveal className={i % 2 ? "lg:order-2" : ""}>
              <p className="eyebrow">
                Step {i + 1} of {STEPS.length} · {s.part}
              </p>
              <h3 className="mt-3 text-3xl font-semibold leading-tight tracking-[-0.025em] text-white">{s.title}</h3>
              <p className="mt-4 max-w-lg">{s.text}</p>
            </div>
            <div data-reveal style={{ ["--i" as string]: 1 }}>
              <BrowserFrame shot={s.shot} sizes="(min-width: 1024px) 560px, 100vw" />
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

/* ---------- Pinned version (desktop, motion allowed) ---------- */
function Pinned() {
  const pinRef = useRef<HTMLDivElement>(null);
  const svgWrap = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const triggerRef = useRef<{ start: number; end: number } | null>(null);

  useEffect(() => {
    const pin = pinRef.current;
    const wrap = svgWrap.current;
    if (!pin || !wrap) return;
    let cancelled = false;
    let cleanup: (() => void) | undefined;

    (async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")]);
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);

      const ctx = gsap.context(() => {
        const roots = wrap.querySelectorAll<SVGPathElement>(".root");
        const leaves = Array.from(wrap.querySelectorAll<SVGPathElement>(".leaf")).sort(
          (a, b) => Number(a.dataset.order) - Number(b.dataset.order),
        );

        // The crown opens in the first 40% of the scroll, the roots draw in the last 60%.
        const tl = gsap.timeline({ defaults: { ease: "none" } });
        tl.fromTo(
          leaves,
          { "--s": 0, opacity: 0 },
          {
            "--s": 1,
            opacity: (_i: number, t: Element) => Number((t as SVGElement).dataset.o),
            duration: 0.13,
            stagger: 0.045,
          },
          0,
        ).fromTo(
          roots,
          { strokeDasharray: "1 2", strokeDashoffset: 1 },
          { strokeDashoffset: 0, duration: 0.2, stagger: 0.1 },
          0.4,
        );

        const st = ScrollTrigger.create({
          trigger: pin,
          start: "top top",
          end: () => `+=${Math.round(window.innerHeight * STEPS.length * 0.7)}`,
          pin: true,
          pinSpacing: true,
          scrub: 0.6,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          animation: tl,
          onUpdate: (self) => {
            const i = Math.min(STEPS.length - 1, Math.floor(self.progress * STEPS.length));
            setActive((prev) => (prev === i ? prev : i));
          },
          onRefresh: (self) => {
            triggerRef.current = { start: self.start, end: self.end };
          },
        });
        triggerRef.current = { start: st.start, end: st.end };
      }, pin);

      // Keep ScrollTrigger in step with Lenis's smooth scrolling.
      let unsubLenis: (() => void) | undefined;
      const unsub = subscribeLenis((lenis) => {
        unsubLenis?.();
        unsubLenis = undefined;
        if (!lenis) return;
        unsubLenis = lenis.on("scroll", ScrollTrigger.update);
        ScrollTrigger.refresh();
      });

      // The stacked layout (server render) swaps for the pinned one after hydration, which moves everything
      // below it. If the visitor arrived with, or clicked, an in-page link in that moment, land on the target.
      const hash = decodeURIComponent(window.location.hash.slice(1));
      if (hash && performance.now() < 8000) {
        requestAnimationFrame(() => {
          ScrollTrigger.refresh();
          document.getElementById(hash)?.scrollIntoView({ block: "start" });
        });
      }

      // Layout above may settle after images; refresh once everything has loaded.
      const onLoad = () => ScrollTrigger.refresh();
      window.addEventListener("load", onLoad);

      cleanup = () => {
        window.removeEventListener("load", onLoad);
        unsub();
        unsubLenis?.();
        ctx.revert();
      };
    })();

    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, []);

  const goTo = (i: number) => {
    const t = triggerRef.current;
    if (!t) return;
    const y = t.start + (t.end - t.start) * ((i + 0.5) / STEPS.length);
    const lenis = getLenis();
    if (lenis) lenis.scrollTo(y, { duration: 1.2 });
    else window.scrollTo({ top: y });
  };

  const step = STEPS[active];

  return (
    <div ref={pinRef} className="relative flex min-h-svh flex-col justify-center overflow-hidden pt-[88px] pb-10">
      <div className="wrap grid items-center gap-10 xl:gap-16 lg:grid-cols-[5fr_7fr]">
        {/* Left: the growing tree and the step text */}
        <div>
          <p className="eyebrow">The platform in one scroll</p>
          <h2 id="platform-title" className="mt-3 text-[clamp(1.75rem,1.2rem+1.6vw,2.5rem)] font-semibold leading-[1.08] tracking-[-0.025em]">
            The crown is your clients. The roots are <span className="accent">one shared base</span>.
          </h2>

          <div className="relative mt-6 flex items-center gap-6">
            <div ref={svgWrap} className="h-[clamp(150px,26vh,250px)] w-[clamp(150px,26vh,250px)] flex-none">
              <Glyph className="h-full w-full text-white" />
            </div>
            <ul className="space-y-3 text-sm" aria-hidden="true">
              <li className={`transition-opacity duration-500 ${active < 2 ? "opacity-100" : "opacity-40"}`}>
                <span className="font-semibold text-white">Crown</span>
                <br />
                <span className="text-white/70">Your clients</span>
              </li>
              <li className={`transition-opacity duration-500 ${active >= 2 ? "opacity-100" : "opacity-40"}`}>
                <span className="font-semibold text-white">Roots</span>
                <br />
                <span className="text-white/70">Candidate pool, compliance, billing</span>
              </li>
            </ul>
          </div>

          <div className="mt-6 min-h-[190px]" aria-hidden="true">
            <p className="eyebrow">
              Step {active + 1} of {STEPS.length} · {step.part}
            </p>
            <h3 key={step.key} className="pop mt-3 text-2xl font-semibold leading-tight tracking-[-0.02em] text-white">
              {step.title}
            </h3>
            <p key={`${step.key}-t`} className="pop mt-3 max-w-md text-[1rem]">
              {step.text}
            </p>
          </div>

          <div className="mt-2 flex items-center gap-3" role="group" aria-label="Jump to a step">
            {STEPS.map((s, i) => (
              <button
                key={s.key}
                type="button"
                onClick={() => goTo(i)}
                aria-label={`Go to step ${i + 1}: ${s.title}`}
                aria-current={i === active ? "step" : undefined}
                className="group flex h-6 min-w-6 items-center justify-center"
              >
                <span
                  className={`block h-2 rounded-full transition-all duration-500 ${
                    i === active ? "w-9 bg-blue" : "w-2 bg-white/30 group-hover:bg-white/60"
                  }`}
                />
              </button>
            ))}
          </div>
        </div>

        {/* Right: screenshots swap as the steps change */}
        <div className="relative aspect-[100/72] w-full" aria-hidden="true">
          {STEPS.map((s, i) => (
            <div
              key={s.key}
              className="absolute inset-0 transition-[opacity,transform] duration-700 ease-[var(--ease)]"
              style={{
                opacity: i === active ? 1 : 0,
                transform: i === active ? "none" : "translateY(14px) scale(0.985)",
                pointerEvents: "none",
              }}
            >
              <BrowserFrame shot={s.shot} sizes="(min-width: 1280px) 700px, 58vw" />
            </div>
          ))}
        </div>
      </div>

      {/* Screen readers get all five steps, in order. */}
      <ol className="sr-only">
        {STEPS.map((s) => (
          <li key={s.key}>
            <strong>{s.title}.</strong> {s.text}
          </li>
        ))}
      </ol>
    </div>
  );
}
