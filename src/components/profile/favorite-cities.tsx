"use client";

import { useFavorites } from "@/lib/favorites-context";
import { Heart, MapPin } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import FavoriteButton from "@/components/cities/favorite-button";
import { cities as allCities } from "@/lib/mock-cities";

export default function FavoriteCities() {
  const { favorites } = useFavorites();

  const favoriteCityList = allCities.filter((city) =>
    favorites.includes(city.slug)
  );

  if (favorites.length === 0 || favoriteCityList.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gray-50">
          <Heart className="h-7 w-7 text-gray-300" />
        </div>
        <h3 className="text-lg font-semibold text-gray-900 mb-2">
          아직 찜한 도시가 없습니다
        </h3>
        <p className="text-sm text-gray-400 max-w-sm">
          도시를 탐색하고 하트를 눌러보세요!
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {favoriteCityList.map((city) => (
        <Card
          key={city.slug}
          className="bg-white border-gray-100 overflow-hidden hover:border-gray-300 transition-all duration-300 hover:-translate-y-1 shadow-sm hover:shadow-md"
        >
          <CardContent className="p-4">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-2">
                <span className="text-xl">{city.imageEmoji}</span>
                <div>
                  <div className="font-bold text-gray-900 text-sm">
                    {city.name}
                  </div>
                  <div className="text-xs text-gray-400">
                    {city.englishName}
                  </div>
                </div>
              </div>
              <FavoriteButton slug={city.slug} />
            </div>

            <div className="flex items-center gap-1.5 text-sm text-gray-500 mb-2">
              <MapPin className="h-3.5 w-3.5 text-gray-300" />
              {city.country} {city.flag}
            </div>

            <div className="flex items-center gap-1 mb-3">
              {[1, 2, 3, 4, 5].map((star) => (
                <span
                  key={star}
                  className={`text-sm ${
                    star <= Math.floor(city.rating)
                      ? "text-gray-600"
                      : "text-gray-200"
                  }`}
                >
                  ★
                </span>
              ))}
              <span className="ml-1 text-sm font-semibold text-gray-700">
                {city.rating}
              </span>
            </div>

            {city.tags && city.tags.length > 0 && (
              <div className="flex flex-wrap gap-1.5">
                {city.tags.slice(0, 3).map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-gray-50 px-2 py-0.5 text-xs text-gray-500"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
