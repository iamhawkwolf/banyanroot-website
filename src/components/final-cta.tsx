import { Check, Mail, MessageCircle } from "lucide-react";
import { AnimatedGlyph } from "./animated-glyph";
import type { ReactNode } from "react";
import { CONTACT_EMAIL, FORM_ANCHOR, WHATSAPP_NUMBER } from "@/config/site";

/** The enquiry form section: night theme, the small banyan grows once more. Used on "/" and "/contact". */
/** `form` is passed in so the home page does not bundle the form code (see LazyEnquiryForm). */
export function FinalCta({ variant = "home", form }: { variant?: "home" | "contact"; form: ReactNode }) {
  const isContact = variant === "contact";
  const Heading = isContact ? "h1" : "h2";
  return (
    <section
      id={FORM_ANCHOR}
      className={`night on-dark relative overflow-hidden ${isContact ? "min-h-[80svh] pb-24 pt-[130px]" : "section"}`}
      aria-labelledby="cta-title"
    >
      <div
        aria-hidden="true"
        className="glow pointer-events-none absolute -left-40 top-0 h-[620px] w-[620px] rounded-full opacity-70"
      />
      <div className="wrap relative grid items-start gap-12 lg:grid-cols-[5fr_7fr] lg:gap-16">
        <div className="lg:sticky lg:top-28">
          <div className="h-28 w-28">
            <AnimatedGlyph trigger="view" />
          </div>
          <Heading id="cta-title" className="h-section mt-6" data-reveal>
            {isContact ? (
              <>
                Book a <span className="accent">walkthrough</span>.
              </>
            ) : (
              <>
                Ready to see your consultancy in <span className="accent">one login</span>?
              </>
            )}
          </Heading>
          <p className="lede mt-5" data-reveal style={{ ["--i" as string]: 1 }}>
            Tell us a little about your consultancy. We will show you the product with your own clients and team size in
            mind.
          </p>
          <ul className="mt-7 space-y-3 text-[1rem]" data-reveal style={{ ["--i" as string]: 2 }}>
            {[
              "A walkthrough built around what you want to see",
              "Advice on the right plan for your clients and team",
              "No obligation",
            ].map((t) => (
              <li key={t} className="flex gap-3">
                <Check size={20} className="mt-0.5 flex-none text-blue-light" aria-hidden="true" />
                {t}
              </li>
            ))}
          </ul>
          {(CONTACT_EMAIL || WHATSAPP_NUMBER) && (
            <div className="mt-8 space-y-2 text-[0.9375rem]" data-reveal style={{ ["--i" as string]: 3 }}>
              <p>Prefer to write directly?</p>
              {CONTACT_EMAIL && (
                <p>
                  <a className="inline-flex items-center gap-2 text-white underline underline-offset-4" href={`mailto:${CONTACT_EMAIL}`}>
                    <Mail size={16} aria-hidden="true" />
                    {CONTACT_EMAIL}
                  </a>
                </p>
              )}
              {WHATSAPP_NUMBER && (
                <p>
                  <a
                    className="inline-flex items-center gap-2 text-white underline underline-offset-4"
                    href={`https://wa.me/${WHATSAPP_NUMBER}`}
                    target="_blank"
                    rel="noopener"
                  >
                    <MessageCircle size={16} aria-hidden="true" />
                    WhatsApp us
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </p>
              )}
            </div>
          )}
        </div>
        <div data-reveal style={{ ["--i" as string]: 2 }}>
          {form}
        </div>
      </div>
    </section>
  );
}
