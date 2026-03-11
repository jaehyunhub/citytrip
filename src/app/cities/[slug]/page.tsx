import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { cities, getCityBySlug, getCitiesByContinent } from "@/lib/mock-cities";
import CityDetailHeader from "@/components/cities/city-detail-header";
import CityDetailInfo from "@/components/cities/city-detail-info";
import CoworkingList from "@/components/cities/coworking-list";
import CityCard from "@/components/cities/city-card";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const city = getCityBySlug(slug);
  if (!city) {
    return { title: "도시를 찾을 수 없습니다 | CityTrip" };
  }
  return {
    title: `${city.name} (${city.englishName}) | CityTrip`,
    description: city.description,
  };
}

export function generateStaticParams() {
  return cities.map((city) => ({ slug: city.slug }));
}

export default async function CityDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const city = getCityBySlug(slug);

  if (!city) {
    notFound();
  }

  // Get similar cities from the same continent (excluding current)
  const similarCities = getCitiesByContinent(city.continent)
    .filter((c) => c.slug !== city.slug)
    .slice(0, 3);

  return (
    <section className="bg-white min-h-screen py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <div className="mb-8">
          <Link href="/cities">
            <Button
              variant="ghost"
              size="sm"
              className="text-gray-400 hover:text-gray-900"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              도시 목록으로
            </Button>
          </Link>
        </div>

        {/* Header */}
        <div className="mb-12">
          <CityDetailHeader city={city} />
        </div>

        {/* Separator */}
        <div className="border-t border-gray-100 mb-12" />

        {/* Info Sections */}
        <div className="mb-12">
          <CityDetailInfo city={city} />
        </div>

        {/* Separator */}
        <div className="border-t border-gray-100 mb-12" />

        {/* Coworking Spaces */}
        <div className="mb-12">
          <CoworkingList spaces={city.coworkingSpaces} />
        </div>

        {/* Similar Cities */}
        {similarCities.length > 0 && (
          <>
            <div className="border-t border-gray-100 mb-12" />
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-6">
                비슷한 도시
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {similarCities.map((similarCity) => (
                  <CityCard key={similarCity.slug} city={similarCity} />
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
