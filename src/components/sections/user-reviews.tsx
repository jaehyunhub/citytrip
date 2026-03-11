"use client";

import { useState } from "react";
import Link from "next/link";
import { reviews } from "@/lib/mock-data";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, MapPin, Quote } from "lucide-react";
import { cn } from "@/lib/utils";

const ITEMS_PER_PAGE = 4;

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <span
          key={star}
          className={`text-sm ${star <= rating ? "text-gray-600" : "text-gray-200"}`}
        >
          ★
        </span>
      ))}
    </div>
  );
}

export default function UserReviews() {
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = Math.ceil(reviews.length / ITEMS_PER_PAGE);

  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const currentReviews = reviews.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  const pageNumbers = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <section className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-10 text-center">
          <p className="text-sm font-medium text-gray-400 mb-2 uppercase tracking-wider">
            생생한 여행 이야기
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
            최신 여행 후기
          </h2>
          <p className="mt-2 text-gray-400">
            실제 여행자들의 솔직한 경험담을 확인하세요
          </p>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          {currentReviews.map((review) => (
            <Card
              key={review.id}
              className="bg-white border-gray-100 hover:border-gray-200 transition-all duration-300 shadow-sm hover:shadow-md"
            >
              <CardContent className="p-6">
                {/* Quote icon */}
                <Quote className="h-6 w-6 text-gray-200 mb-4" />

                {/* Review Header */}
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="h-9 w-9 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 font-bold text-sm border border-gray-200">
                      {review.username[0]}
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900 text-sm">
                        {review.username}
                      </div>
                      <div className="flex items-center gap-1 text-xs text-gray-400">
                        <MapPin className="h-3 w-3" />
                        {review.city} {review.cityFlag}
                      </div>
                    </div>
                  </div>
                  <StarRating rating={review.rating} />
                </div>

                {/* Review Content */}
                <p className="text-gray-500 text-sm leading-relaxed line-clamp-3">
                  &ldquo;{review.content}&rdquo;
                </p>

                {/* Date */}
                <div className="mt-4 text-right text-xs text-gray-300">
                  {review.date}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-center gap-2">
          <Button
            variant="outline"
            size="sm"
            className="border-gray-200 bg-transparent text-gray-400 hover:bg-gray-50 hover:text-gray-700"
            disabled={currentPage === 1}
            onClick={() => setCurrentPage((p) => p - 1)}
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          {pageNumbers.map((page) => (
            <Button
              key={page}
              variant={page === currentPage ? "default" : "outline"}
              size="sm"
              className={cn(
                "min-w-[36px]",
                page === currentPage
                  ? "bg-gray-900 text-white hover:bg-gray-700"
                  : "border-gray-200 bg-transparent text-gray-400 hover:bg-gray-50 hover:text-gray-700"
              )}
              onClick={() => setCurrentPage(page)}
            >
              {page}
            </Button>
          ))}
          <Button
            variant="outline"
            size="sm"
            className="border-gray-200 bg-transparent text-gray-400 hover:bg-gray-50 hover:text-gray-700"
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage((p) => p + 1)}
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>

        {/* More Reviews Link */}
        <div className="mt-8 text-center">
          <Link
            href="/reviews"
            className="text-sm text-gray-400 hover:text-gray-700 transition-colors underline underline-offset-4"
          >
            더 많은 리뷰 보기
          </Link>
        </div>
      </div>
    </section>
  );
}
