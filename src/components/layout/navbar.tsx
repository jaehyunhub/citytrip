"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";

const navItems = [
  { label: "홈", href: "/" },
  { label: "도시", href: "/cities" },
  { label: "리뷰", href: "/reviews" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-100 bg-white">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-1">
          <span className="text-xl font-bold tracking-widest text-gray-900">
            CITY<span className="font-light">TRIP</span>
          </span>
        </Link>

        {/* Desktop Menu */}
        <nav className="hidden md:flex items-center gap-1">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`px-4 py-2 text-sm font-medium transition-colors ${
                isActive(item.href)
                  ? "text-gray-900 font-semibold"
                  : "text-gray-500 hover:text-gray-900"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* CTA + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <Link href="/login" className="hidden sm:block">
            <Button
              variant="outline"
              size="sm"
              className="border-gray-200 bg-transparent text-gray-600 hover:bg-gray-50 hover:text-gray-900"
            >
              로그인
            </Button>
          </Link>
          <Link href="/register" className="hidden sm:block">
            <Button
              size="sm"
              className="bg-gray-900 text-white hover:bg-gray-700"
            >
              회원가입
            </Button>
          </Link>

          {/* Mobile Toggle */}
          <button
            className="md:hidden p-2 text-gray-600 hover:text-gray-900 transition-colors"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? "메뉴 닫기" : "메뉴 열기"}
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {isOpen && (
        <div className="md:hidden border-t border-gray-100 bg-white">
          <nav className="mx-auto max-w-7xl px-4 py-3 space-y-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className={`block px-3 py-2.5 rounded-md text-sm font-medium transition-colors ${
                  isActive(item.href)
                    ? "text-gray-900 bg-gray-50 font-semibold"
                    : "text-gray-500 hover:text-gray-900 hover:bg-gray-50"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <div className="border-t border-gray-100 pt-3 mt-2 flex gap-2">
              <Link href="/login" className="flex-1" onClick={() => setIsOpen(false)}>
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full border-gray-200 bg-transparent text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                >
                  로그인
                </Button>
              </Link>
              <Link href="/register" className="flex-1" onClick={() => setIsOpen(false)}>
                <Button
                  size="sm"
                  className="w-full bg-gray-900 text-white hover:bg-gray-700"
                >
                  회원가입
                </Button>
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
