"use client";

import { useId, useState } from "react";
import { AnimatePresence, LazyMotion, domAnimation, m } from "motion/react";
import { Plus } from "lucide-react";
import { FAQ } from "@/config/content";

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  const base = useId();

  return (
    <LazyMotion features={domAnimation}>
      <ul className="divide-y divide-[var(--line)] rounded-[24px] border border-[var(--line)] bg-raised">
        {FAQ.map((item, i) => {
          const isOpen = open === i;
          const panelId = `${base}-p${i}`;
          const btnId = `${base}-b${i}`;
          return (
            <li key={item.q}>
              <h3>
                <button
                  id={btnId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex min-h-16 w-full items-center justify-between gap-6 px-6 py-4 text-left text-lg font-semibold tracking-[-0.015em] md:px-8"
                >
                  {item.q}
                  <span
                    className={`inline-flex h-9 w-9 flex-none items-center justify-center rounded-full bg-pill transition-transform duration-500 ease-[var(--ease)] ${
                      isOpen ? "rotate-45" : ""
                    }`}
                    aria-hidden="true"
                  >
                    <Plus size={18} />
                  </span>
                </button>
              </h3>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <m.div
                    id={panelId}
                    role="region"
                    aria-labelledby={btnId}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <p className="max-w-3xl px-6 pb-6 text-ink-2 md:px-8">{item.a}</p>
                  </m.div>
                )}
              </AnimatePresence>
            </li>
          );
        })}
      </ul>
    </LazyMotion>
  );
}
