"use client";

import { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import { Pencil, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useReviews } from "@/lib/reviews-context";
import { ReviewCard } from "@/components/reviews/review-card";
import { ReviewFilters } from "@/components/reviews/review-filters";

const ITEMS_PER_PAGE = 6;

export default function ReviewsPage() {
  const { reviews, helpfulSet, toggleHelpful } = useReviews();

  const [selectedCity, setSelectedCity] = useState("all");
  const [selectedRating, setSelectedRating] = useState("all");
  const [sortBy, setSortBy] = useState("latest");
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    document.title = "여행 리뷰 | CityTrip";
  }, []);

  // Extract unique cities from reviews
  const cities = useMemo(() => {
    const cityMap = new Map<string, { slug: string; name: string; flag: string }>();
    reviews.forEach((r) => {
      if (!cityMap.has(r.citySlug)) {
        cityMap.set(r.citySlug, {
          slug: r.citySlug,
          name: r.city,
          flag: r.flag,
        });
      }
    });
    return Array.from(cityMap.values());
  }, [reviews]);

  // Filter & Sort
  const filteredReviews = useMemo(() => {
    let result = [...reviews];

    // City filter
    if (selectedCity !== "all") {
      result = result.filter((r) => r.citySlug === selectedCity);
    }

    // Rating filter
    if (selectedRating !== "all") {
      const minRating = parseInt(selectedRating);
      result = result.filter((r) => r.rating >= minRating);
    }

    // Sort
    switch (sortBy) {
      case "helpful":
        result.sort((a, b) => b.helpful - a.helpful);
        break;
      case "rating":
        result.sort((a, b) => b.rating - a.rating);
        break;
      case "latest":
      default:
        result.sort(
          (a, b) =>
            new Date(b.date.replace(/\./g, "-")).getTime() -
            new Date(a.date.replace(/\./g, "-")).getTime()
        );
        break;
    }

    return result;
  }, [reviews, selectedCity, selectedRating, sortBy]);

  // Pagination
  const totalPages = Math.max(1, Math.ceil(filteredReviews.length / ITEMS_PER_PAGE));
  const paginatedReviews = filteredReviews.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  // Reset page when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [selectedCity, selectedRating, sortBy]);

  return (
    <div className="min-h-screen bg-white">
      <div className="mx-auto max-w-4xl px-4 py-12">
        {/* Header */}
        <div className="mb-8 flex items-start justify-between">
          <div>
            <div className="mb-2 flex items-center gap-2">
              <Quote className="size-5 text-gray-400" />
              <span className="text-sm font-medium tracking-wide text-gray-400">
                REVIEWS
              </span>
            </div>
            <h1 className="text-2xl font-bold text-gray-900">여행 리뷰</h1>
            <p className="mt-1 text-sm text-gray-500">
              여행자들의 생생한 후기를 확인하세요
            </p>
          </div>
          <Link href="/reviews/write">
            <Button
              size="lg"
              className="gap-1.5 bg-gray-900 text-white hover:bg-gray-800"
            >
              <Pencil className="size-4" />
              리뷰 작성
            </Button>
          </Link>
        </div>

        {/* Filters */}
        <div className="mb-6">
          <ReviewFilters
            cities={cities}
            selectedCity={selectedCity}
            onCityChange={setSelectedCity}
            selectedRating={selectedRating}
            onRatingChange={setSelectedRating}
            sortBy={sortBy}
            onSortChange={setSortBy}
          />
        </div>

        {/* Results Count */}
        <p className="mb-4 text-sm text-gray-500">
          총 <span className="font-medium text-gray-900">{filteredReviews.length}</span>개의 리뷰
        </p>

        {/* Review Cards */}
        {paginatedReviews.length > 0 ? (
          <div className="grid gap-4 sm:grid-cols-2">
            {paginatedReviews.map((review) => (
              <ReviewCard
                key={review.id}
                review={review}
                onHelpful={toggleHelpful}
                isHelpful={helpfulSet.has(review.id)}
              />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <p className="text-sm text-gray-400">
              조건에 맞는 리뷰가 없습니다.
            </p>
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="mt-8 flex items-center justify-center gap-2">
            <Button
              variant="outline"
              size="icon-sm"
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
            >
              <ChevronLeft className="size-4" />
            </Button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map(
              (page) => (
                <Button
                  key={page}
                  variant={currentPage === page ? "default" : "outline"}
                  size="sm"
                  className={
                    currentPage === page
                      ? "bg-gray-900 text-white"
                      : "text-gray-600"
                  }
                  onClick={() => setCurrentPage(page)}
                >
                  {page}
                </Button>
              )
            )}
            <Button
              variant="outline"
              size="icon-sm"
              onClick={() =>
                setCurrentPage((p) => Math.min(totalPages, p + 1))
              }
              disabled={currentPage === totalPages}
            >
              <ChevronRight className="size-4" />
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
