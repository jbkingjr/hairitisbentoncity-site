import type { Metadata } from "next";
import { ContactPageDetails } from "@/components/contact-info";
import { PageIntro } from "@/components/page-intro";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Hair It Is Salon at (509) 588-6416. 610 9th St, Benton City, WA 99320.",
};

export default function ContactPage() {
  return (
    <section className="px-4 py-16 sm:px-6 sm:py-20">
      <PageIntro eyebrow="Contact" title="Visit or call">
        <p>
          Use the phone number, email, or map link below. Final contact
          preferences are awaiting salon confirmation. A contact form is not
          included in this review draft.
        </p>
      </PageIntro>
      <ContactPageDetails />
    </section>
  );
}
