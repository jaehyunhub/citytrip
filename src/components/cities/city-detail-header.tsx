"use client";

import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Heart } from "lucide-react";
import type { City } from "@/lib/types";

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <span
          key={star}
          className={`text-lg ${
            star <= Math.floor(rating) ? "text-gray-600" : "text-gray-200"
          }`}
        >
          ★
        </span>
      ))}
      <span className="ml-1 text-lg font-semibold text-gray-700">
        {rating}
      </span>
    </div>
  );
}

export default function CityDetailHeader({ city }: { city: City }) {
  const [liked, setLiked] = useState(false);

  return (
    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-6">
      <div className="space-y-4">
        {/* City Name */}
        <div className="flex items-center gap-4">
          <span className="text-5xl">{city.imageEmoji}</span>
          <div>
            <h1 className="text-3xl sm:text-4xl font-bold text-gray-900">
              {city.name}
            </h1>
            <p className="text-gray-400 text-lg">
              {city.englishName}
            </p>
          </div>
        </div>

        {/* Country & Rating */}
        <div className="flex items-center gap-4">
          <span className="text-gray-500">
            {city.flag} {city.country}
          </span>
          <span className="text-gray-200">|</span>
          <StarRating rating={city.rating} />
          <span className="text-sm text-gray-400">
            ({city.reviewCount.toLocaleString()}개 리뷰)
          </span>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2">
          {city.tags.map((tag) => (
            <Badge
              key={tag}
              variant="secondary"
              className="bg-gray-100 text-gray-600"
            >
              {tag}
            </Badge>
          ))}
        </div>
      </div>

      {/* Bookmark Button */}
      <Button
        variant="outline"
        size="lg"
        className={`self-start border-gray-200 transition-all ${
          liked
            ? "bg-red-50 border-red-200 text-red-500 hover:bg-red-100"
            : "text-gray-400 hover:text-red-500 hover:border-red-200 hover:bg-red-50"
        }`}
        onClick={() => setLiked(!liked)}
      >
        <Heart
          className={`h-5 w-5 mr-2 ${liked ? "fill-red-500" : ""}`}
        />
        {liked ? "찜 완료" : "찜하기"}
      </Button>
    </div>
  );
}
