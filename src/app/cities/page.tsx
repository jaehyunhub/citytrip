import type { Metadata } from "next";
import { Suspense } from "react";
import { cities } from "@/lib/mock-cities";
import CityFilters from "@/components/cities/city-filters";
import CityGrid from "@/components/cities/city-grid";
import type { City } from "@/lib/types";

export const metadata: Metadata = {
  title: "도시 탐색 | CityTrip",
  description: "전 세계 도시를 탐색하고 비교하세요",
};

function filterAndSortCities(searchParams: {
  q?: string;
  continent?: string;
  tag?: string;
  sort?: string;
}): City[] {
  let filtered = [...cities];

  // Search by name
  if (searchParams.q) {
    const query = searchParams.q.toLowerCase();
    filtered = filtered.filter(
      (city) =>
        city.name.toLowerCase().includes(query) ||
        city.englishName.toLowerCase().includes(query) ||
        city.country.toLowerCase().includes(query)
    );
  }

  // Filter by continent
  if (searchParams.continent && searchParams.continent !== "전체") {
    filtered = filtered.filter(
      (city) => city.continent === searchParams.continent
    );
  }

  // Filter by tag
  if (searchParams.tag) {
    filtered = filtered.filter((city) => city.tags.includes(searchParams.tag!));
  }

  // Sort
  switch (searchParams.sort) {
    case "reviews":
      filtered.sort((a, b) => b.reviewCount - a.reviewCount);
      break;
    case "name":
      filtered.sort((a, b) => a.name.localeCompare(b.name, "ko"));
      break;
    case "cost":
      // Sort by approximate cost (extract numeric values)
      filtered.sort((a, b) => {
        const costA = parseInt(a.monthlyCost.total.replace(/[^0-9]/g, ""), 10);
        const costB = parseInt(b.monthlyCost.total.replace(/[^0-9]/g, ""), 10);
        return costA - costB;
      });
      break;
    case "rating":
    default:
      filtered.sort((a, b) => b.rating - a.rating);
      break;
  }

  return filtered;
}

export default async function CitiesPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const params = await searchParams;
  const q = typeof params.q === "string" ? params.q : "";
  const continent =
    typeof params.continent === "string" ? params.continent : "";
  const tag = typeof params.tag === "string" ? params.tag : "";
  const sort = typeof params.sort === "string" ? params.sort : "rating";

  const filteredCities = filterAndSortCities({ q, continent, tag, sort });

  return (
    <section className="bg-white min-h-screen py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="mb-10">
          <p className="text-sm font-medium text-gray-400 mb-2 uppercase tracking-wider">
            EXPLORE CITIES
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900">
            도시 탐색
          </h1>
          <p className="mt-2 text-gray-400">
            전 세계 {cities.length}개 도시의 정보를 확인하고 비교하세요
          </p>
        </div>

        {/* Filters */}
        <div className="mb-10">
          <Suspense fallback={null}>
            <CityFilters
              currentContinent={continent}
              currentTag={tag}
              currentSort={sort}
              currentQuery={q}
            />
          </Suspense>
        </div>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-sm text-gray-400">
            {filteredCities.length}개 도시
          </p>
        </div>

        {/* City Grid */}
        <CityGrid cities={filteredCities} />
      </div>
    </section>
  );
}
