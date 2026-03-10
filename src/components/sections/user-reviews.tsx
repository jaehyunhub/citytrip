import { reviews } from "@/lib/mock-data";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, MapPin, Quote } from "lucide-react";

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <span
          key={star}
          className={`text-sm ${star <= rating ? "text-amber-400" : "text-slate-600"}`}
        >
          ★
        </span>
      ))}
    </div>
  );
}

export default function UserReviews() {
  return (
    <section className="bg-slate-950 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-10 text-center">
          <p className="text-sm font-medium text-amber-400 mb-2">
            💬 생생한 여행 이야기
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white">
            최신 여행 후기
          </h2>
          <p className="mt-2 text-slate-400">
            실제 여행자들의 솔직한 경험담을 확인하세요
          </p>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          {reviews.map((review) => (
            <Card
              key={review.id}
              className="bg-slate-900 border-white/10 hover:border-amber-500/30 transition-all duration-300"
            >
              <CardContent className="p-6">
                {/* Quote icon */}
                <Quote className="h-6 w-6 text-amber-400/40 mb-4" />

                {/* Review Header */}
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="h-9 w-9 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center text-slate-900 font-bold text-sm">
                      {review.username[0]}
                    </div>
                    <div>
                      <div className="font-semibold text-white text-sm">
                        👤 {review.username}
                      </div>
                      <div className="flex items-center gap-1 text-xs text-slate-400">
                        <MapPin className="h-3 w-3" />
                        {review.city} {review.cityFlag}
                      </div>
                    </div>
                  </div>
                  <StarRating rating={review.rating} />
                </div>

                {/* Review Content */}
                <p className="text-slate-300 text-sm leading-relaxed line-clamp-3">
                  &ldquo;{review.content}&rdquo;
                </p>

                {/* Date */}
                <div className="mt-4 text-right text-xs text-slate-500">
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
            className="border-white/20 bg-transparent text-slate-400 hover:bg-white/10 hover:text-white"
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          {[1, 2, 3, 4, 5].map((page) => (
            <Button
              key={page}
              variant={page === 1 ? "default" : "outline"}
              size="sm"
              className={
                page === 1
                  ? "bg-amber-500 text-slate-900 hover:bg-amber-400 min-w-[36px]"
                  : "border-white/20 bg-transparent text-slate-400 hover:bg-white/10 hover:text-white min-w-[36px]"
              }
            >
              {page}
            </Button>
          ))}
          <Button
            variant="outline"
            size="sm"
            className="border-white/20 bg-transparent text-slate-400 hover:bg-white/10 hover:text-white"
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </section>
  );
}
