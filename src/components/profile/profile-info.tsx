"use client";

import { useState } from "react";
import { useAuth } from "@/lib/auth-context";
import { useToast } from "@/lib/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { User, Mail, Calendar, Pencil, LogOut } from "lucide-react";

export default function ProfileInfo() {
  const { user, logout } = useAuth();
  const { toast } = useToast();
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(user?.name ?? "");

  if (!user) return null;

  const handleSave = () => {
    setIsEditing(false);
    toast({
      title: "프로필 업데이트",
      description: "이름이 성공적으로 변경되었습니다.",
      variant: "success",
    });
  };

  return (
    <div className="space-y-8">
      {/* Avatar + Name */}
      <div className="flex items-center gap-6">
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-gray-100 text-2xl font-bold text-gray-500">
          {user.avatar}
        </div>
        <div>
          <h2 className="text-xl font-bold text-gray-900">{user.name}</h2>
          <p className="text-sm text-gray-400">{user.email}</p>
        </div>
      </div>

      {/* Info Fields */}
      <div className="space-y-5">
        {/* Name field */}
        <div className="space-y-1.5">
          <label className="flex items-center gap-2 text-sm font-medium text-gray-500">
            <User className="h-4 w-4 text-gray-300" />
            이름
          </label>
          {isEditing ? (
            <div className="flex items-center gap-3">
              <Input
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="max-w-xs"
              />
              <Button
                onClick={handleSave}
                size="sm"
                className="bg-gray-900 text-white hover:bg-gray-800"
              >
                저장
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  setIsEditing(false);
                  setName(user.name);
                }}
                className="text-gray-400 hover:text-gray-600"
              >
                취소
              </Button>
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <span className="text-gray-900">{user.name}</span>
              <button
                onClick={() => setIsEditing(true)}
                className="text-gray-300 hover:text-gray-500 transition-colors"
              >
                <Pencil className="h-3.5 w-3.5" />
              </button>
            </div>
          )}
        </div>

        {/* Email field */}
        <div className="space-y-1.5">
          <label className="flex items-center gap-2 text-sm font-medium text-gray-500">
            <Mail className="h-4 w-4 text-gray-300" />
            이메일
          </label>
          <p className="text-gray-900">{user.email}</p>
        </div>

        {/* Join date field */}
        <div className="space-y-1.5">
          <label className="flex items-center gap-2 text-sm font-medium text-gray-500">
            <Calendar className="h-4 w-4 text-gray-300" />
            가입일
          </label>
          <p className="text-gray-900">{user.joinDate}</p>
        </div>
      </div>

      {/* Logout */}
      <div className="pt-6 border-t border-gray-100">
        <Button
          variant="outline"
          onClick={logout}
          className="border-gray-200 text-gray-500 hover:bg-gray-50 hover:text-gray-900"
        >
          <LogOut className="mr-2 h-4 w-4" />
          로그아웃
        </Button>
      </div>
    </div>
  );
}
