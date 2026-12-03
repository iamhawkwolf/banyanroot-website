"use client";

import { useEffect, useRef, useState, type ComponentType } from "react";

/**
 * On the home page the form is far below the fold, and it brings the validation library with it.
 * Load it when the visitor is within about a screen of it, or when they follow a link to it.
 * The placeholder holds the form's height (measured at each breakpoint) so the page does not change length when it loads.
 */
export function LazyEnquiryForm({ source }: { source: string }) {
  const [load, setLoad] = useState(false);
  const [Form, setForm] = useState<ComponentType<{ source?: string }> | null>(null);
  const holder = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (load) return;
    const go = () => setLoad(true);
    if (window.location.hash === "#enquire") go();
    window.addEventListener("hashchange", go, { once: true });
    const el = holder.current;
    const io = new IntersectionObserver(
      (entries) => entries.some((e) => e.isIntersecting) && go(),
      { rootMargin: "1400px 0px" },
    );
    if (el) io.observe(el);
    return () => {
      io.disconnect();
      window.removeEventListener("hashchange", go);
    };
  }, [load]);

  useEffect(() => {
    if (!load) return;
    // A plain import(): the form and the validation library download only now, not with the page.
    import("./enquiry-form").then((m) => setForm(() => m.EnquiryForm));
  }, [load]);

  return (
    <div ref={holder} className={Form ? undefined : "min-h-[1720px] md:min-h-[1265px] lg:min-h-[1330px] xl:min-h-[1275px]"} aria-busy={!Form}>
      {Form ? <Form source={source} /> : null}
      <noscript>
        <p className="lede">The enquiry form needs JavaScript. Please email or message us using the details beside it.</p>
      </noscript>
    </div>
  );
}
