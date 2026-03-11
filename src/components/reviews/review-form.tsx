"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { StarRatingInput } from "./star-rating-input";
import type { Review } from "@/lib/reviews-context";

const AVAILABLE_TAGS = [
  "워케이션",
  "음식",
  "문화",
  "교통",
  "자연",
  "나이트라이프",
  "쇼핑",
  "건축",
  "해변",
  "비즈니스",
];

interface CityOption {
  name: string;
  slug: string;
  country: string;
  flag: string;
  cityFlag?: string;
}

interface ReviewFormProps {
  onSubmit: (review: Omit<Review, "id">) => void;
  cities: CityOption[];
}

export function ReviewForm({ onSubmit, cities }: ReviewFormProps) {
  const [citySlug, setCitySlug] = useState("");
  const [rating, setRating] = useState(0);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const toggleTag = (tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!citySlug) {
      newErrors.city = "도시를 선택해주세요.";
    }
    if (rating === 0) {
      newErrors.rating = "별점을 선택해주세요.";
    }
    if (!title.trim()) {
      newErrors.title = "제목을 입력해주세요.";
    }
    if (content.trim().length < 20) {
      newErrors.content = "내용은 최소 20자 이상 입력해주세요.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) return;

    setIsLoading(true);

    const selectedCity = cities.find((c) => c.slug === citySlug);
    if (!selectedCity) return;

    // Simulate a short delay
    await new Promise((resolve) => setTimeout(resolve, 500));

    onSubmit({
      author: "김여행",
      username: "travel_kim",
      avatar: "KY",
      city: selectedCity.name,
      citySlug: selectedCity.slug,
      country: selectedCity.country,
      flag: selectedCity.flag,
      cityFlag: selectedCity.cityFlag || "",
      rating,
      date: new Date()
        .toLocaleDateString("ko-KR", {
          year: "numeric",
          month: "2-digit",
          day: "2-digit",
        })
        .replace(/\. /g, ".")
        .replace(/\.$/, ""),
      title: title.trim(),
      content: content.trim(),
      tags: selectedTags,
      helpful: 0,
    });

    setIsLoading(false);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* City Selection */}
      <div>
        <label className="mb-1.5 block text-sm font-medium text-gray-900">
          도시 선택
        </label>
        <select
          value={citySlug}
          onChange={(e) => {
            setCitySlug(e.target.value);
            setErrors((prev) => ({ ...prev, city: "" }));
          }}
          className="h-9 w-full rounded-lg border border-gray-200 bg-white px-3 text-sm text-gray-700 outline-none focus:border-gray-400"
        >
          <option value="">도시를 선택하세요</option>
          {cities.map((city) => (
            <option key={city.slug} value={city.slug}>
              {city.flag} {city.name}, {city.country}
            </option>
          ))}
        </select>
        {errors.city && (
          <p className="mt-1 text-xs text-red-500">{errors.city}</p>
        )}
      </div>

      {/* Star Rating */}
      <div>
        <label className="mb-1.5 block text-sm font-medium text-gray-900">
          별점
        </label>
        <StarRatingInput
          value={rating}
          onChange={(val) => {
            setRating(val);
            setErrors((prev) => ({ ...prev, rating: "" }));
          }}
        />
        {errors.rating && (
          <p className="mt-1 text-xs text-red-500">{errors.rating}</p>
        )}
      </div>

      {/* Title */}
      <div>
        <label className="mb-1.5 block text-sm font-medium text-gray-900">
          제목
        </label>
        <Input
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
            setErrors((prev) => ({ ...prev, title: "" }));
          }}
          placeholder="리뷰 제목을 입력하세요"
          className="h-9"
        />
        {errors.title && (
          <p className="mt-1 text-xs text-red-500">{errors.title}</p>
        )}
      </div>

      {/* Content */}
      <div>
        <label className="mb-1.5 block text-sm font-medium text-gray-900">
          내용
        </label>
        <textarea
          value={content}
          onChange={(e) => {
            setContent(e.target.value);
            setErrors((prev) => ({ ...prev, content: "" }));
          }}
          placeholder="여행 경험을 자세히 공유해주세요 (최소 20자)"
          rows={6}
          className="w-full resize-none rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-700 outline-none placeholder:text-gray-400 focus:border-gray-400"
        />
        <div className="mt-1 flex items-center justify-between">
          {errors.content ? (
            <p className="text-xs text-red-500">{errors.content}</p>
          ) : (
            <span />
          )}
          <span className="text-xs text-gray-400">
            {content.length}자
          </span>
        </div>
      </div>

      {/* Tags */}
      <div>
        <label className="mb-1.5 block text-sm font-medium text-gray-900">
          태그 선택
        </label>
        <div className="flex flex-wrap gap-2">
          {AVAILABLE_TAGS.map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={() => toggleTag(tag)}
              className={cn(
                "rounded-full border px-3 py-1 text-xs font-medium transition-colors",
                selectedTags.includes(tag)
                  ? "border-gray-900 bg-gray-900 text-white"
                  : "border-gray-200 bg-white text-gray-600 hover:border-gray-300 hover:bg-gray-50"
              )}
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      {/* Submit */}
      <Button
        type="submit"
        size="lg"
        className="w-full bg-gray-900 text-white hover:bg-gray-800"
        disabled={isLoading}
      >
        {isLoading ? "등록 중..." : "리뷰 등록"}
      </Button>
    </form>
  );
}
