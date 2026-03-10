import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";

const SKYLINE = `
        |  |                                               |  |
   _    |  |   _   _     ___|¯|___   _   _    _    _   _  |  |  _
  | |___| _|  | | | |   |   | |   | | | | |  | |__| | | | |  | | |
  | |___|  |__|¯| | |___|  [=|=]  |_| |_| |__|      |_| |_|  |_| |__
__|¯|   |¯|  [=] [=]   [=][ | ][ ][=][=][=][ |_____| ][=][¯][ ][¯|  |
  | |   | |  [ ] [ ]   [ ][ | ][ ][ ][ ][ ][ |     | ][ ][ ][ ][ |  |
  |_|   |_|__[_]_[_]___[_][_|_][_][_][_][_][_|_____|_][_][_][_][_|__|`;

const popularTags = ["#아시아", "#유럽", "#자유여행", "#노마드", "#한달살기"];

export default function HeroSection() {
  return (
    <section className="relative min-h-[90vh] overflow-hidden bg-slate-950 flex items-center">
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-950/60 to-slate-950" />

      {/* ASCII Skyline Background */}
      <div className="absolute inset-0 flex items-end justify-center overflow-hidden opacity-20 pointer-events-none">
        <pre className="font-mono text-[0.45rem] sm:text-[0.6rem] md:text-xs text-amber-400 leading-tight whitespace-pre pb-16 select-none">
          {SKYLINE}
        </pre>
      </div>

      {/* Grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-4xl w-full px-4 sm:px-6 lg:px-8 py-24 text-center">
        {/* Badge */}
        <div className="mb-6 inline-flex items-center gap-2">
          <Badge className="bg-amber-500/20 text-amber-400 border-amber-500/30 px-3 py-1">
            ✨ 디지털 노마드를 위한 도시 정보 플랫폼
          </Badge>
        </div>

        {/* Headline */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-4">
          세계의 모든 도시를,
          <br />
          <span className="text-amber-400">한눈에.</span>
        </h1>

        {/* Subheadline */}
        <p className="mt-6 text-lg sm:text-xl text-slate-400 max-w-xl mx-auto">
          당신의 다음 여행지를 지금 찾아보세요.
          <br className="hidden sm:block" />
          비용, 날씨, 비자, 코워킹 스페이스 정보를 한 번에.
        </p>

        {/* Search Bar */}
        <div className="mt-10 flex flex-col sm:flex-row gap-3 max-w-xl mx-auto">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <Input
              placeholder="도시 이름을 입력하세요... (예: 도쿄, 바르셀로나)"
              className="pl-10 h-12 bg-white/10 border-white/20 text-white placeholder:text-slate-500 focus:border-amber-400 focus:ring-amber-400/20"
            />
          </div>
          <Button className="h-12 px-8 bg-amber-500 text-slate-900 hover:bg-amber-400 font-semibold text-base">
            검색
          </Button>
        </div>

        {/* Popular Tags */}
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <span className="text-sm text-slate-500">인기 태그:</span>
          {popularTags.map((tag) => (
            <button
              key={tag}
              className="text-sm text-slate-400 hover:text-amber-400 transition-colors cursor-pointer"
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-slate-950 to-transparent" />
    </section>
  );
}
