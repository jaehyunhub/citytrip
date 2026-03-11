"use client";

import { useState } from "react";
import { useFormStatus } from "react-dom";
import Link from "next/link";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const errorMessages: Record<string, string> = {
  "Invalid login credentials": "이메일 또는 비밀번호가 올바르지 않습니다",
  "Email not confirmed": "이메일 인증이 필요합니다",
  "auth_callback_failed": "인증에 실패했습니다. 다시 시도해주세요.",
};

function mapError(error: string): string {
  const decoded = decodeURIComponent(error);
  return errorMessages[decoded] ?? errorMessages[error] ?? decoded;
}

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button
      type="submit"
      disabled={pending}
      className="w-full h-11 bg-gray-900 text-white hover:bg-gray-700 font-medium disabled:opacity-70"
    >
      {pending ? (
        <span className="flex items-center gap-2">
          <Loader2 className="h-4 w-4 animate-spin" />
          로그인 중...
        </span>
      ) : (
        "로그인"
      )}
    </Button>
  );
}

interface LoginFormProps {
  action: (formData: FormData) => Promise<void>;
  error?: string;
}

export default function LoginForm({ action, error }: LoginFormProps) {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <>
      {error && (
        <div className="mb-4 rounded border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
          {mapError(error)}
        </div>
      )}

      <form action={action} className="space-y-4">
        <div className="space-y-1.5">
          <label className="text-sm font-medium text-gray-700" htmlFor="email">
            이메일
          </label>
          <Input
            id="email"
            name="email"
            type="email"
            placeholder="hello@example.com"
            required
            className="h-11 bg-white border-gray-200 text-gray-900 placeholder:text-gray-300 focus:border-gray-400"
          />
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <label className="text-sm font-medium text-gray-700" htmlFor="password">
              비밀번호
            </label>
            <Link href="#" className="text-xs text-gray-400 hover:text-gray-700 transition-colors">
              비밀번호를 잊으셨나요?
            </Link>
          </div>
          <div className="relative">
            <Input
              id="password"
              name="password"
              type={showPassword ? "text" : "password"}
              placeholder="••••••••"
              required
              className="h-11 bg-white border-gray-200 text-gray-900 placeholder:text-gray-300 focus:border-gray-400 pr-10"
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
              aria-label={showPassword ? "비밀번호 숨기기" : "비밀번호 표시"}
            >
              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
        </div>

        <SubmitButton />
      </form>
    </>
  );
}
