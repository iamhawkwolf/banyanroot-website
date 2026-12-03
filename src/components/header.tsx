"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Logo } from "./logo";
import { Magnetic } from "./magnetic";
import { APP_URL, FORM_ANCHOR, NAV_LINKS } from "@/config/site";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    // Close the mobile menu on navigation or Escape.
    const timer = window.setTimeout(() => setOpen(false), 0);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("keydown", onKey);
    };
  }, [pathname]);

  const bookHref = pathname === "/" || pathname === "/contact" ? `#${FORM_ANCHOR}` : "/contact";
  const solid = scrolled || open;

  return (
    <header
      className={`on-dark text-white fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,backdrop-filter] duration-300 ${
        solid
          ? "border-white/10 bg-[rgba(7,17,27,0.9)] backdrop-blur-xl backdrop-saturate-150"
          : "border-transparent bg-transparent"
      }`}
    >
      <div className="wrap flex h-[72px] items-center justify-between gap-4">
        <Logo tone="dark" size={36} />

        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="rounded-full px-4 py-2 text-[0.9375rem] font-medium text-white/75 transition-colors hover:bg-white/8 hover:text-white"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={APP_URL}
            target="_blank"
            rel="noopener"
            className="btn btn-ghost-dark min-h-11 px-5 text-[0.9375rem]"
          >
            Try the live demo
            <ArrowUpRight size={16} aria-hidden="true" />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
          <Magnetic>
            <Link href={bookHref} className="btn btn-primary min-h-11 px-5 text-[0.9375rem]">
              Book a walkthrough
            </Link>
          </Magnetic>
        </div>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
        </button>
      </div>

      {open && (
        <div id="mobile-menu" data-lenis-prevent className="wrap max-h-[calc(100svh-72px)] overflow-y-auto pb-8 lg:hidden">
          <nav aria-label="Mobile" className="flex flex-col py-2">
            {NAV_LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="border-b border-white/10 py-4 text-lg font-medium text-white"
              >
                {l.label}
              </Link>
            ))}
          </nav>
          <div className="mt-6 flex flex-col gap-3">
            <Link href={bookHref} onClick={() => setOpen(false)} className="btn btn-primary">
              Book a walkthrough
            </Link>
            <a href={APP_URL} target="_blank" rel="noopener" className="btn btn-ghost-dark">
              Try the live demo
              <ArrowUpRight size={16} aria-hidden="true" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
