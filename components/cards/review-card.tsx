import { Star } from "lucide-react";
import type { Review } from "@/lib/types";

interface ReviewCardProps {
  review: Review;
}

export function ReviewCard({ review }: ReviewCardProps) {
  return (
    <div className="border rounded-xl p-6 bg-muted/40 flex flex-col gap-3">
      <div className="flex gap-1" aria-label={`${review.rating} out of 5 stars`}>
        {Array.from({ length: review.rating }).map((_, i) => (
          <Star key={i} size={16} className="fill-accent text-accent" aria-hidden="true" />
        ))}
      </div>
      <p className="text-sm text-muted-foreground italic leading-relaxed flex-1">
        &ldquo;{review.text}&rdquo;
      </p>
      <div className="flex items-center justify-between">
        <p className="font-medium text-sm">{review.author}</p>
        <time className="text-xs text-muted-foreground" dateTime={review.date}>
          {new Date(review.date).toLocaleDateString("en-GB", {
            year: "numeric",
            month: "long",
          })}
        </time>
      </div>
    </div>
  );
}
