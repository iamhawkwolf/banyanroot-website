export function PageHero({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <section className="night on-dark relative overflow-hidden pb-20 pt-[140px]" aria-labelledby="page-title">
      <div aria-hidden="true" className="glow pointer-events-none absolute -right-32 -top-32 h-[560px] w-[560px] rounded-full opacity-60" />
      <div className="wrap relative">
        <p className="eyebrow hero-in">{eyebrow}</p>
        <h1 id="page-title" className="h-section hero-in mt-4 max-w-3xl" style={{ ["--d" as string]: 100 }}>
          {title}
        </h1>
        {children && (
          <div className="lede hero-in mt-5" style={{ ["--d" as string]: 200 }}>
            {children}
          </div>
        )}
      </div>
    </section>
  );
}
