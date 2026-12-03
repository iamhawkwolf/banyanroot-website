"use client";

import { useEffect, useRef } from "react";
import { PRODUCT_FACTS } from "@/config/content";
import { prefersReducedMotion } from "@/lib/lenis-store";

/**
 * Counts up to facts about the product (not customer statistics: there are none to show).
 * The final numbers are in the HTML, so nothing changes without JavaScript or under reduced motion.
 */
export function FactCounters() {
  const ref = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    let cancelled = false;
    let revert: (() => void) | undefined;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        io.disconnect();
        (async () => {
          const { gsap } = await import("gsap");
          if (cancelled) return;
          const ctx = gsap.context(() => {
            el.querySelectorAll<HTMLElement>("[data-count]").forEach((node, i) => {
              const target = Number(node.dataset.count);
              const state = { v: 0 };
              node.textContent = "0";
              gsap.to(state, {
                v: target,
                duration: 1.4,
                delay: i * 0.12,
                ease: "power2.out",
                onUpdate: () => {
                  node.textContent = String(Math.round(state.v));
                },
              });
            });
          }, el);
          revert = () => ctx.revert();
        })();
      },
      { threshold: 0.5 },
    );
    io.observe(el);
    return () => {
      cancelled = true;
      io.disconnect();
      revert?.();
    };
  }, []);

  return (
    <ul ref={ref} className="mt-14 grid gap-4 sm:grid-cols-3">
      {PRODUCT_FACTS.map((f) => (
        <li key={f.label} className="glass-dark p-6">
          <p className="text-5xl font-semibold tracking-[-0.03em] text-white" data-count={f.value}>
            {f.value}
          </p>
          <p className="mt-2 font-semibold text-white">{f.label}</p>
          <p className="text-[0.9375rem]">{f.detail}</p>
        </li>
      ))}
    </ul>
  );
}
