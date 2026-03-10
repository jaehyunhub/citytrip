import Link from "next/link";
import { Button } from "@/components/ui/button";
import { MapPin } from "lucide-react";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-slate-900/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <MapPin className="h-5 w-5 text-amber-400 group-hover:text-amber-300 transition-colors" />
          <span className="text-xl font-bold tracking-wider text-white">
            CITY<span className="text-amber-400">TRIP</span>
          </span>
        </Link>

        {/* Desktop Menu */}
        <nav className="hidden md:flex items-center gap-1">
          {[
            { label: "홈", href: "/" },
            { label: "도시", href: "/cities" },
            { label: "여행", href: "/travel" },
            { label: "리뷰", href: "/reviews" },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-md px-3 py-2 text-sm font-medium text-slate-300 hover:bg-white/10 hover:text-white transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* CTA */}
        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            size="sm"
            className="border-white/20 bg-transparent text-white hover:bg-white/10 hover:text-white hidden sm:flex"
          >
            로그인
          </Button>
          <Button
            size="sm"
            className="bg-amber-500 text-slate-900 hover:bg-amber-400 font-semibold"
          >
            시작하기
          </Button>
        </div>
      </div>
    </header>
  );
}
