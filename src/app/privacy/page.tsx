import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { CONSENT_TEXT, CONTACT_EMAIL } from "@/config/site";

export const metadata: Metadata = {
  title: "Privacy",
  description:
    "What Banyanroot collects when you send an enquiry, why, who can see it, how long we keep it and how to ask for it to be deleted.",
  alternates: { canonical: "/privacy" },
};

const UPDATED = "3 December 2026";

export default function PrivacyPage() {
  const reach = CONTACT_EMAIL ? (
    <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
  ) : (
    <>
      the <Link href="/contact">enquiry form</Link> (write &ldquo;delete my details&rdquo; in the message box)
    </>
  );

  return (
    <>
      <PageHero eyebrow="Privacy" title={<>Your details, <span className="accent">plainly</span>.</>}>
        <p>This page explains what happens to the details you give us on this website. Last updated {UPDATED}.</p>
      </PageHero>

      <section className="section bg-frame">
        <div className="wrap max-w-[760px]">
          <div className="prose-site">
            <h2>Who we are</h2>
            <p>
              Banyanroot makes HR consultancy software for India. This website is run by Banyanroot. To reach us about
              your details, use {reach}.
            </p>

            <h2>What we collect</h2>
            <p>Only when you send the enquiry form:</p>
            <ul>
              <li>
                <strong>What you type:</strong> your name, work email, phone or WhatsApp number, consultancy name, city,
                how many clients and team members you have, what you would like to see, and your message.
              </li>
              <li>
                <strong>Your consent:</strong> that you ticked the box, the exact words next to it (&ldquo;{CONSENT_TEXT}&rdquo;)
                and the version of those words.
              </li>
              <li>
                <strong>Where it came from:</strong> the page you used and, if your link had them, campaign tags (the
                utm_source, utm_medium and utm_campaign parts of a link), and the time you sent it.
              </li>
            </ul>
            <p>
              We do not use cookies. Our site statistics (below) do not use cookies either, so there is no cookie banner.
            </p>

            <h2>Why we collect it</h2>
            <p>
              To reply to your enquiry, to arrange a walkthrough, and to suggest a plan that fits your consultancy. We do
              not sell your details and we do not use them for anything unrelated to your enquiry.
            </p>

            <h2>Who can see it</h2>
            <ul>
              <li>The Banyanroot team who answer enquiries.</li>
              <li>
                <strong>Google</strong> as our processor. Your enquiry is stored in a Google Form and Google Sheet owned by
                us, and Google emails us a notification.
              </li>
              <li>
                <strong>Vercel</strong>, who host this website and provide privacy-friendly page-view statistics. If our
                form cannot reach Google, your details (not your free-text message) may be written to Vercel&rsquo;s server
                log so that your enquiry is not lost.
              </li>
            </ul>

            <h2>How long we keep it</h2>
            <p>
              We keep an enquiry for up to 12 months after we last spoke with you, unless you ask us to delete it sooner.
              If you become a customer, your details are then covered by the agreement we make with you.
            </p>

            <h2>Your choices</h2>
            <p>
              You can ask us to show you what we hold, correct it, delete it, or stop contacting you, at any time. You
              can also withdraw your consent. Write to us at {reach} and we will act on it.
            </p>

            <h2>The live demo</h2>
            <p>
              The demo at the link on this site holds sample data only. Please do not type real personal details into it.
            </p>

            <h2>Children</h2>
            <p>This website is for people who run or work in HR consultancies. It is not meant for children.</p>

            <h2>Changes</h2>
            <p>If we change this page in a way that matters, we will update the date at the top.</p>
          </div>
        </div>
      </section>
    </>
  );
}
