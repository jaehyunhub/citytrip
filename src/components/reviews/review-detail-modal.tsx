"use client";

import { useEffect } from "react";
import { Star, ThumbsUp, X, MapPin } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { Review } from "@/lib/reviews-context";

interface ReviewDetailModalProps {
  review: Review;
  isOpen: boolean;
  onClose: () => void;
  onHelpful: (reviewId: number) => void;
  isHelpful: boolean;
}

export function ReviewDetailModal({
  review,
  isOpen,
  onClose,
  onHelpful,
  isHelpful,
}: ReviewDetailModalProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      onClick={onClose}
    >
      <div
        className="relative max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-xl bg-white p-6"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute right-4 top-4 rounded-lg p-1 text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-600"
        >
          <X className="size-5" />
        </button>

        {/* Author Info */}
        <div className="mb-4 flex items-center gap-3">
          <div className="flex size-12 items-center justify-center rounded-full bg-gray-100 text-sm font-semibold text-gray-700">
            {review.avatar}
          </div>
          <div>
            <p className="font-medium text-gray-900">{review.author}</p>
            <div className="flex items-center gap-1 text-sm text-gray-500">
              <MapPin className="size-3.5" />
              <span>
                {review.flag} {review.city}, {review.country}
              </span>
            </div>
          </div>
        </div>

        {/* Rating & Date */}
        <div className="mb-3 flex items-center justify-between">
          <div className="flex items-center gap-1">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star
                key={star}
                className={cn(
                  "size-4",
                  star <= review.rating
                    ? "fill-gray-900 text-gray-900"
                    : "fill-gray-200 text-gray-200"
                )}
              />
            ))}
            <span className="ml-1.5 text-sm font-medium text-gray-600">
              {review.rating}.0
            </span>
          </div>
          <span className="text-sm text-gray-400">{review.date}</span>
        </div>

        {/* Title */}
        <h2 className="mb-3 text-lg font-semibold text-gray-900">
          {review.title}
        </h2>

        {/* Content (full, no line-clamp) */}
        <p className="mb-4 text-sm leading-relaxed text-gray-700">
          {review.content}
        </p>

        {/* Tags */}
        {review.tags.length > 0 && (
          <div className="mb-4 flex flex-wrap gap-1.5">
            {review.tags.map((tag) => (
              <Badge
                key={tag}
                variant="secondary"
                className="text-xs font-normal"
              >
                {tag}
              </Badge>
            ))}
          </div>
        )}

        {/* Helpful Button */}
        <div className="border-t border-gray-100 pt-4">
          <Button
            variant="outline"
            size="sm"
            className={cn(
              "gap-1.5",
              isHelpful
                ? "border-gray-900 text-gray-900"
                : "text-gray-500"
            )}
            onClick={() => onHelpful(review.id)}
          >
            <ThumbsUp
              className={cn("size-4", isHelpful && "fill-gray-900")}
            />
            도움이 됐어요
            <span className="font-medium">{review.helpful}</span>
          </Button>
        </div>
      </div>
    </div>
  );
}
