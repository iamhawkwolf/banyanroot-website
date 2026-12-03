import type { Metadata } from "next";
import { EnquiryForm } from "@/components/enquiry-form";
import { FinalCta } from "@/components/final-cta";

export const metadata: Metadata = {
  title: "Book a walkthrough",
  description:
    "Tell us about your consultancy and book a walkthrough of Banyanroot: clients, requisitions, candidates and compliance dates in one login.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return <FinalCta variant="contact" form={<EnquiryForm source="contact" />} />;
}
