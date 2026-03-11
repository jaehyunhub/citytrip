import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Building2 } from "lucide-react";
import type { CoworkingSpace } from "@/lib/types";

function CoworkingCard({ space }: { space: CoworkingSpace }) {
  return (
    <Card className="bg-white border-gray-100 shadow-sm hover:border-gray-300 transition-all">
      <CardContent className="p-5">
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-gray-50 rounded-lg">
              <Building2 className="h-5 w-5 text-gray-500" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">{space.name}</h3>
              <p className="text-sm text-gray-500">{space.price}</p>
            </div>
          </div>
          <div className="flex items-center gap-1">
            <span className="text-sm text-gray-600">★</span>
            <span className="text-sm font-semibold text-gray-700">
              {space.rating}
            </span>
          </div>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {space.features.map((feature) => (
            <Badge
              key={feature}
              variant="secondary"
              className="bg-gray-50 text-gray-500 text-xs"
            >
              {feature}
            </Badge>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

export default function CoworkingList({
  spaces,
}: {
  spaces: CoworkingSpace[];
}) {
  return (
    <div>
      <h2 className="text-xl font-bold text-gray-900 mb-4">
        코워킹 스페이스
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {spaces.map((space) => (
          <CoworkingCard key={space.name} space={space} />
        ))}
      </div>
    </div>
  );
}
