"use client";

import { useEffect, useRef } from "react";
import { Glyph } from "./logo";
import { prefersReducedMotion } from "@/lib/lenis-store";

/**
 * The banyan growing: roots draw on, then the leaves open one after another.
 * Used large in the hero (on load) and small at the final call to action (when seen).
 * GSAP is loaded on demand. Reduced motion shows the finished tree at once.
 */
export function AnimatedGlyph({
  trigger = "mount",
  className = "",
  delay = 0.15,
}: {
  trigger?: "mount" | "view";
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (prefersReducedMotion()) {
      el.setAttribute("data-ready", "");
      return;
    }

    let cancelled = false;
    let revert: (() => void) | undefined;
    let io: IntersectionObserver | undefined;
    // If GSAP cannot load, never leave the tree hidden.
    const safety = window.setTimeout(() => el.setAttribute("data-ready", ""), 7000);

    const play = async () => {
      const { gsap } = await import("gsap");
      if (cancelled) return;
      const ctx = gsap.context(() => {
        const roots = el.querySelectorAll<SVGPathElement>(".root");
        const leaves = Array.from(el.querySelectorAll<SVGPathElement>(".leaf")).sort(
          (a, b) => Number(a.dataset.order) - Number(b.dataset.order),
        );
        const core = el.querySelector(".core");
        const tl = gsap.timeline({
          delay,
          onComplete: () => el.setAttribute("data-ready", ""),
        });
        tl.fromTo(core, { opacity: 0 }, { opacity: 1, duration: 0.6, ease: "power2.out" }, 0)
          .fromTo(
            roots,
            { strokeDasharray: "1 2", strokeDashoffset: 1 },
            { strokeDashoffset: 0, duration: 1.3, stagger: 0.16, ease: "power2.inOut" },
            0,
          )
          .fromTo(
            leaves,
            { "--s": 0, opacity: 0 },
            {
              "--s": 1,
              opacity: (_i: number, t: Element) => Number((t as SVGElement).dataset.o),
              duration: 1,
              stagger: 0.13,
              ease: "power3.out",
            },
            0.9,
          );
      }, el);
      revert = () => ctx.revert();
    };

    if (trigger === "view") {
      io = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) {
            io?.disconnect();
            void play();
          }
        },
        { threshold: 0.35 },
      );
      io.observe(el);
    } else {
      void play();
    }

    return () => {
      cancelled = true;
      window.clearTimeout(safety);
      io?.disconnect();
      revert?.();
    };
  }, [trigger, delay]);

  return (
    <div ref={ref} className={`glyph-anim ${className}`}>
      <Glyph className="h-full w-full text-white" />
    </div>
  );
}
