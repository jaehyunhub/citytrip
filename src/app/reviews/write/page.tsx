"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/lib/auth-context";
import { useReviews } from "@/lib/reviews-context";
import { ReviewForm } from "@/components/reviews/review-form";
import { useToast } from "@/lib/use-toast";

// Inline city list for the form (to avoid depending on mock-cities file being ready)
const CITIES = [
  { name: "도쿄", slug: "tokyo", country: "일본", flag: "🇯🇵", cityFlag: "🗼" },
  { name: "파리", slug: "paris", country: "프랑스", flag: "🇫🇷", cityFlag: "🗼" },
  { name: "바르셀로나", slug: "barcelona", country: "스페인", flag: "🇪🇸", cityFlag: "🏖️" },
  { name: "뉴욕", slug: "new-york", country: "미국", flag: "🇺🇸", cityFlag: "🗽" },
  { name: "서울", slug: "seoul", country: "한국", flag: "🇰🇷", cityFlag: "🏯" },
  { name: "방콕", slug: "bangkok", country: "태국", flag: "🇹🇭", cityFlag: "🛕" },
  { name: "런던", slug: "london", country: "영국", flag: "🇬🇧", cityFlag: "🎡" },
  { name: "베를린", slug: "berlin", country: "독일", flag: "🇩🇪", cityFlag: "🏛️" },
  { name: "리스본", slug: "lisbon", country: "포르투갈", flag: "🇵🇹", cityFlag: "🚃" },
  { name: "시드니", slug: "sydney", country: "호주", flag: "🇦🇺", cityFlag: "🏄" },
  { name: "로마", slug: "rome", country: "이탈리아", flag: "🇮🇹", cityFlag: "🏛️" },
  { name: "프라하", slug: "prague", country: "체코", flag: "🇨🇿", cityFlag: "🏰" },
  { name: "암스테르담", slug: "amsterdam", country: "네덜란드", flag: "🇳🇱", cityFlag: "🚲" },
  { name: "싱가포르", slug: "singapore", country: "싱가포르", flag: "🇸🇬", cityFlag: "🏙️" },
  { name: "오사카", slug: "osaka", country: "일본", flag: "🇯🇵", cityFlag: "🏯" },
];

export default function ReviewWritePage() {
  const router = useRouter();
  const { isLoggedIn } = useAuth();
  const { addReview } = useReviews();
  const { toast } = useToast();

  useEffect(() => {
    document.title = "리뷰 작성 | CityTrip";
  }, []);

  useEffect(() => {
    if (!isLoggedIn) {
      router.replace("/login?redirect=/reviews/write");
    }
  }, [isLoggedIn, router]);

  if (!isLoggedIn) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-white">
        <p className="text-sm text-gray-400">로그인 페이지로 이동 중...</p>
      </div>
    );
  }

  const handleSubmit = (review: Parameters<typeof addReview>[0]) => {
    addReview(review);
    toast({
      title: "리뷰가 등록되었습니다!",
      description: "작성하신 리뷰가 성공적으로 등록되었습니다.",
    });
    router.push("/reviews");
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="mx-auto max-w-xl px-4 py-12">
        {/* Back Button */}
        <Link href="/reviews">
          <Button variant="ghost" size="sm" className="mb-6 gap-1 text-gray-500">
            <ChevronLeft className="size-4" />
            리뷰 목록으로
          </Button>
        </Link>

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900">리뷰 작성</h1>
          <p className="mt-1 text-sm text-gray-500">
            여행 경험을 다른 여행자들과 공유해주세요
          </p>
        </div>

        {/* Form */}
        <ReviewForm onSubmit={handleSubmit} cities={CITIES} />
      </div>
    </div>
  );
}
