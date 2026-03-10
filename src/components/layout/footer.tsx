import Link from "next/link";
import { MapPin, Globe } from "lucide-react";
import { Separator } from "@/components/ui/separator";

export default function Footer() {
  const links = [
    { label: "회사소개", href: "/about" },
    { label: "이용약관", href: "/terms" },
    { label: "개인정보처리방침", href: "/privacy" },
    { label: "고객센터", href: "/support" },
  ];

  return (
    <footer className="bg-slate-900 border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <MapPin className="h-5 w-5 text-amber-400" />
            <span className="text-lg font-bold tracking-wider text-white">
              CITY<span className="text-amber-400">TRIP</span>
            </span>
          </Link>

          {/* Links */}
          <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {links.map((link, index) => (
              <span key={link.href} className="flex items-center gap-6">
                <Link
                  href={link.href}
                  className="text-sm text-slate-400 hover:text-white transition-colors"
                >
                  {link.label}
                </Link>
                {index < links.length - 1 && (
                  <span className="text-slate-700">|</span>
                )}
              </span>
            ))}
          </nav>

          {/* Language Selector */}
          <div className="flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors cursor-pointer">
            <Globe className="h-4 w-4" />
            <span>한국어</span>
            <span>▼</span>
          </div>
        </div>

        <Separator className="my-6 bg-white/10" />

        <p className="text-center text-xs text-slate-500">
          © 2025 CityTrip. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
