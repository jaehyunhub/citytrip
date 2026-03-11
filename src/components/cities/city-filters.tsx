"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useCallback } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, ChevronDown } from "lucide-react";

const continents = [
  "전체",
  "아시아",
  "유럽",
  "아메리카",
  "아프리카",
  "오세아니아",
  "극지방",
];

const popularTags = [
  "음식",
  "해변",
  "문화",
  "자연",
  "비즈니스",
  "예술",
  "저렴한 생활비",
  "안전",
  "테크",
  "노마드 허브",
  "카페",
  "역사",
];

const sortOptions = [
  { value: "rating", label: "평점순" },
  { value: "reviews", label: "리뷰순" },
  { value: "name", label: "이름순" },
  { value: "cost", label: "비용순" },
];

interface CityFiltersProps {
  currentContinent: string;
  currentTag: string;
  currentSort: string;
  currentQuery: string;
}

export default function CityFilters({
  currentContinent,
  currentTag,
  currentSort,
  currentQuery,
}: CityFiltersProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const updateParams = useCallback(
    (key: string, value: string) => {
      const params = new URLSearchParams(searchParams.toString());
      if (value && value !== "전체" && value !== "rating") {
        params.set(key, value);
      } else {
        params.delete(key);
      }
      router.push(`/cities?${params.toString()}`);
    },
    [router, searchParams]
  );

  const handleSearch = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const value = e.target.value;
      const params = new URLSearchParams(searchParams.toString());
      if (value) {
        params.set("q", value);
      } else {
        params.delete("q");
      }
      router.push(`/cities?${params.toString()}`);
    },
    [router, searchParams]
  );

  const handleTagToggle = useCallback(
    (tag: string) => {
      if (currentTag === tag) {
        updateParams("tag", "");
      } else {
        updateParams("tag", tag);
      }
    },
    [currentTag, updateParams]
  );

  return (
    <div className="space-y-6">
      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
        <Input
          placeholder="도시 이름으로 검색..."
          defaultValue={currentQuery}
          onChange={handleSearch}
          className="pl-10 h-10 border-gray-200 bg-white"
        />
      </div>

      {/* Continent Filter */}
      <div>
        <p className="text-sm font-medium text-gray-500 mb-3">대륙</p>
        <div className="flex flex-wrap gap-2">
          {continents.map((continent) => (
            <Button
              key={continent}
              variant={
                currentContinent === continent ||
                (continent === "전체" && !currentContinent)
                  ? "default"
                  : "outline"
              }
              size="sm"
              className={
                currentContinent === continent ||
                (continent === "전체" && !currentContinent)
                  ? "bg-gray-900 text-white hover:bg-gray-800"
                  : "border-gray-200 text-gray-500 hover:bg-gray-50 hover:text-gray-900"
              }
              onClick={() => updateParams("continent", continent)}
            >
              {continent}
            </Button>
          ))}
        </div>
      </div>

      {/* Tag Filter */}
      <div>
        <p className="text-sm font-medium text-gray-500 mb-3">태그</p>
        <div className="flex flex-wrap gap-2">
          {popularTags.map((tag) => (
            <Badge
              key={tag}
              variant={currentTag === tag ? "default" : "outline"}
              className={`cursor-pointer transition-colors ${
                currentTag === tag
                  ? "bg-gray-900 text-white"
                  : "border-gray-200 text-gray-500 hover:bg-gray-50 hover:text-gray-900"
              }`}
              onClick={() => handleTagToggle(tag)}
            >
              {tag}
            </Badge>
          ))}
        </div>
      </div>

      {/* Sort */}
      <div>
        <p className="text-sm font-medium text-gray-500 mb-3">정렬</p>
        <div className="relative inline-block">
          <select
            value={currentSort || "rating"}
            onChange={(e) => updateParams("sort", e.target.value)}
            className="appearance-none bg-white border border-gray-200 rounded-lg px-4 py-2 pr-8 text-sm text-gray-700 focus:outline-none focus:border-gray-400"
          >
            {sortOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
        </div>
      </div>
    </div>
  );
}
