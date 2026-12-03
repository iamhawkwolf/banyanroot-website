import Link from "next/link";
import { Logo } from "./logo";
import { APP_URL, CONTACT_EMAIL, NAV_LINKS, WHATSAPP_NUMBER } from "@/config/site";

export function Footer() {
  return (
    <footer className="night-flat on-dark border-t border-white/10">
      <div className="wrap grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo tone="dark" size={40} />
          <p className="mt-5 max-w-sm text-[0.9375rem]">
            HR consultancy software for India. Every client, requisition, candidate and compliance date in one login.
          </p>
          <div className="mt-6 text-[0.9375rem]">
            {CONTACT_EMAIL ? (
              <a className="text-white underline underline-offset-4 hover:text-blue-light" href={`mailto:${CONTACT_EMAIL}`}>
                {CONTACT_EMAIL}
              </a>
            ) : (
              <span className="text-white/72">Contact email coming soon</span>
            )}
            {WHATSAPP_NUMBER && (
              <p className="mt-1">
                <a
                  className="text-white underline underline-offset-4 hover:text-blue-light"
                  href={`https://wa.me/${WHATSAPP_NUMBER}`}
                  target="_blank"
                  rel="noopener"
                >
                  WhatsApp us
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </p>
            )}
          </div>
        </div>

        <nav aria-label="Footer">
          <h2 className="eyebrow">Explore</h2>
          <ul className="mt-5 space-y-3 text-[0.9375rem]">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <Link className="text-white/80 hover:text-white" href={l.href}>
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <Link className="text-white/80 hover:text-white" href="/contact">
                Contact
              </Link>
            </li>
          </ul>
        </nav>

        <nav aria-label="Legal and demo">
          <h2 className="eyebrow">Good to know</h2>
          <ul className="mt-5 space-y-3 text-[0.9375rem]">
            <li>
              <a className="text-white/80 hover:text-white" href={APP_URL} target="_blank" rel="noopener">
                Live demo (no sign-up)
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
            <li>
              <Link className="text-white/80 hover:text-white" href="/privacy">
                Privacy
              </Link>
            </li>
            <li>
              <Link className="text-white/80 hover:text-white" href="/terms">
                Terms
              </Link>
            </li>
          </ul>
        </nav>
      </div>
      <div className="border-t border-white/10">
        <div className="wrap flex flex-col gap-2 py-6 text-sm text-white/60 md:flex-row md:justify-between">
          <p className="!text-white/60">© {new Date().getFullYear()} Banyanroot</p>
          <p className="!text-white/60">The demo uses sample data only.</p>
        </div>
      </div>
    </footer>
  );
}
