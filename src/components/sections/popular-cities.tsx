import Link from "next/link";
import { popularCities } from "@/lib/mock-data";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, MapPin, Thermometer } from "lucide-react";

const citySlugMap: Record<string, string> = {
  "서울": "seoul",
  "도쿄": "tokyo",
  "뉴욕": "new-york",
};

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <span
          key={star}
          className={`text-sm ${star <= Math.floor(rating) ? "text-gray-600" : "text-gray-200"}`}
        >
          ★
        </span>
      ))}
      <span className="ml-1 text-sm font-semibold text-gray-700">{rating}</span>
    </div>
  );
}

export default function PopularCities() {
  return (
    <section className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-10 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div>
            <p className="text-sm font-medium text-gray-400 mb-2 uppercase tracking-wider">
              이번 주 TOP 3
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
              이번 주 인기 도시
            </h2>
            <p className="mt-2 text-gray-400">
              조회수와 평점을 기반으로 선정된 베스트 도시들
            </p>
          </div>
          <Link href="/cities">
            <Button
              variant="outline"
              className="border-gray-200 bg-transparent text-gray-500 hover:bg-gray-50 hover:text-gray-900 self-start sm:self-auto"
            >
              전체 도시 보기
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>

        {/* City Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {popularCities.map((city) => (
            <Card
              key={city.rank}
              className="bg-white border-gray-100 overflow-hidden group hover:border-gray-300 transition-all duration-300 hover:-translate-y-1 shadow-sm hover:shadow-md"
            >
              <CardContent className="p-0">
                {/* Card Header */}
                <div className="relative bg-gray-50 p-4 border-b border-gray-100">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <span className="text-xl">{city.imageEmoji}</span>
                      <div>
                        <div className="font-bold text-gray-900 text-sm">
                          {city.englishName}
                        </div>
                        <div className="text-xs text-gray-400">{city.flag}</div>
                      </div>
                    </div>
                    <span className="flex items-center gap-1 text-sm font-bold">
                      <span className="text-gray-300">#{city.rank}</span>
                      <span>{city.rankEmoji}</span>
                    </span>
                  </div>

                  {/* ASCII Skyline */}
                  <pre className="font-mono text-[0.5rem] leading-tight text-gray-300/80 overflow-hidden select-none">
                    {city.skyline}
                  </pre>
                </div>

                {/* Card Body */}
                <div className="p-4 space-y-3">
                  {/* City Info */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5 text-sm text-gray-500">
                      <MapPin className="h-3.5 w-3.5 text-gray-300" />
                      {city.country}
                    </div>
                    <div className="flex items-center gap-1.5 text-sm text-gray-500">
                      <Thermometer className="h-3.5 w-3.5 text-gray-300" />
                      {city.weatherIcon} {city.temperature} · {city.weather}
                    </div>
                  </div>

                  {/* Rating */}
                  <div className="flex items-center justify-between">
                    <StarRating rating={city.rating} />
                    <span className="text-xs text-gray-300">
                      {city.ratingCount.toLocaleString()}개 리뷰
                    </span>
                  </div>

                  {/* CTA */}
                  <Link href={`/cities/${citySlugMap[city.name] || city.name}`}>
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
          ))}
        </div>
      </div>
    </section>
  );
}
