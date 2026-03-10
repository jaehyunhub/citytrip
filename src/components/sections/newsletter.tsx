"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Mail, Shield } from "lucide-react";

export default function Newsletter() {
  return (
    <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 border-y border-white/10 py-16 sm:py-24">
      <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8 text-center">
        {/* Icon */}
        <div className="mb-6 flex justify-center">
          <div className="rounded-full bg-amber-500/20 p-4 ring-1 ring-amber-500/30">
            <Mail className="h-7 w-7 text-amber-400" />
          </div>
        </div>

        {/* Headline */}
        <h2 className="text-3xl sm:text-4xl font-bold text-white mb-3">
          새로운 도시와 여행 정보를
          <br />
          <span className="text-amber-400">받아보세요!</span>
        </h2>
        <p className="text-slate-400 mb-8">
          매주 엄선된 도시 정보와 디지털 노마드 팁을 이메일로 전달드립니다.
        </p>

        {/* Form */}
        <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
          <div className="relative flex-1">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <Input
              type="email"
              placeholder="이메일 주소를 입력하세요"
              className="pl-10 h-12 bg-white/10 border-white/20 text-white placeholder:text-slate-500 focus:border-amber-400 focus:ring-amber-400/20"
            />
          </div>
          <Button className="h-12 px-7 bg-amber-500 text-slate-900 hover:bg-amber-400 font-semibold shrink-0">
            구독하기
          </Button>
        </div>

        {/* Trust message */}
        <p className="mt-4 flex items-center justify-center gap-1.5 text-xs text-slate-500">
          <Shield className="h-3.5 w-3.5" />
          스팸 없음. 언제든지 구독 취소 가능.
        </p>
      </div>
    </section>
  );
}
