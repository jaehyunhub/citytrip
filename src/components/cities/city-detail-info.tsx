import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  DollarSign,
  Wifi,
  Shield,
  Calendar,
  Star,
  Thermometer,
} from "lucide-react";
import type { City } from "@/lib/types";

function InfoCard({
  icon: Icon,
  label,
  value,
  sub,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
  sub?: string;
}) {
  return (
    <Card className="bg-white border-gray-100 shadow-sm">
      <CardContent className="p-4">
        <div className="flex items-start gap-3">
          <div className="p-2 bg-gray-50 rounded-lg">
            <Icon className="h-5 w-5 text-gray-500" />
          </div>
          <div>
            <p className="text-xs text-gray-400 mb-1">{label}</p>
            <p className="font-semibold text-gray-900">{value}</p>
            {sub && <p className="text-xs text-gray-400 mt-0.5">{sub}</p>}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export default function CityDetailInfo({ city }: { city: City }) {
  return (
    <div className="space-y-10">
      {/* Description */}
      <div>
        <h2 className="text-xl font-bold text-gray-900 mb-4">개요</h2>
        <p className="text-gray-600 leading-relaxed">{city.description}</p>
      </div>

      {/* Monthly Cost Breakdown */}
      <div>
        <h2 className="text-xl font-bold text-gray-900 mb-4">
          월간 생활비
        </h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <InfoCard
            icon={DollarSign}
            label="총 비용"
            value={city.monthlyCost.total}
            sub="월 평균"
          />
          <InfoCard
            icon={DollarSign}
            label="주거비"
            value={city.monthlyCost.rent}
            sub="원룸 기준"
          />
          <InfoCard
            icon={DollarSign}
            label="식비"
            value={city.monthlyCost.food}
            sub="외식 포함"
          />
          <InfoCard
            icon={DollarSign}
            label="교통비"
            value={city.monthlyCost.transport}
            sub="대중교통"
          />
        </div>
      </div>

      {/* Practical Info */}
      <div>
        <h2 className="text-xl font-bold text-gray-900 mb-4">
          실용 정보
        </h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <InfoCard
            icon={Wifi}
            label="인터넷 속도"
            value={city.internetSpeed}
            sub="평균 다운로드"
          />
          <InfoCard
            icon={Shield}
            label="안전도"
            value={city.safety}
          />
          <InfoCard
            icon={Calendar}
            label="비자"
            value={city.visa}
          />
          <InfoCard
            icon={Thermometer}
            label="현재 날씨"
            value={`${city.weatherIcon} ${city.temperature}`}
            sub={city.weather}
          />
        </div>
      </div>

      {/* Highlights */}
      <div>
        <h2 className="text-xl font-bold text-gray-900 mb-4">
          하이라이트
        </h2>
        <div className="space-y-3">
          {city.highlights.map((highlight, index) => (
            <div
              key={index}
              className="flex items-start gap-3 text-gray-600"
            >
              <Star className="h-4 w-4 text-gray-400 mt-0.5 shrink-0" />
              <span>{highlight}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Best Months */}
      <div>
        <h2 className="text-xl font-bold text-gray-900 mb-4">
          방문 추천 시기
        </h2>
        <div className="flex flex-wrap gap-2">
          {city.bestMonths.map((month) => (
            <Badge
              key={month}
              variant="secondary"
              className="bg-gray-100 text-gray-600 px-3 py-1"
            >
              <Calendar className="h-3 w-3 mr-1.5" />
              {month}
            </Badge>
          ))}
        </div>
      </div>
    </div>
  );
}
