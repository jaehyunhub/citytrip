import { Globe, Plane, Users, Star } from "lucide-react";
import { stats } from "@/lib/mock-data";
import { Separator } from "@/components/ui/separator";

const iconMap = {
  Globe: Globe,
  Plane: Plane,
  Users: Users,
  Star: Star,
};

export default function StatsBar() {
  return (
    <section className="bg-slate-900 border-y border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-0 divide-x divide-white/10">
          {stats.map((stat, index) => {
            const Icon = iconMap[stat.icon as keyof typeof iconMap];
            return (
              <div
                key={index}
                className="flex flex-col items-center justify-center gap-2 px-6 py-4 group"
              >
                <div className="flex items-center gap-2">
                  <Icon className="h-5 w-5 text-amber-400" />
                </div>
                <div className="text-2xl sm:text-3xl font-bold text-white">
                  {stat.value}
                </div>
                <div className="text-sm font-medium text-slate-300">
                  {stat.label}
                </div>
                <div className="text-xs text-slate-500 text-center hidden sm:block">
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
