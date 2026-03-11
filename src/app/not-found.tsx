import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Home, Search } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-white px-4 text-center">
      <p className="text-8xl font-bold tracking-tighter text-gray-900">404</p>
      <p className="mt-4 text-lg text-gray-400">페이지를 찾을 수 없습니다</p>
      <p className="mt-2 max-w-sm text-sm text-gray-400">
        요청하신 페이지가 존재하지 않거나 이동되었을 수 있습니다.
      </p>
      <div className="mt-8 flex gap-3">
        <Link href="/">
          <Button>
            <Home className="mr-2 h-4 w-4" />
            홈으로 돌아가기
          </Button>
        </Link>
        <Link href="/cities">
          <Button variant="outline">
            <Search className="mr-2 h-4 w-4" />
            도시 탐색하기
          </Button>
        </Link>
      </div>
    </div>
  );
}
