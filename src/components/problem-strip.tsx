import { PAINS } from "@/config/content";

export function ProblemStrip() {
  return (
    <section className="section bg-frame" aria-labelledby="problem-title">
      <div className="wrap">
        <p className="eyebrow" data-reveal>
          Sound familiar?
        </p>
        <h2 id="problem-title" className="h-section mt-4 max-w-3xl" data-reveal style={{ ["--i" as string]: 1 }}>
          The usual consultancy day, <span className="accent accent-ink">before one login</span>.
        </h2>
        <ul className="mt-12 grid gap-5 md:grid-cols-3">
          {PAINS.map((p, i) => (
            <li
              key={p.title}
              data-reveal
              style={{ ["--i" as string]: i + 2 }}
              className="glass relative p-7"
            >
              <span aria-hidden="true" className="font-serif text-5xl italic leading-none text-blue-ink/30">
                {i + 1}
              </span>
              <h3 className="h-card mt-5">{p.title}</h3>
              <p className="mt-2 text-[1rem] text-ink-2">{p.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
