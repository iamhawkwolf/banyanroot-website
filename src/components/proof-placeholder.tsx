import { SHOW_PLACEHOLDERS } from "@/config/site";

/**
 * Where real customer proof will go. Never invent testimonials, logos or numbers.
 * Visible only while NEXT_PUBLIC_SHOW_PLACEHOLDERS is true (default: development only).
 */
export function ProofPlaceholder({ what = "Customer quote or client logos" }: { what?: string }) {
  if (!SHOW_PLACEHOLDERS) return null;
  return (
    <section className="bg-frame pb-16" aria-label="Placeholder for customer proof">
      <div className="wrap">
        <div className="rounded-[24px] border-2 border-dashed border-blue-ink/40 bg-blue-ink/5 p-8 text-center">
          <p className="eyebrow">Placeholder for the owner</p>
          <p className="mt-3 text-lg font-semibold">{what} go here.</p>
          <p className="mx-auto mt-2 max-w-xl text-[0.9375rem] text-ink-2">
            Real proof only. Not shown on the production site. Until a customer agrees to be named, a walkthrough is the proof.
          </p>
        </div>
      </div>
    </section>
  );
}
