import { AUDIENCES } from "@/config/content";

export function WhoFor() {
  return (
    <section className="section bg-frame" aria-labelledby="who-title">
      <div className="wrap">
        <p className="eyebrow" data-reveal>
          Who it is for
        </p>
        <h2 id="who-title" className="h-section mt-4 max-w-3xl" data-reveal style={{ ["--i" as string]: 1 }}>
          From one recruiter to a <span className="accent accent-ink">growing team</span>.
        </h2>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {AUDIENCES.map((a, i) => (
            <article
              key={a.name}
              data-reveal
              style={{ ["--i" as string]: i + 2 }}
              className={`glass relative flex flex-col p-7 ${a.note ? "ring-2 ring-blue-ink/40" : ""}`}
            >
              {a.note && (
                <span className="absolute right-5 top-5 rounded-full bg-blue-ink px-3 py-1 text-xs font-semibold text-white">
                  {a.note}
                </span>
              )}
              <h3 className="h-card pr-24">{a.name}</h3>
              <p className="mt-3 text-[1rem] text-ink-2">{a.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
