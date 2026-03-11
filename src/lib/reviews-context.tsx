"use client";

import {
  createContext,
  useContext,
  useState,
  useCallback,
  type ReactNode,
} from "react";
import { useAuth } from "@/lib/auth-context";

export interface Review {
  id: number;
  author: string;
  username: string;
  avatar: string;
  city: string;
  citySlug: string;
  country: string;
  flag: string;
  cityFlag: string;
  rating: number;
  date: string;
  title: string;
  content: string;
  tags: string[];
  helpful: number;
}

const initialReviews: Review[] = [
  {
    id: 1,
    author: "박서준",
    username: "seojun_park",
    avatar: "SJ",
    city: "도쿄",
    citySlug: "tokyo",
    country: "일본",
    flag: "🇯🇵",
    cityFlag: "🗼",
    rating: 5,
    date: "2026.02.15",
    title: "도쿄는 언제 가도 좋은 도시",
    content:
      "도쿄는 전통과 현대가 공존하는 매력적인 도시입니다. 시부야의 활기찬 거리부터 아사쿠사의 고요한 사원까지, 다양한 매력을 느낄 수 있었습니다. 특히 음식이 정말 훌륭했고, 교통이 매우 편리해서 여행하기 좋았습니다. 다음에도 꼭 다시 방문하고 싶은 도시입니다.",
    tags: ["음식", "문화", "교통"],
    helpful: 24,
  },
  {
    id: 2,
    author: "김민지",
    username: "minji_kim",
    avatar: "MJ",
    city: "파리",
    citySlug: "paris",
    country: "프랑스",
    flag: "🇫🇷",
    cityFlag: "🗼",
    rating: 4,
    date: "2026.01.28",
    title: "로맨틱한 파리, 하지만 소매치기 주의",
    content:
      "에펠탑, 루브르 박물관, 샹젤리제 거리 등 볼거리가 정말 많습니다. 카페에서 크루아상과 커피를 즐기는 여유로운 시간이 최고였어요. 다만 소매치기가 많으니 소지품 관리에 신경 써야 합니다. 메트로는 편리하지만 좀 낡은 느낌이 있습니다.",
    tags: ["문화", "건축", "음식"],
    helpful: 18,
  },
  {
    id: 3,
    author: "이수현",
    username: "suhyun_lee",
    avatar: "SH",
    city: "바르셀로나",
    citySlug: "barcelona",
    country: "스페인",
    flag: "🇪🇸",
    cityFlag: "🏖️",
    rating: 5,
    date: "2026.01.10",
    title: "가우디의 도시, 바르셀로나에 반하다",
    content:
      "사그라다 파밀리아는 사진으로 보는 것과 실제로 보는 것이 완전히 다릅니다. 구엘 공원에서 바라보는 바르셀로나 전경도 잊을 수 없어요. 해변도 가깝고, 타파스도 맛있고, 나이트라이프도 활발한 완벽한 여행지입니다.",
    tags: ["건축", "해변", "나이트라이프", "음식"],
    helpful: 31,
  },
  {
    id: 4,
    author: "정우성",
    username: "woosung_j",
    avatar: "WS",
    city: "뉴욕",
    citySlug: "new-york",
    country: "미국",
    flag: "🇺🇸",
    cityFlag: "🗽",
    rating: 4,
    date: "2025.12.22",
    title: "잠들지 않는 도시의 에너지",
    content:
      "맨해튼의 스카이라인은 정말 압도적입니다. 센트럴파크에서의 산책, 브로드웨이 뮤지컬, 타임스퀘어의 네온사인 등 모든 것이 특별했습니다. 물가가 비싼 것이 단점이지만, 그만한 가치가 있는 도시입니다.",
    tags: ["문화", "쇼핑", "나이트라이프"],
    helpful: 15,
  },
  {
    id: 5,
    author: "한소희",
    username: "sohee_han",
    avatar: "SH",
    city: "서울",
    citySlug: "seoul",
    country: "한국",
    flag: "🇰🇷",
    cityFlag: "🏯",
    rating: 5,
    date: "2025.12.05",
    title: "외국인 친구에게 서울을 소개하며",
    content:
      "외국인 친구와 함께 서울을 여행했는데, 새로운 시각으로 서울의 매력을 재발견했습니다. 경복궁의 아름다움, 홍대의 활기, 강남의 세련됨, 그리고 무엇보다 한식의 다양함에 친구가 감동받았습니다. 교통도 정말 편리하고 안전한 도시입니다.",
    tags: ["음식", "문화", "교통", "쇼핑"],
    helpful: 42,
  },
  {
    id: 6,
    author: "최영호",
    username: "youngho_choi",
    avatar: "YH",
    city: "방콕",
    citySlug: "bangkok",
    country: "태국",
    flag: "🇹🇭",
    cityFlag: "🛕",
    rating: 4,
    date: "2025.11.18",
    title: "가성비 최고의 여행지 방콕",
    content:
      "방콕은 저렴한 물가에 다양한 경험을 할 수 있는 최고의 여행지입니다. 왕궁과 사원의 화려함, 카오산 로드의 활기, 그리고 길거리 음식의 맛은 정말 최고입니다. 다만 교통 체증이 심하니 BTS나 MRT를 이용하는 것을 추천합니다.",
    tags: ["음식", "문화", "쇼핑"],
    helpful: 20,
  },
  {
    id: 7,
    author: "윤서연",
    username: "seoyeon_yun",
    avatar: "SY",
    city: "런던",
    citySlug: "london",
    country: "영국",
    flag: "🇬🇧",
    cityFlag: "🎡",
    rating: 4,
    date: "2025.11.02",
    title: "역사와 현대가 어우러진 런던",
    content:
      "빅벤, 타워브릿지, 버킹엄 궁전 등 랜드마크가 정말 많은 도시입니다. 대영박물관은 무료인데 하루로는 다 못 봅니다. 날씨가 흐린 날이 많지만, 그래도 런던만의 분위기가 있습니다. 뮤지컬도 꼭 보세요!",
    tags: ["문화", "건축", "쇼핑"],
    helpful: 12,
  },
  {
    id: 8,
    author: "강지훈",
    username: "jihoon_kang",
    avatar: "JH",
    city: "베를린",
    citySlug: "berlin",
    country: "독일",
    flag: "🇩🇪",
    cityFlag: "🏛️",
    rating: 3,
    date: "2025.10.15",
    title: "자유로운 분위기의 베를린",
    content:
      "베를린은 다른 유럽 도시들과는 확실히 다른 분위기를 가지고 있습니다. 베를린 장벽 기념관, 브란덴부르크 문 등 역사적인 장소들이 인상적이었고, 클럽 문화와 스트리트 아트도 독특했습니다. 다만 관광지로서의 화려함은 좀 부족한 편입니다.",
    tags: ["문화", "나이트라이프", "건축"],
    helpful: 8,
  },
  {
    id: 9,
    author: "임채원",
    username: "chaewon_lim",
    avatar: "CW",
    city: "리스본",
    citySlug: "lisbon",
    country: "포르투갈",
    flag: "🇵🇹",
    cityFlag: "🚃",
    rating: 5,
    date: "2025.10.01",
    title: "유럽의 숨은 보석, 리스본",
    content:
      "리스본은 정말 과소평가된 여행지입니다. 알파마 지구의 좁은 골목길, 유명한 28번 트램, 벨렘 타워와 에그타르트까지. 물가도 서유럽치고는 합리적이고, 사람들도 친절합니다. 언덕이 많아서 체력이 필요하지만 그만큼 전망이 아름답습니다.",
    tags: ["문화", "음식", "건축"],
    helpful: 27,
  },
  {
    id: 10,
    author: "오지은",
    username: "jieun_oh",
    avatar: "JE",
    city: "시드니",
    citySlug: "sydney",
    country: "호주",
    flag: "🇦🇺",
    cityFlag: "🏄",
    rating: 4,
    date: "2025.09.20",
    title: "자연과 도시가 조화로운 시드니",
    content:
      "오페라하우스와 하버브릿지의 전경은 정말 감동적입니다. 본다이 비치에서 서핑을 즐기고, 블루마운틴 당일치기도 추천합니다. 물가가 비싼 편이지만, 자연환경이 정말 좋아서 힐링하기에 최고의 도시입니다.",
    tags: ["자연", "해변", "문화"],
    helpful: 16,
  },
  {
    id: 11,
    author: "신동현",
    username: "donghyun_shin",
    avatar: "DH",
    city: "도쿄",
    citySlug: "tokyo",
    country: "일본",
    flag: "🇯🇵",
    cityFlag: "🗼",
    rating: 4,
    date: "2025.09.05",
    title: "워케이션으로 한 달 살기 도쿄",
    content:
      "도쿄에서 한 달간 워케이션을 했습니다. 카페와 코워킹 스페이스가 잘 되어 있고, 와이파이도 빠릅니다. 퇴근 후 이자카야에서 맥주 한 잔의 여유도 좋았습니다. 다만 주거비가 비싸니 미리 숙소를 잘 알아보세요.",
    tags: ["워케이션", "음식", "교통"],
    helpful: 35,
  },
  {
    id: 12,
    author: "배수지",
    username: "suji_bae",
    avatar: "SJ",
    city: "파리",
    citySlug: "paris",
    country: "프랑스",
    flag: "🇫🇷",
    cityFlag: "🗼",
    rating: 5,
    date: "2025.08.22",
    title: "파리의 숨은 맛집 투어",
    content:
      "관광지 위주가 아닌 로컬 맛집 위주로 파리를 여행했습니다. 마레 지구의 팔라펠, 몽마르트르의 작은 비스트로, 그리고 생제르맹 데프레의 카페들까지. 파리는 먹는 즐거움만으로도 충분히 가치 있는 도시입니다.",
    tags: ["음식", "문화"],
    helpful: 22,
  },
  {
    id: 13,
    author: "조현우",
    username: "hyunwoo_jo",
    avatar: "HW",
    city: "방콕",
    citySlug: "bangkok",
    country: "태국",
    flag: "🇹🇭",
    cityFlag: "🛕",
    rating: 5,
    date: "2025.08.10",
    title: "방콕 나이트라이프 완벽 가이드",
    content:
      "카오산 로드, 수쿰빗 소이 11, 루프탑 바 등 방콕의 나이트라이프는 정말 다채롭습니다. 특히 스카이바에서 보는 야경은 잊을 수 없어요. 안전하게 즐기려면 택시보다는 그랩을 이용하세요. 가성비 좋은 밤문화의 정석입니다.",
    tags: ["나이트라이프", "음식"],
    helpful: 19,
  },
  {
    id: 14,
    author: "황예진",
    username: "yejin_hwang",
    avatar: "YJ",
    city: "뉴욕",
    citySlug: "new-york",
    country: "미국",
    flag: "🇺🇸",
    cityFlag: "🗽",
    rating: 3,
    date: "2025.07.28",
    title: "뉴욕 쇼핑 여행기",
    content:
      "5번가, 소호, 첼시마켓 등 쇼핑 천국 뉴욕입니다. 아울렛도 좋지만 빈티지샵도 꼭 들러보세요. 다만 환율 때문에 생각보다 많이 비쌌고, 세금도 별도라 예산을 넉넉히 잡아야 합니다. 그래도 다양한 브랜드를 한 곳에서 볼 수 있다는 것이 장점입니다.",
    tags: ["쇼핑", "문화"],
    helpful: 11,
  },
  {
    id: 15,
    author: "류하늘",
    username: "haneul_ryu",
    avatar: "HN",
    city: "서울",
    citySlug: "seoul",
    country: "한국",
    flag: "🇰🇷",
    cityFlag: "🏯",
    rating: 4,
    date: "2025.07.15",
    title: "서울 야경 명소 베스트 5",
    content:
      "남산타워, 북악스카이웨이, 여의도 한강공원, 낙산공원, 그리고 DDP. 서울의 야경은 세계 어느 도시와 비교해도 손색이 없습니다. 특히 여름 밤 한강에서 치맥을 즐기는 것은 서울만의 특별한 경험입니다.",
    tags: ["나이트라이프", "자연", "문화"],
    helpful: 38,
  },
  {
    id: 16,
    author: "전소민",
    username: "somin_jeon",
    avatar: "SM",
    city: "바르셀로나",
    citySlug: "barcelona",
    country: "스페인",
    flag: "🇪🇸",
    cityFlag: "🏖️",
    rating: 4,
    date: "2025.07.01",
    title: "바르셀로나 해변에서의 여유",
    content:
      "바르셀로네타 해변에서 보낸 오후가 가장 기억에 남습니다. 해변 근처 레스토랑에서 파에야를 먹고, 석양을 바라보는 시간이 최고였어요. 시내 관광도 좋지만 해변에서의 여유로운 시간도 꼭 가져보세요.",
    tags: ["해변", "음식", "자연"],
    helpful: 14,
  },
  {
    id: 17,
    author: "나은찬",
    username: "eunchan_na",
    avatar: "EC",
    city: "런던",
    citySlug: "london",
    country: "영국",
    flag: "🇬🇧",
    cityFlag: "🎡",
    rating: 3,
    date: "2025.06.18",
    title: "런던 비즈니스 출장 후기",
    content:
      "비즈니스 출장으로 런던을 방문했습니다. 시티 오브 런던의 금융가 분위기, 카나리 워프의 현대적인 오피스 빌딩이 인상적이었습니다. 출장 중 시간을 내어 방문한 테이트 모던도 좋았습니다. 물가가 비싸지만 비즈니스 인프라는 최고입니다.",
    tags: ["비즈니스", "문화", "건축"],
    helpful: 7,
  },
  {
    id: 18,
    author: "문지현",
    username: "jihyun_moon",
    avatar: "JH",
    city: "리스본",
    citySlug: "lisbon",
    country: "포르투갈",
    flag: "🇵🇹",
    cityFlag: "🚃",
    rating: 4,
    date: "2025.06.05",
    title: "리스본 워케이션 3주 체험기",
    content:
      "리스본에서 3주간 워케이션을 했습니다. 카페마다 와이파이가 잘 되고, 물가도 합리적이라 디지털 노마드에게 최적의 도시입니다. 오전에는 일하고 오후에는 관광, 저녁에는 파두 공연을 즐기는 일상이 최고였습니다.",
    tags: ["워케이션", "음식", "문화"],
    helpful: 29,
  },
  {
    id: 19,
    author: "서민호",
    username: "minho_seo",
    avatar: "MH",
    city: "시드니",
    citySlug: "sydney",
    country: "호주",
    flag: "🇦🇺",
    cityFlag: "🏄",
    rating: 5,
    date: "2025.05.20",
    title: "시드니에서 만난 대자연",
    content:
      "본다이에서 쿠지까지의 코스탈 워크는 인생 최고의 산책로였습니다. 블루마운틴 국립공원의 장엄한 풍경도 잊을 수 없어요. 도시와 자연이 이렇게 가까이 공존하는 곳은 시드니밖에 없는 것 같습니다. 꼭 한 번 가보세요!",
    tags: ["자연", "해변"],
    helpful: 21,
  },
  {
    id: 20,
    author: "김다은",
    username: "daeun_kim",
    avatar: "DE",
    city: "베를린",
    citySlug: "berlin",
    country: "독일",
    flag: "🇩🇪",
    cityFlag: "🏛️",
    rating: 4,
    date: "2025.05.08",
    title: "베를린의 다양한 문화 체험",
    content:
      "베를린은 문화의 용광로입니다. 이스트사이드 갤러리의 그래피티, 다양한 국적의 음식, 그리고 매주 열리는 플리마켓까지. 특히 크로이츠베르크 지역의 다문화적 분위기가 인상 깊었습니다. 예술과 문화를 사랑한다면 베를린을 추천합니다.",
    tags: ["문화", "음식", "쇼핑"],
    helpful: 13,
  },
];

