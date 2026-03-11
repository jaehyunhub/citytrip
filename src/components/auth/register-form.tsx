"use client";

import { useState } from "react";
import { useFormStatus } from "react-dom";
import Link from "next/link";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import PasswordStrength from "@/components/auth/password-strength";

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
          가입 중...
        </span>
      ) : (
        "가입하기"
      )}
    </Button>
  );
}

interface RegisterFormProps {
  action: (formData: FormData) => Promise<void>;
  error?: string;
  success?: string;
}

export default function RegisterForm({ action, error, success }: RegisterFormProps) {
  const [password, setPassword] = useState("");
  const [passwordConfirm, setPasswordConfirm] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const passwordMismatch = passwordConfirm.length > 0 && password !== passwordConfirm;

  return (
    <>
      {success && (
        <div className="mb-4 rounded border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
          가입 완료! 이메일을 확인하여 계정을 인증해주세요.
        </div>
      )}

      {error && (
        <div className="mb-4 rounded border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
          {decodeURIComponent(error)}
        </div>
      )}

      <form action={action} className="space-y-4">
        <div className="space-y-1.5">
          <label className="text-sm font-medium text-gray-700" htmlFor="name">
            이름
          </label>
          <Input
            id="name"
            name="name"
            type="text"
            placeholder="홍길동"
            className="h-11 bg-white border-gray-200 text-gray-900 placeholder:text-gray-300 focus:border-gray-400"
          />
        </div>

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
          <label className="text-sm font-medium text-gray-700" htmlFor="password">
            비밀번호
          </label>
          <div className="relative">
            <Input
              id="password"
              name="password"
              type={showPassword ? "text" : "password"}
              placeholder="8자 이상 입력하세요"
              required
              minLength={8}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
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
          <PasswordStrength password={password} />
        </div>

        <div className="space-y-1.5">
          <label className="text-sm font-medium text-gray-700" htmlFor="password-confirm">
            비밀번호 확인
          </label>
          <div className="relative">
            <Input
              id="password-confirm"
              name="password-confirm"
              type={showConfirm ? "text" : "password"}
              placeholder="비밀번호를 다시 입력하세요"
              required
              value={passwordConfirm}
              onChange={(e) => setPasswordConfirm(e.target.value)}
              className={`h-11 bg-white border-gray-200 text-gray-900 placeholder:text-gray-300 focus:border-gray-400 pr-10 ${
                passwordMismatch ? "border-red-400 focus:border-red-400" : ""
              }`}
            />
            <button
              type="button"
              onClick={() => setShowConfirm((prev) => !prev)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
              aria-label={showConfirm ? "비밀번호 숨기기" : "비밀번호 표시"}
            >
              {showConfirm ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
          {passwordMismatch && (
            <p className="text-xs text-red-500">비밀번호가 일치하지 않습니다</p>
          )}
        </div>

        {/* Terms */}
        <div className="flex items-start gap-2 pt-1">
          <input
            id="terms"
            type="checkbox"
            required
            className="mt-0.5 h-4 w-4 rounded border-gray-300 accent-gray-900 cursor-pointer"
          />
          <label htmlFor="terms" className="text-xs text-gray-400 leading-relaxed cursor-pointer">
            <Link href="/terms" className="text-gray-600 hover:text-gray-900 underline underline-offset-2 transition-colors">
              이용약관
            </Link>
            {" "}및{" "}
            <Link href="/privacy" className="text-gray-600 hover:text-gray-900 underline underline-offset-2 transition-colors">
              개인정보처리방침
            </Link>
            에 동의합니다
          </label>
        </div>

        <SubmitButton />
      </form>
    </>
  );
}
