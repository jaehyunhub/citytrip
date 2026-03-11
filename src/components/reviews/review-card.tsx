"use client";

import { useState } from "react";
import { Star, ThumbsUp, MapPin } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { Review } from "@/lib/reviews-context";
import { ReviewDetailModal } from "./review-detail-modal";

interface ReviewCardProps {
  review: Review;
  onHelpful: (reviewId: number) => void;
  isHelpful: boolean;
}

export function ReviewCard({ review, onHelpful, isHelpful }: ReviewCardProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <div
        className="group cursor-pointer rounded-xl border border-gray-100 bg-white p-5 transition-all hover:border-gray-200 hover:shadow-sm"
        onClick={() => setIsModalOpen(true)}
      >
        {/* Header */}
        <div className="mb-3 flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-full bg-gray-100 text-sm font-semibold text-gray-700">
              {review.avatar}
            </div>
            <div>
              <p className="text-sm font-medium text-gray-900">
                {review.author}
              </p>
              <div className="flex items-center gap-1 text-xs text-gray-500">
                <MapPin className="size-3" />
                <span>
                  {review.flag} {review.city}, {review.country}
                </span>
              </div>
            </div>
          </div>
          <span className="text-xs text-gray-400">{review.date}</span>
        </div>

        {/* Rating */}
        <div className="mb-2 flex items-center gap-1">
          {[1, 2, 3, 4, 5].map((star) => (
            <Star
              key={star}
              className={cn(
                "size-3.5",
                star <= review.rating
                  ? "fill-gray-900 text-gray-900"
                  : "fill-gray-200 text-gray-200"
              )}
            />
          ))}
          <span className="ml-1 text-xs font-medium text-gray-600">
            {review.rating}.0
          </span>
        </div>

        {/* Title & Content */}
        <h3 className="mb-1.5 text-sm font-semibold text-gray-900">
          {review.title}
        </h3>
        <p className="mb-3 line-clamp-3 text-sm leading-relaxed text-gray-600">
          {review.content}
        </p>

        {/* Tags */}
        {review.tags.length > 0 && (
          <div className="mb-3 flex flex-wrap gap-1.5">
            {review.tags.map((tag) => (
              <Badge
                key={tag}
                variant="secondary"
                className="text-[11px] font-normal"
              >
                {tag}
              </Badge>
            ))}
          </div>
        )}

        {/* Footer */}
        <div
          className="flex items-center"
          onClick={(e) => e.stopPropagation()}
        >
          <Button
            variant="ghost"
            size="sm"
            className={cn(
              "gap-1.5 text-xs",
              isHelpful
                ? "text-gray-900"
                : "text-gray-400 hover:text-gray-700"
            )}
            onClick={() => onHelpful(review.id)}
          >
            <ThumbsUp
              className={cn("size-3.5", isHelpful && "fill-gray-900")}
            />
            도움이 됐어요
            <span className="font-medium">{review.helpful}</span>
          </Button>
        </div>
      </div>

      <ReviewDetailModal
        review={review}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onHelpful={onHelpful}
        isHelpful={isHelpful}
      />
    </>
  );
}
