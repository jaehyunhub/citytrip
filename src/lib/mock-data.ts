export const stats = [
  {
    icon: "Globe",
    value: "1,200+",
    label: "등록 도시",
    sub: "전 세계",
    description: "전 세계",
  },
  {
    icon: "Plane",
    value: "340+",
    label: "항공노선",
    sub: "직항 기준",
    description: "직항 기준",
  },
  {
    icon: "Users",
    value: "52만+",
    label: "누적 여행자",
    sub: "활성 사용자",
    description: "활성 사용자",
  },
  {
    icon: "Star",
    value: "4.9",
    label: "평균 평점",
    sub: "15만 리뷰 기준",
    description: "15만 리뷰 기준",
  },
];

export const popularCities = [
  {
    rank: 1,
    rankEmoji: "🥇",
    name: "서울",
    englishName: "SEOUL",
    imageEmoji: "🌆",
    country: "대한민국",
    flag: "🇰🇷",
    temp: "12°C",
    temperature: "12°C",
    weatherIcon: "☁️",
    weather: "흐림",
    rating: 4.9,
    reviews: 12847,
    ratingCount: 12847,
    tags: ["K-문화", "음식", "교통"],
    skyline: `
  ██  ██████  ██   ████  █
  ██  ██  ██  ██  ██  ██ █
████████████████████████████
██                        ██
████████████████████████████`,
  },
  {
    rank: 2,
    rankEmoji: "🥈",
    name: "도쿄",
    englishName: "TOKYO",
    imageEmoji: "🗼",
    country: "일본",
    flag: "🇯🇵",
    temp: "18°C",
    temperature: "18°C",
    weatherIcon: "☀️",
    weather: "맑음",
    rating: 4.8,
    reviews: 9234,
    ratingCount: 9234,
    tags: ["음식", "문화", "기술"],
    skyline: `
 ▲   ▲  ████  ▲   ██  ████
███ ███  ██  ███  ██  ██  █
█████████████████████████████
██                         ██
█████████████████████████████`,
  },
  {
    rank: 3,
    rankEmoji: "🥉",
    name: "뉴욕",
    englishName: "NEW YORK",
    imageEmoji: "🗽",
    country: "미국",
    flag: "🇺🇸",
    temp: "8°C",
    temperature: "8°C",
    weatherIcon: "❄️",
    weather: "눈",
    rating: 4.5,
    reviews: 18923,
    ratingCount: 18923,
    tags: ["비즈니스", "예술", "음식"],
    skyline: `
 ██     ████   ██  █████ ██
 ██  ██ ████ █ ██  ██  █ ██
████████████████████████████
██                        ██
████████████████████████████`,
  },
];

export const continents = [
  {
    emoji: "🌏",
    name: "아시아",
    cities: 480,
    cityCount: 480,
    travelers: "21만",
    popular: ["서울", "도쿄", "방콕"],
    popularCity: "서울",
    color: "from-orange-500/20 to-red-500/20",
  },
  {
    emoji: "🌍",
    name: "유럽",
    cities: 390,
    cityCount: 390,
    travelers: "18만",
    popular: ["파리", "로마", "바르셀로나"],
    popularCity: "파리",
    color: "from-blue-500/20 to-indigo-500/20",
  },
  {
    emoji: "🌎",
    name: "아메리카",
    cities: 220,
    cityCount: 220,
    travelers: "9만",
    popular: ["뉴욕", "LA", "토론토"],
    popularCity: "뉴욕",
    color: "from-green-500/20 to-teal-500/20",
  },
  {
    emoji: "🌍",
    name: "아프리카",
    cities: 65,
    cityCount: 65,
    travelers: "2만",
    popular: ["카이로", "케이프타운", "마라케시"],
    popularCity: "카이로",
    color: "from-yellow-500/20 to-orange-500/20",
  },
  {
    emoji: "🌏",
    name: "오세아니아",
    cities: 45,
    cityCount: 45,
    travelers: "2만",
    popular: ["시드니", "멜버른", "오클랜드"],
    popularCity: "시드니",
    color: "from-cyan-500/20 to-blue-500/20",
  },
  {
    emoji: "🧊",
    name: "극지방",
    cities: 8,
    cityCount: 8,
    travelers: "500+",
    popular: ["남극", "레이캬비크", "트롬쇠"],
    popularCity: "남극",
    color: "from-slate-400/20 to-slate-600/20",
  },
];

export const reviews = [
  {
    id: 1,
    author: "김민준",
    username: "김민준",
    avatar: "KM",
    city: "도쿄",
    country: "일본",
    flag: "🇯🇵",
    cityFlag: "🇯🇵",
    rating: 5,
    date: "2025.02.14",
    title: "디지털 노마드의 천국",
    content:
      "도쿄는 정말 환상적인 도시! 음식, 문화, 교통 모든 것이 완벽했습니다. 꼭 다시 가고 싶어요.",
    tags: ["워케이션", "음식", "교통"],
    helpful: 234,
  },
  {
    id: 2,
    author: "이서연",
    username: "이서연",
    avatar: "LS",
    city: "파리",
    country: "프랑스",
    flag: "🇫🇷",
    cityFlag: "🇫🇷",
    rating: 4,
    date: "2025.01.30",
    title: "지중해의 매력에 푹 빠지다",
    content:
      "파리의 에펠탑은 말이 필요 없을 정도. 단, 관광객이 너무 많은 게 단점이에요.",
    tags: ["건축", "예술", "음식"],
    helpful: 198,
  },
  {
    id: 3,
    author: "박준호",
    username: "박준호",
    avatar: "PJ",
    city: "바르셀로나",
    country: "스페인",
    flag: "🇪🇸",
    cityFlag: "🇪🇸",
    rating: 5,
    date: "2025.01.20",
    title: "가우디와 함께한 한 달",
    content:
      "가우디 건축물들을 직접 보는 감동은 사진으로는 절대 표현이 안 돼요. 해변에서 일하고 저녁엔 타파스 바에서 현지인들과 어울리는 생활이 최고였어요.",
    tags: ["건축", "해변", "음식"],
    helpful: 176,
  },
  {
    id: 4,
    author: "최유진",
    username: "최유진",
    avatar: "CY",
    city: "뉴욕",
    country: "미국",
    flag: "🇺🇸",
    cityFlag: "🇺🇸",
    rating: 4,
    date: "2025.01.10",
    title: "세계의 중심에서 일하다",
    content:
      "뉴욕의 에너지는 정말 남다릅니다. 맨해튼 카페에서 일하면서 퇴근 후 브로드웨이를 즐기는 생활, 생활비가 비싸지만 그만한 가치가 있어요.",
    tags: ["비즈니스", "문화", "음식"],
    helpful: 152,
  },
];