interface ReviewsContextValue {
  reviews: Review[];
  helpfulSet: Set<number>;
  addReview: (review: Omit<Review, "id">) => void;
  toggleHelpful: (reviewId: number) => void;
  deleteReview: (reviewId: number) => void;
  getReviewsByCity: (citySlug: string) => Review[];
  getReviewsByUser: () => Review[];
}

const ReviewsContext = createContext<ReviewsContextValue | null>(null);

export function ReviewsProvider({ children }: { children: ReactNode }) {
  const [reviews, setReviews] = useState<Review[]>(initialReviews);
  const [helpfulSet, setHelpfulSet] = useState<Set<number>>(new Set());
  const auth = useAuth();

  const addReview = useCallback(
    (review: Omit<Review, "id">) => {
      setReviews((prev) => {
        const maxId = prev.reduce((max, r) => Math.max(max, r.id), 0);
        return [{ ...review, id: maxId + 1 }, ...prev];
      });
    },
    []
  );

  const toggleHelpful = useCallback((reviewId: number) => {
    setHelpfulSet((prev) => {
      const next = new Set(prev);
      if (next.has(reviewId)) {
        next.delete(reviewId);
        setReviews((prevReviews) =>
          prevReviews.map((r) =>
            r.id === reviewId ? { ...r, helpful: r.helpful - 1 } : r
          )
        );
      } else {
        next.add(reviewId);
        setReviews((prevReviews) =>
          prevReviews.map((r) =>
            r.id === reviewId ? { ...r, helpful: r.helpful + 1 } : r
          )
        );
      }
      return next;
    });
  }, []);

  const deleteReview = useCallback((reviewId: number) => {
    setReviews((prev) => prev.filter((r) => r.id !== reviewId));
  }, []);

  const getReviewsByCity = useCallback(
    (citySlug: string) => {
      return reviews.filter((r) => r.citySlug === citySlug);
    },
    [reviews]
  );

  const getReviewsByUser = useCallback(() => {
    if (!auth.user) return [];
    return reviews.filter((r) => r.author === auth.user!.name);
  }, [reviews, auth.user]);

  return (
    <ReviewsContext.Provider
      value={{
        reviews,
        helpfulSet,
        addReview,
        toggleHelpful,
        deleteReview,
        getReviewsByCity,
        getReviewsByUser,
      }}
    >
      {children}
    </ReviewsContext.Provider>
  );
}

export function useReviews(): ReviewsContextValue {
  const context = useContext(ReviewsContext);
  if (!context) {
    throw new Error("useReviews must be used within a ReviewsProvider");
  }
  return context;
}
