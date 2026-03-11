"use client";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Filter } from "lucide-react";

interface ReviewFiltersProps {
  cities: { slug: string; name: string; flag: string }[];
  selectedCity: string;
  onCityChange: (city: string) => void;
  selectedRating: string;
  onRatingChange: (rating: string) => void;
  sortBy: string;
  onSortChange: (sort: string) => void;
}

const ratingOptions = [
  { label: "전체", value: "all" },
  { label: "3+", value: "3" },
  { label: "4+", value: "4" },
  { label: "5", value: "5" },
];

export function ReviewFilters({
  cities,
  selectedCity,
  onCityChange,
  selectedRating,
  onRatingChange,
  sortBy,
  onSortChange,
}: ReviewFiltersProps) {
  return (
    <div className="flex flex-col gap-4 rounded-xl border border-gray-100 bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex flex-wrap items-center gap-3">
        {/* City Filter */}
        <div className="flex items-center gap-2">
          <Filter className="size-4 text-gray-400" />
          <select
            value={selectedCity}
            onChange={(e) => onCityChange(e.target.value)}
            className="h-8 rounded-lg border border-gray-200 bg-white px-2.5 text-sm text-gray-700 outline-none focus:border-gray-400"
          >
            <option value="all">모든 도시</option>
            {cities.map((city) => (
              <option key={city.slug} value={city.slug}>
                {city.flag} {city.name}
              </option>
            ))}
          </select>
        </div>

        {/* Rating Filter */}
        <div className="flex items-center gap-1 rounded-lg border border-gray-200 p-0.5">
          {ratingOptions.map((option) => (
            <Button
              key={option.value}
              variant="ghost"
              size="xs"
              className={cn(
                "min-w-[36px] text-xs",
                selectedRating === option.value
                  ? "bg-gray-900 text-white hover:bg-gray-800 hover:text-white"
                  : "text-gray-500 hover:text-gray-700"
              )}
              onClick={() => onRatingChange(option.value)}
            >
              {option.label}
            </Button>
          ))}
        </div>
      </div>

      {/* Sort */}
      <select
        value={sortBy}
        onChange={(e) => onSortChange(e.target.value)}
        className="h-8 rounded-lg border border-gray-200 bg-white px-2.5 text-sm text-gray-700 outline-none focus:border-gray-400"
      >
        <option value="latest">최신순</option>
        <option value="helpful">도움순</option>
        <option value="rating">평점순</option>
      </select>
    </div>
  );
}
