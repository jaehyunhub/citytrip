"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Mail, Shield, Loader2 } from "lucide-react";
import { useToast } from "@/lib/use-toast";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!EMAIL_REGEX.test(email)) {
      setError("올바른 이메일 주소를 입력해주세요.");
      return;
    }

    setLoading(true);
    setTimeout(() => {
      toast({
        title: "구독이 완료되었습니다!",
        description: "매주 엄선된 도시 정보를 보내드릴게요.",
        variant: "success",
      });
      setEmail("");
      setLoading(false);
    }, 500);
  };

  return (
    <section className="bg-gray-50 border-y border-gray-100 py-16 sm:py-24">
      <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8 text-center">
        {/* Icon */}
        <div className="mb-6 flex justify-center">
          <div className="rounded-none bg-white p-4 border border-gray-200">
            <Mail className="h-7 w-7 text-gray-400" />
          </div>
        </div>

        {/* Headline */}
        <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">
          새로운 도시와 여행 정보를
          <br />
          <span className="font-light text-gray-400">받아보세요.</span>
        </h2>
        <p className="text-gray-400 mb-8">
          매주 엄선된 도시 정보와 디지털 노마드 팁을 이메일로 전달드립니다.
        </p>

        {/* Form */}
        <form onSubmit={handleSubmit}>
          <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <div className="relative flex-1">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-300" />
              <Input
                type="email"
                placeholder="이메일 주소를 입력하세요"
                className="pl-10 h-12 bg-white border-gray-200 text-gray-900 placeholder:text-gray-300 focus:border-gray-400"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (error) setError("");
                }}
                disabled={loading}
              />
            </div>
            <Button
              type="submit"
              className="h-12 px-7 bg-gray-900 text-white hover:bg-gray-700 font-medium shrink-0"
              disabled={loading}
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin mr-2" />
                  처리 중...
                </>
              ) : (
                "구독하기"
              )}
            </Button>
          </div>

          {/* Error message */}
          {error && (
            <p className="mt-2 text-sm text-red-500">{error}</p>
          )}
        </form>

        {/* Trust message */}
        <p className="mt-4 flex items-center justify-center gap-1.5 text-xs text-gray-300">
          <Shield className="h-3.5 w-3.5" />
          스팸 없음. 언제든지 구독 취소 가능.
        </p>
      </div>
    </section>
  );
}
