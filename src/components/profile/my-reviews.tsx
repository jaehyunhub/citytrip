"use client";

import { useState } from "react";
import { useAuth } from "@/lib/auth-context";
import { useToast } from "@/lib/use-toast";
import { Star, Trash2, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import ConfirmModal from "@/components/ui/confirm-modal";
import { reviews as staticReviews } from "@/lib/mock-data";

interface ReviewData {
  id: number;
  author: string;
  city: string;
  country: string;
  flag?: string;
  cityFlag?: string;
  rating: number;
  date: string;
  title: string;
  content: string;
  tags: string[];
}

export default function MyReviews() {
  const { user } = useAuth();
  const { toast } = useToast();
  const [deletingId, setDeletingId] = useState<number | null>(null);
  const [deletedIds, setDeletedIds] = useState<number[]>([]);

  const reviewsList: ReviewData[] = staticReviews as ReviewData[];

  const myReviews = reviewsList
    .filter((review) => review.author === user?.name)
    .filter((review) => !deletedIds.includes(review.id));

  const handleDelete = (id: number) => {
    setDeletedIds((prev) => [...prev, id]);
    toast({
      title: "리뷰 삭제",
      description: "리뷰가 성공적으로 삭제되었습니다.",
      variant: "success",
    });
  };

  if (myReviews.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gray-50">
          <Star className="h-7 w-7 text-gray-300" />
        </div>
        <h3 className="text-lg font-semibold text-gray-900 mb-2">
          작성한 리뷰가 없습니다
        </h3>
        <p className="text-sm text-gray-400 max-w-sm">
          도시를 방문하고 첫 리뷰를 남겨보세요!
        </p>
      </div>
    );
  }

  return (
    <>
      <div className="space-y-4">
        {myReviews.map((review) => (
          <Card
            key={review.id}
            className="bg-white border-gray-100 shadow-sm"
          >
            <CardContent className="p-5">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <MapPin className="h-3.5 w-3.5 text-gray-300" />
                    <span className="text-sm text-gray-500">
                      {review.city}, {review.country}{" "}
                      {review.flag || review.cityFlag}
                    </span>
                  </div>
                  <h3 className="font-bold text-gray-900">{review.title}</h3>
                </div>
                <Button
                  variant="ghost"
                  size="icon-sm"
                  onClick={() => setDeletingId(review.id)}
                  className="text-gray-300 hover:text-red-500"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>

              {/* Rating */}
              <div className="flex items-center gap-1 mb-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <span
                    key={star}
                    className={`text-sm ${
                      star <= review.rating
                        ? "text-gray-600"
                        : "text-gray-200"
                    }`}
                  >
                    ★
                  </span>
                ))}
                <span className="ml-2 text-xs text-gray-400">
                  {review.date}
                </span>
              </div>

              <p className="text-sm text-gray-600 leading-relaxed mb-3">
                {review.content}
              </p>

              {review.tags && review.tags.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                  {review.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-gray-50 px-2 py-0.5 text-xs text-gray-500"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      <ConfirmModal
        isOpen={deletingId !== null}
        onClose={() => setDeletingId(null)}
        onConfirm={() => {
          if (deletingId !== null) {
            handleDelete(deletingId);
          }
        }}
        title="리뷰 삭제"
        message="이 리뷰를 정말 삭제하시겠습니까? 삭제된 리뷰는 복구할 수 없습니다."
      />
    </>
  );
}
