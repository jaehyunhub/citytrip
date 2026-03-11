"use client";

import { useRef, useEffect, useState } from "react";
import { Globe, Plane, Users, Star } from "lucide-react";
import { stats } from "@/lib/mock-data";

const iconMap = {
  Globe: Globe,
  Plane: Plane,
  Users: Users,
  Star: Star,
};

function parseStatValue(value: string): {
  target: number;
  prefix: string;
  suffix: string;
  decimals: number;
  useCommas: boolean;
  useMan: boolean;
} {
  // "52만+" → 520000, suffix "+"
  // "1,200+" → 1200, suffix "+"
  // "340+" → 340, suffix "+"
  // "4.9" → 4.9
  let prefix = "";
  let suffix = "";
  let useMan = false;

  let cleaned = value;

  // Extract trailing suffix like "+"
  if (cleaned.endsWith("+")) {
    suffix = "+";
    cleaned = cleaned.slice(0, -1);
  }

  // Handle 만 (10,000)
  if (cleaned.includes("만")) {
    useMan = true;
    cleaned = cleaned.replace("만", "");
    const num = parseFloat(cleaned);
    const decimals = cleaned.includes(".") ? cleaned.split(".")[1].length : 0;
    return { target: num, prefix, suffix, decimals, useCommas: false, useMan: true };
  }

  // Remove commas for parsing
  cleaned = cleaned.replace(/,/g, "");
  const num = parseFloat(cleaned);
  const decimals = cleaned.includes(".") ? cleaned.split(".")[1].length : 0;
  const useCommas = value.includes(",");

  return { target: num, prefix, suffix, decimals, useCommas, useMan };
}

function formatAnimatedValue(
  current: number,
  opts: { decimals: number; useCommas: boolean; useMan: boolean; suffix: string }
): string {
  let formatted: string;

  if (opts.useMan) {
    formatted = opts.decimals > 0
      ? current.toFixed(opts.decimals)
      : Math.round(current).toString();
    formatted += "만";
  } else if (opts.decimals > 0) {
    formatted = current.toFixed(opts.decimals);
  } else {
    const rounded = Math.round(current);
    if (opts.useCommas) {
      formatted = rounded.toLocaleString();
    } else {
      formatted = rounded.toString();
    }
  }

  return formatted + opts.suffix;
}

function easeOutQuad(t: number): number {
  return t * (2 - t);
}

export default function StatsBar() {
  const sectionRef = useRef<HTMLElement>(null);
  const hasAnimated = useRef(false);
  const [animatedValues, setAnimatedValues] = useState<string[]>(
    stats.map((s) => s.value)
  );
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          setIsVisible(true);

          const parsed = stats.map((s) => parseStatValue(s.value));
          const duration = 2000;
          let startTime: number | null = null;

          function animate(timestamp: number) {
            if (!startTime) startTime = timestamp;
            const elapsed = timestamp - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const easedProgress = easeOutQuad(progress);

            const newValues = parsed.map((p) => {
              const current = easedProgress * p.target;
              return formatAnimatedValue(current, p);
            });

            setAnimatedValues(newValues);

            if (progress < 1) {
              requestAnimationFrame(animate);
            }
          }

          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="bg-gray-50 border-y border-gray-100">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-0 divide-x divide-gray-100">
          {stats.map((stat, index) => {
            const Icon = iconMap[stat.icon as keyof typeof iconMap];
            return (
              <div
                key={index}
                className="flex flex-col items-center justify-center gap-2 px-6 py-4"
              >
                <div className="flex items-center gap-2">
                  <Icon className="h-5 w-5 text-gray-400" />
                </div>
                <div className="text-2xl sm:text-3xl font-bold text-gray-900">
                  {animatedValues[index]}
                </div>
                <div className="text-sm font-medium text-gray-500">
                  {stat.label}
                </div>
                <div className="text-xs text-gray-300 text-center hidden sm:block">
                  {stat.description}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
