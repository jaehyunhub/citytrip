"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth-context";
import ProfileTabs, { type ProfileTab } from "@/components/profile/profile-tabs";
import ProfileInfo from "@/components/profile/profile-info";
import FavoriteCities from "@/components/profile/favorite-cities";
import MyReviews from "@/components/profile/my-reviews";

export default function ProfilePage() {
  const { isLoggedIn, user } = useAuth();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<ProfileTab>("info");

  useEffect(() => {
    if (!isLoggedIn) {
      router.push("/login?redirect=/profile");
    }
  }, [isLoggedIn, router]);

  if (!isLoggedIn || !user) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <p className="text-gray-400">로딩 중...</p>
      </div>
    );
  }

  return (
    <div className="bg-white min-h-screen">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        {/* Page Header */}
        <div className="flex items-center gap-4 mb-8">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gray-100 text-lg font-bold text-gray-500">
            {user.avatar}
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{user.name}</h1>
            <p className="text-sm text-gray-400">마이페이지</p>
          </div>
        </div>

        {/* Tabs */}
        <ProfileTabs activeTab={activeTab} onTabChange={setActiveTab} />

        {/* Tab Content */}
        <div className="mt-8">
          {activeTab === "info" && <ProfileInfo />}
          {activeTab === "favorites" && <FavoriteCities />}
          {activeTab === "reviews" && <MyReviews />}
        </div>
      </div>
    </div>
  );
}
