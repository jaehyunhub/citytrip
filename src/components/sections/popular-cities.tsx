import { popularCities } from "@/lib/mock-data";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, MapPin, Thermometer } from "lucide-react";

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <span
          key={star}
          className={`text-sm ${star <= Math.floor(rating) ? "text-amber-400" : "text-slate-600"}`}
        >
          ★
        </span>
      ))}
      <span className="ml-1 text-sm font-semibold text-white">{rating}</span>
    </div>
  );
}

export default function PopularCities() {
  return (
    <section className="bg-slate-950 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-10 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div>
            <p className="text-sm font-medium text-amber-400 mb-2">
              🔥 이번 주 TOP 3
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-white">
              이번 주 인기 도시
            </h2>
            <p className="mt-2 text-slate-400">
              조회수와 평점을 기반으로 선정된 베스트 도시들
            </p>
          </div>
          <Button
            variant="outline"
            className="border-white/20 bg-transparent text-slate-300 hover:bg-white/10 hover:text-white self-start sm:self-auto"
          >
            전체 도시 보기
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>

        {/* City Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {popularCities.map((city) => (
            <Card
              key={city.rank}
              className="bg-slate-900 border-white/10 overflow-hidden group hover:border-amber-500/50 transition-all duration-300 hover:-translate-y-1"
            >
              <CardContent className="p-0">
                {/* Card Header */}
                <div className="relative bg-gradient-to-br from-slate-800 to-slate-900 p-4 border-b border-white/10">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <span className="text-xl">{city.imageEmoji}</span>
                      <div>
                        <div className="font-bold text-white text-sm">
                          {city.englishName}
                        </div>
                        <div className="text-xs text-slate-400">{city.flag}</div>
                      </div>
                    </div>
                    <span className="flex items-center gap-1 text-sm font-bold">
                      <span className="text-slate-400">#{city.rank}</span>
                      <span>{city.rankEmoji}</span>
                    </span>
                  </div>

                  {/* ASCII Skyline */}
                  <pre className="font-mono text-[0.5rem] leading-tight text-amber-400/60 overflow-hidden select-none">
                    {city.skyline}
                  </pre>
                </div>

                {/* Card Body */}
                <div className="p-4 space-y-3">
                  {/* City Info */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5 text-sm text-slate-300">
                      <MapPin className="h-3.5 w-3.5 text-slate-500" />
                      {city.country}
                    </div>
                    <div className="flex items-center gap-1.5 text-sm text-slate-300">
                      <Thermometer className="h-3.5 w-3.5 text-slate-500" />
                      {city.weatherIcon} {city.temperature} · {city.weather}
                    </div>
                  </div>

                  {/* Rating */}
                  <div className="flex items-center justify-between">
                    <StarRating rating={city.rating} />
                    <span className="text-xs text-slate-500">
                      {city.ratingCount.toLocaleString()}개 리뷰
                    </span>
                  </div>

                  {/* CTA */}
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full border-white/20 bg-transparent text-slate-300 hover:bg-amber-500 hover:text-slate-900 hover:border-amber-500 transition-all font-medium"
                  >
                    자세히 보기
                    <ArrowRight className="ml-2 h-3.5 w-3.5" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
