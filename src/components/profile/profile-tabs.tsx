"use client";

import { cn } from "@/lib/utils";

const tabs = [
  { key: "info", label: "내 정보" },
  { key: "favorites", label: "찜한 도시" },
  { key: "reviews", label: "내 리뷰" },
] as const;

export type ProfileTab = (typeof tabs)[number]["key"];

interface ProfileTabsProps {
  activeTab: ProfileTab;
  onTabChange: (tab: ProfileTab) => void;
}

export default function ProfileTabs({ activeTab, onTabChange }: ProfileTabsProps) {
  return (
    <div className="border-b border-gray-100">
      <nav className="flex gap-8">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => onTabChange(tab.key)}
            className={cn(
              "pb-3 text-sm font-medium transition-colors relative",
              activeTab === tab.key
                ? "text-gray-900 border-b-2 border-gray-900"
                : "text-gray-400 hover:text-gray-600"
            )}
          >
            {tab.label}
          </button>
        ))}
      </nav>
    </div>
  );
}
