"use client";

import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowRight, MapPin, Thermometer } from "lucide-react";
import type { City } from "@/lib/types";

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <span
          key={star}
          className={`text-sm ${
            star <= Math.floor(rating) ? "text-gray-600" : "text-gray-200"
          }`}
        >
          ★
        </span>
      ))}
      <span className="ml-1 text-sm font-semibold text-gray-700">
        {rating}
      </span>
    </div>
  );
}

export default function CityCard({ city }: { city: City }) {
  return (
    <Card className="bg-white border-gray-100 overflow-hidden group hover:border-gray-300 transition-all duration-300 hover:-translate-y-1 shadow-sm hover:shadow-md">
      <CardContent className="p-0">
        {/* Card Header */}
        <div className="relative bg-gray-50 p-4 border-b border-gray-100">
          <div className="flex items-center gap-3">
            <span className="text-3xl">{city.imageEmoji}</span>
            <div>
              <h3 className="font-bold text-gray-900">{city.name}</h3>
              <p className="text-xs text-gray-400">{city.englishName}</p>
            </div>
          </div>
        </div>

        {/* Card Body */}
        <div className="p-4 space-y-3">
          {/* Location & Weather */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5 text-sm text-gray-500">
              <MapPin className="h-3.5 w-3.5 text-gray-300" />
              {city.country} {city.flag}
            </div>
            <div className="flex items-center gap-1.5 text-sm text-gray-500">
              <Thermometer className="h-3.5 w-3.5 text-gray-300" />
              {city.weatherIcon} {city.temperature}
            </div>
          </div>

          {/* Rating */}
          <div className="flex items-center justify-between">
            <StarRating rating={city.rating} />
            <span className="text-xs text-gray-300">
              {city.reviewCount.toLocaleString()}개 리뷰
            </span>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-1.5">
            {city.tags.slice(0, 3).map((tag) => (
              <Badge
                key={tag}
                variant="secondary"
                className="bg-gray-100 text-gray-600 text-xs"
              >
                {tag}
              </Badge>
            ))}
          </div>

          {/* CTA */}
          <Link href={`/cities/${city.slug}`}>
            <Button
              variant="outline"
              size="sm"
              className="w-full border-gray-200 bg-transparent text-gray-500 hover:bg-gray-900 hover:text-white hover:border-gray-900 transition-all font-medium"
            >
              자세히 보기
              <ArrowRight className="ml-2 h-3.5 w-3.5" />
            </Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
