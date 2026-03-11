import Link from "next/link";
import { continents } from "@/lib/mock-data";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, Building2, Users } from "lucide-react";

export default function ContinentBrowse() {
  return (
    <section className="bg-gray-50 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-10 text-center">
          <p className="text-sm font-medium text-gray-400 mb-2 uppercase tracking-wider">
            전 세계 탐색
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
            대륙별 탐색
          </h2>
          <p className="mt-2 text-gray-400 max-w-md mx-auto">
            관심 있는 대륙을 선택하고 수백 개의 도시를 발견해보세요
          </p>
        </div>

        {/* Continent Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {continents.map((continent) => (
            <Card
              key={continent.name}
              className="bg-white border-gray-100 hover:border-gray-300 transition-all duration-300 group hover:-translate-y-0.5 cursor-pointer shadow-sm hover:shadow-md"
            >
              <CardContent className="p-5">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <span className="text-3xl">{continent.emoji}</span>
                    <h3 className="text-lg font-bold text-gray-900">
                      {continent.name}
                    </h3>
                  </div>
                </div>

                {/* Stats */}
                <div className="space-y-2 mb-4">
                  <div className="flex items-center justify-between text-sm">
                    <span className="flex items-center gap-1.5 text-gray-400">
                      <Building2 className="h-3.5 w-3.5" />
                      등록 도시
                    </span>
                    <span className="font-semibold text-gray-700">
                      {continent.cityCount.toLocaleString()}개
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="flex items-center gap-1.5 text-gray-400">
                      <Users className="h-3.5 w-3.5" />
                      누적 여행자
                    </span>
                    <span className="font-semibold text-gray-700">
                      {continent.travelers}명
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-400">인기 도시</span>
                    <span className="font-semibold text-gray-700">
                      {continent.popularCity}
                    </span>
                  </div>
                </div>

                {/* CTA */}
                <Link href={`/cities?continent=${encodeURIComponent(continent.name)}`}>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="w-full text-gray-400 hover:text-gray-900 hover:bg-gray-100 border border-gray-100 hover:border-gray-200 transition-all"
                  >
                    탐색하기
                    <ArrowRight className="ml-2 h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
