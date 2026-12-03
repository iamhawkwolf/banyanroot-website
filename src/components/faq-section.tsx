import { Faq } from "./faq";

export function FaqSection() {
  return (
    <section id="faq" className="section bg-card" aria-labelledby="faq-title">
      <div className="wrap max-w-[920px]">
        <p className="eyebrow" data-reveal>
          Questions
        </p>
        <h2 id="faq-title" className="h-section mt-4" data-reveal style={{ ["--i" as string]: 1 }}>
          Straight answers.
        </h2>
        <div className="mt-10" data-reveal style={{ ["--i" as string]: 2 }}>
          <Faq />
        </div>
      </div>
    </section>
  );
}
