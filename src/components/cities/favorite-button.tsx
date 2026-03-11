"use client";

import { Heart } from "lucide-react";
import { useFavorites } from "@/lib/favorites-context";
import { cn } from "@/lib/utils";

export default function FavoriteButton({ slug }: { slug: string }) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const favorited = isFavorite(slug);

  return (
    <button
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggleFavorite(slug);
      }}
      className={cn(
        "inline-flex items-center justify-center rounded-full p-2 transition-all duration-200",
        "hover:scale-110 active:scale-95",
        favorited
          ? "text-red-500 hover:text-red-600"
          : "text-gray-300 hover:text-gray-500"
      )}
      aria-label={favorited ? "찜 해제" : "찜하기"}
    >
      <Heart
        className={cn("h-5 w-5 transition-all", favorited && "fill-current")}
      />
    </button>
  );
}
