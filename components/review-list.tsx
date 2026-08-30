import { reviews, type Review } from "@/lib/site";

function ReviewCard({ review }: { review: Review }) {
  return (
    <blockquote className="rounded-sm border border-border bg-surface px-6 py-7">
      <p className="text-base leading-7 text-foreground">“{review.quote}”</p>
      <footer className="mt-4 text-sm text-muted-foreground">
        {review.attribution}
      </footer>
    </blockquote>
  );
}

export function ReviewList() {
  if (reviews.length === 0) {
    return (
      <div className="mt-8 rounded-sm border border-dashed border-border bg-surface px-6 py-12 text-center">
        <p className="text-base leading-7 text-muted-foreground">
          Client reviews will be added here.
        </p>
        <p className="mt-3 text-sm text-muted-foreground">
          This space is reserved for real guest feedback. Names, ratings, and
          quotes have not been invented for this review draft.
        </p>
      </div>
    );
  }

  return (
    <ul className="mt-8 grid gap-4">
      {reviews.map((review) => (
        <li key={review.id}>
          <ReviewCard review={review} />
        </li>
      ))}
    </ul>
  );
}
