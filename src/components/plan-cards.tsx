import Link from "next/link";
import { Check } from "lucide-react";
import { PLANS, PROPOSED_TERMS } from "@/config/content";
import { SHOW_PRICES, SHOW_PROPOSED_TERMS } from "@/config/site";

export function PlanCards() {
  return (
    <>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {PLANS.map((p, i) => (
          <article
            key={p.name}
            data-reveal
            style={{ ["--i" as string]: i }}
            className={`glass flex flex-col p-7 ${p.highlight ? "ring-2 ring-blue-ink/40" : ""}`}
          >
            <h3 className="h-card">{p.name}</h3>
            <p className="mt-1 text-[0.9375rem] text-ink-2">{p.forWhom}</p>
            <div className="mt-6 min-h-[3.5rem]">
              {SHOW_PRICES && p.monthly ? (
                <p className="text-4xl font-semibold tracking-[-0.03em]">
                  {p.monthly}
                  <span className="text-base font-normal text-faint"> a month</span>
                </p>
              ) : (
                <p className="text-2xl font-semibold tracking-[-0.02em]">Talk to us</p>
              )}
              {SHOW_PRICES && p.monthly && <p className="text-sm text-faint">Excluding 18% GST</p>}
              {SHOW_PRICES && !p.monthly && <p className="text-sm text-faint">Quoted for your size</p>}
            </div>
            <ul className="mt-6 space-y-3 text-[0.9375rem]">
              {[p.clients, p.team].map((t) => (
                <li key={t} className="flex gap-3">
                  <Check size={18} className="mt-0.5 flex-none text-blue-ink" aria-hidden="true" />
                  {t}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
      {SHOW_PRICES && SHOW_PROPOSED_TERMS && (
        <ul className="mt-8 space-y-2 text-[0.9375rem] text-ink-2" data-reveal>
          {PROPOSED_TERMS.map((t) => (
            <li key={t} className="flex gap-3">
              <Check size={18} className="mt-0.5 flex-none text-blue-ink" aria-hidden="true" />
              {t}
            </li>
          ))}
        </ul>
      )}
      <p className="mt-8 text-[0.9375rem] text-ink-2">
        Not sure which plan fits?{" "}
        <Link href="/contact" className="font-semibold text-blue-ink underline underline-offset-4">
          Tell us how many clients and people you have
        </Link>{" "}
        and we will say.
      </p>
    </>
  );
}
