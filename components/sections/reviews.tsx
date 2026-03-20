import { ReviewCard } from "@/components/cards/review-card";
import type { Review } from "@/lib/types";

interface ReviewsProps {
  reviews: Review[];
}

export function ReviewsSection({ reviews }: ReviewsProps) {
  return (
    <section className="py-16 md:py-20 bg-muted/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <span className="text-sm font-semibold text-accent uppercase tracking-wider">Customer Reviews</span>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-primary mt-1 mb-3">
            What Our Customers Say
          </h2>
          <p className="text-muted-foreground max-w-md mx-auto">
            Trusted by homeowners across Edmonton and North London.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {reviews.map((review) => (
            <ReviewCard key={review.author} review={review} />
          ))}
        </div>
      </div>
    </section>
  );
}
