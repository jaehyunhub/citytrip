"use client";

import { useState, useRef, useCallback } from "react";
import { useRouter } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { citySearchIndex } from "@/lib/mock-data";

const popularTags = ["#아시아", "#유럽", "#자유여행", "#노마드", "#한달살기"];

export default function HeroSection() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);
  const blurTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const filteredCities = query.trim()
    ? citySearchIndex
        .filter((city) => {
          const q = query.toLowerCase();
          return (
            city.name.toLowerCase().includes(q) ||
            city.englishName.toLowerCase().includes(q) ||
            city.country.toLowerCase().includes(q) ||
            city.tags.some((tag) => tag.toLowerCase().includes(q))
          );
        })
        .slice(0, 5)
    : [];

  const handleSearch = useCallback(() => {
    if (query.trim()) {
      router.push(`/cities?q=${encodeURIComponent(query.trim())}`);
    }
  }, [query, router]);

  const handleCityClick = useCallback(
    (slug: string) => {
      setShowDropdown(false);
      router.push(`/cities/${slug}`);
    },
    [router]
  );

  const handleTagClick = useCallback((tag: string) => {
    const cleaned = tag.replace("#", "");
    setQuery(cleaned);
    setShowDropdown(true);
  }, []);

  const handleBlur = useCallback(() => {
    blurTimeoutRef.current = setTimeout(() => setShowDropdown(false), 200);
  }, []);

  const handleFocus = useCallback(() => {
    if (blurTimeoutRef.current) clearTimeout(blurTimeoutRef.current);
    if (query.trim()) setShowDropdown(true);
  }, [query]);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "Enter") handleSearch();
    },
    [handleSearch]
  );

  return (
    <section className="relative min-h-[90vh] bg-white flex items-center">
      {/* Content */}
      <div className="relative z-10 mx-auto max-w-4xl w-full px-4 sm:px-6 lg:px-8 py-24 text-center">
        {/* Badge */}
        <div className="mb-6 inline-flex items-center gap-2">
          <Badge className="bg-gray-100 text-gray-600 border-gray-200 px-3 py-1 font-normal">
            디지털 노마드를 위한 도시 정보 플랫폼
          </Badge>
        </div>

        {/* Headline */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 leading-tight mb-4">
          세계의 모든 도시를,
          <br />
          <span className="font-light text-gray-400">한눈에.</span>
        </h1>

        {/* Subheadline */}
        <p className="mt-6 text-lg sm:text-xl text-gray-400 max-w-xl mx-auto">
          당신의 다음 여행지를 지금 찾아보세요.
          <br className="hidden sm:block" />
          비용, 날씨, 비자, 코워킹 스페이스 정보를 한 번에.
        </p>

        {/* Search Bar */}
        <div className="mt-10 flex flex-col sm:flex-row gap-3 max-w-xl mx-auto">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-300" />
            <Input
              placeholder="도시 이름을 입력하세요... (예: 도쿄, 바르셀로나)"
              className="pl-10 h-12 bg-white border-gray-200 text-gray-900 placeholder:text-gray-300 focus:border-gray-400"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setShowDropdown(true);
              }}
              onFocus={handleFocus}
              onBlur={handleBlur}
              onKeyDown={handleKeyDown}
            />

            {/* Dropdown Results */}
            {showDropdown && filteredCities.length > 0 && (
              <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-md shadow-lg z-50 overflow-hidden">
                {filteredCities.map((city) => (
                  <button
                    key={city.slug}
                    className="w-full flex items-center gap-3 px-4 py-3 text-left hover:bg-gray-50 transition-colors cursor-pointer"
                    onMouseDown={(e) => {
                      e.preventDefault();
                      handleCityClick(city.slug);
                    }}
                  >
                    <span className="text-lg">{city.emoji}</span>
                    <div>
                      <span className="text-sm font-medium text-gray-900">
                        {city.name}
                      </span>
                      <span className="text-sm text-gray-400 ml-2">
                        {city.country}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
          <Button
            className="h-12 px-8 bg-gray-900 text-white hover:bg-gray-700 font-medium text-base"
            onClick={handleSearch}
          >
            검색
          </Button>
        </div>

        {/* Popular Tags */}
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <span className="text-sm text-gray-300">인기 태그:</span>
          {popularTags.map((tag) => (
            <button
              key={tag}
              className="text-sm text-gray-400 hover:text-gray-700 transition-colors cursor-pointer"
              onClick={() => handleTagClick(tag)}
            >
              {tag}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
