import type { Metadata } from "next";
import { PageIntro } from "@/components/page-intro";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Hair It Is Salon in Benton City, Washington. Salon story and team details will be added after the salon supplies them.",
};

export default function AboutPage() {
  return (
    <section className="px-4 py-16 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-2xl">
        <PageIntro eyebrow="About" title="A Benton City salon">
          <p>
            Hair It Is Salon is a local salon in Benton City, Washington. We
            welcome guests for professional hair care in a warm, unhurried
            setting.
          </p>
        </PageIntro>

        <div className="mt-10 space-y-4 text-base leading-7 text-muted-foreground">
          <p>
            <span className="font-medium text-foreground">For salon review.</span>{" "}
            This page is a starting layout for the salon’s story. Please replace
            the wording with the details the team wants guests to read. Do not
            treat anything here as final.
          </p>
          <p>
            A later revision can add the salon’s history, the people behind the
            chair, and any other notes the owners want to share. Those details
            have not been invented for this draft—no founding date, ownership
            story, staff biographies, certifications, or awards are included
            until the salon supplies them.
          </p>
        </div>
      </div>
    </section>
  );
}
