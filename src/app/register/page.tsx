import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import RegisterForm from "@/components/auth/register-form";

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

        <RegisterForm action={register} error={error} success={success} />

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
