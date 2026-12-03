import { Check, Lock } from "lucide-react";
import { INDIA_POINTS, PRIVACY_POINTS } from "@/config/content";

export function BuiltForIndia() {
  return (
    <section className="section bg-card" aria-labelledby="india-title">
      <div className="wrap">
        <p className="eyebrow" data-reveal>
          Built for India
        </p>
        <h2 id="india-title" className="h-section mt-4 max-w-3xl" data-reveal style={{ ["--i" as string]: 1 }}>
          Your words, your numbers, <span className="accent accent-ink">your rules</span>.
        </h2>
        <p className="lede mt-5" data-reveal style={{ ["--i" as string]: 2 }}>
          Banyanroot uses the terms your consultancy already uses, from CTC and notice period to PF and ESI.
        </p>

        <div className="mt-14 grid gap-6 lg:grid-cols-[1.2fr_1fr]">
          <ul className="glass divide-y divide-[var(--line)] p-2" data-reveal style={{ ["--i" as string]: 3 }}>
            {INDIA_POINTS.map((p) => (
              <li key={p.title} className="flex gap-4 p-5">
                <span className="mt-1 inline-flex h-6 w-6 flex-none items-center justify-center rounded-full bg-blue-ink/10 text-blue-ink">
                  <Check size={14} strokeWidth={3} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-semibold tracking-[-0.01em]">{p.title}</h3>
                  <p className="text-[0.9375rem] text-ink-2">{p.text}</p>
                </div>
              </li>
            ))}
          </ul>

          <div className="night overflow-hidden rounded-[24px] p-7 lg:p-9" data-reveal style={{ ["--i" as string]: 4 }}>
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/8 text-blue-light">
              <Lock size={20} aria-hidden="true" />
            </span>
            <h3 className="mt-6 text-2xl font-semibold tracking-[-0.02em] text-white">Private by design</h3>
            <ul className="mt-6 space-y-5">
              {PRIVACY_POINTS.map((p) => (
                <li key={p.title}>
                  <h4 className="font-semibold text-white">{p.title}</h4>
                  <p className="text-[0.9375rem]">{p.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
