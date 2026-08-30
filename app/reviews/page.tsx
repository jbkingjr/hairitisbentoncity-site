import type { Metadata } from "next";
import { PageIntro } from "@/components/page-intro";
import { ReviewList } from "@/components/review-list";

export const metadata: Metadata = {
  title: "Reviews",
  description:
    "Client reviews for Hair It Is Salon will be added here after the salon supplies real guest feedback.",
};

export default function ReviewsPage() {
  return (
    <section className="px-4 py-16 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-2xl">
        <PageIntro eyebrow="Reviews" title="From our clients">
          <p>
            Guest comments will appear on this page once the salon provides
            reviews it is comfortable publishing.
          </p>
        </PageIntro>
        <ReviewList />
      </div>
    </section>
  );
}
