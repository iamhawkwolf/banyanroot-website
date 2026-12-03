import Link from "next/link";
import { PageHero } from "@/components/page-hero";

export default function NotFound() {
  return (
    <PageHero eyebrow="Page not found" title={<>That page is not <span className="accent">here</span>.</>}>
      <p>The link may be old. The home page has everything.</p>
      <p className="mt-8">
        <Link href="/" className="btn btn-primary">
          Back to the home page
        </Link>
      </p>
    </PageHero>
  );
}
