import Link from "next/link";
import { redirect } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { createClient } from "@/lib/supabase/server";

export default async function RegisterPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; success?: string }>;
}) {
  const { error, success } = await searchParams;

  async function register(formData: FormData) {
    "use server";
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;
    const passwordConfirm = formData.get("password-confirm") as string;

    if (password !== passwordConfirm) {
      redirect("/register?error=" + encodeURIComponent("비밀번호가 일치하지 않습니다."));
    }

    const supabase = await createClient();
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        emailRedirectTo: `${process.env.NEXT_PUBLIC_SUPABASE_URL}/auth/callback`,
      },
    });

    if (error) {
      redirect("/register?error=" + encodeURIComponent(error.message));
    }

    redirect("/register?success=1");
  }

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-white flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-sm">
        {/* Logo */}
        <div className="mb-10 text-center">
          <Link href="/" className="inline-flex items-center gap-1">
            <span className="text-2xl font-bold tracking-widest text-gray-900">
              CITY<span className="font-light">TRIP</span>
            </span>
          </Link>
        </div>

        {/* Heading */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900">회원가입</h1>
          <p className="mt-1 text-sm text-gray-400">
            무료로 가입하고 세계를 탐험하세요
          </p>
        </div>

        {/* Success Message */}
        {success && (
          <div className="mb-4 rounded border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
            가입 완료! 이메일을 확인하여 계정을 인증해주세요.
          </div>
        )}

        {/* Error Message */}
        {error && (
          <div className="mb-4 rounded border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
            {decodeURIComponent(error)}
          </div>
        )}

        {/* Form */}
        <form action={register} className="space-y-4">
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
            <Input
              id="password"
              name="password"
              type="password"
              placeholder="8자 이상 입력하세요"
              required
              minLength={8}
              className="h-11 bg-white border-gray-200 text-gray-900 placeholder:text-gray-300 focus:border-gray-400"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-sm font-medium text-gray-700" htmlFor="password-confirm">
              비밀번호 확인
            </label>
            <Input
              id="password-confirm"
              name="password-confirm"
              type="password"
              placeholder="비밀번호를 다시 입력하세요"
              required
              className="h-11 bg-white border-gray-200 text-gray-900 placeholder:text-gray-300 focus:border-gray-400"
            />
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

          <Button
            type="submit"
            className="w-full h-11 bg-gray-900 text-white hover:bg-gray-700 font-medium"
          >
            가입하기
          </Button>
        </form>

        {/* Login link */}
        <p className="mt-8 text-center text-sm text-gray-400">
          이미 계정이 있으신가요?{" "}
          <Link href="/login" className="font-medium text-gray-900 hover:text-gray-600 transition-colors">
            로그인
          </Link>
        </p>
      </div>
    </div>
  );
}
