import Link from "next/link";
import { redirect } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { createClient } from "@/lib/supabase/server";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;

  async function login(formData: FormData) {
    "use server";
    const supabase = await createClient();

    const { error } = await supabase.auth.signInWithPassword({
      email: formData.get("email") as string,
      password: formData.get("password") as string,
    });

    if (error) {
      redirect("/login?error=" + encodeURIComponent(error.message));
    }

    redirect("/");
  }

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-white flex items-center justify-center px-4">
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
          <h1 className="text-2xl font-bold text-gray-900">로그인</h1>
          <p className="mt-1 text-sm text-gray-400">
            계정에 로그인하여 여행을 시작하세요
          </p>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-4 rounded border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
            {error === "auth_callback_failed"
              ? "인증에 실패했습니다. 다시 시도해주세요."
              : decodeURIComponent(error)}
          </div>
        )}

        {/* Form */}
        <form action={login} className="space-y-4">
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
            <Input
              id="password"
              name="password"
              type="password"
              placeholder="••••••••"
              required
              className="h-11 bg-white border-gray-200 text-gray-900 placeholder:text-gray-300 focus:border-gray-400"
            />
          </div>

          <Button
            type="submit"
            className="w-full h-11 bg-gray-900 text-white hover:bg-gray-700 font-medium"
          >
            로그인
          </Button>
        </form>

        {/* Sign up link */}
        <p className="mt-8 text-center text-sm text-gray-400">
          아직 계정이 없으신가요?{" "}
          <Link href="/register" className="font-medium text-gray-900 hover:text-gray-600 transition-colors">
            회원가입
          </Link>
        </p>
      </div>
    </div>
  );
}
