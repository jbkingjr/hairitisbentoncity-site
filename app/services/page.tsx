import type { Metadata } from "next";
import { PageIntro } from "@/components/page-intro";
import { ServiceGuide } from "@/components/service-guide";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Preliminary service categories at Hair It Is Salon in Benton City. A stylist-by-service pricing guide will be added after the salon supplies it.",
};

export default function ServicesPage() {
  return (
    <section className="px-4 py-16 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <PageIntro eyebrow="Services" title="What we offer">
          <p>
            Preliminary service categories for salon review. Prices and a
            complete menu will be added after the team confirms them.
          </p>
        </PageIntro>
        <ServiceGuide />
      </div>
    </section>
  );
}
