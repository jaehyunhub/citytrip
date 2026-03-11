import Link from "next/link";
import { Globe, Github, Twitter } from "lucide-react";
import { Separator } from "@/components/ui/separator";

export default function Footer() {
  const links = [
    { label: "회사소개", href: "/about" },
    { label: "이용약관", href: "/terms" },
    { label: "개인정보처리방침", href: "/privacy" },
    { label: "고객센터", href: "/support" },
  ];

  return (
    <footer className="bg-white border-t border-gray-100">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Col 1: Logo + Description */}
          <div>
            <Link href="/" className="flex items-center gap-1">
              <span className="text-lg font-bold tracking-widest text-gray-900">
                CITY<span className="font-light">TRIP</span>
              </span>
            </Link>
            <p className="mt-3 text-sm text-gray-400 leading-relaxed">
              디지털 노마드를 위한 도시 정보 플랫폼.
              <br />
              세계의 모든 도시를 한눈에 비교하세요.
            </p>
          </div>

          {/* Col 2: Links */}
          <div>
            <h4 className="text-sm font-semibold text-gray-900 mb-3">바로가기</h4>
            <nav className="flex flex-col gap-2">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm text-gray-400 hover:text-gray-700 transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Col 3: Social + Language */}
          <div>
            <h4 className="text-sm font-semibold text-gray-900 mb-3">소셜</h4>
            <div className="flex items-center gap-3 mb-4">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-md border border-gray-100 text-gray-400 hover:text-gray-700 hover:border-gray-200 transition-colors"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-md border border-gray-100 text-gray-400 hover:text-gray-700 hover:border-gray-200 transition-colors"
              >
                <Twitter className="h-4 w-4" />
              </a>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-400 hover:text-gray-700 transition-colors cursor-pointer">
              <Globe className="h-4 w-4" />
              <span>한국어</span>
              <span>&#9660;</span>
            </div>
          </div>
        </div>

        <Separator className="my-6 bg-gray-100" />

        <p className="text-center text-xs text-gray-300">
          &copy; 2026 CityTrip. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
