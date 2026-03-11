import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import LoginForm from "@/components/auth/login-form";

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

        <LoginForm action={login} error={error} />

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
