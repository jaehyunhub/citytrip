"use client";

import { ToastProvider } from "@/lib/use-toast";
import { AuthProvider } from "@/lib/auth-context";
import { ReviewsProvider } from "@/lib/reviews-context";
import { FavoritesProvider } from "@/lib/favorites-context";
import ToastContainer from "@/components/ui/toast";

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      <ReviewsProvider>
        <FavoritesProvider>
          <ToastProvider>
            {children}
            <ToastContainer />
          </ToastProvider>
        </FavoritesProvider>
      </ReviewsProvider>
    </AuthProvider>
  );
}
