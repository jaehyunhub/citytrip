# CityTrip 웹사이트 개선 스펙

## 프로젝트 개요

CityTrip은 디지털 노마드를 위한 도시 정보 플랫폼으로, Next.js 16 + React 19 + Tailwind CSS v4 + shadcn/ui 기반의 모던 웹앱이다. 현재 홈페이지 랜딩(6개 섹션), 기본 인증(Supabase), UI 컴포넌트가 구현되어 있으나, 모든 인터랙션이 미연결 상태이고 홈페이지 외 라우트가 없다. 이 계획은 DB 없이 가짜 데이터만으로 점진적으로 기능을 완성해나간다.

### 기술 스택
- **프레임워크**: Next.js 16.1.6 (App Router), React 19, TypeScript
- **스타일링**: Tailwind CSS v4, shadcn/ui (base-ui 기반), lucide-react
- **인증**: Supabase Auth (이미 구현됨)
- **데이터**: Mock 데이터 (DB 없음)

### 현재 주요 문제점
- `layout.tsx`에 `className="dark"` + `bg-slate-950 text-white` 강제 적용 (실제 컴포넌트는 라이트 테마)
- 네비게이션 메뉴의 `/cities`, `/travel`, `/reviews` 라우트 미생성
- 검색, 페이지네이션, 뉴스레터 등 모든 인터랙션 미구현
- 모바일 햄버거 메뉴 없음
- 도시 상세/리뷰/프로필 페이지 없음

---

## Phase 진행 현황

- [ ] **Phase 1**: 기반 정비 및 레이아웃 개선
- [ ] **Phase 2**: 홈페이지 섹션 인터랙션 강화
- [ ] **Phase 3**: 도시 탐색 페이지 구축
- [ ] **Phase 4**: 리뷰 시스템
- [ ] **Phase 5**: 사용자 경험 및 프로필
- [ ] **Phase 6**: 폴리싱 및 최적화

---

## Phase 1: 기반 정비 및 레이아웃 개선

### 오버뷰
`layout.tsx`의 다크 모드 버그를 수정하고, 모바일 반응형 네비게이션(햄버거 메뉴)을 추가하며, Footer를 개선하고 전역 스타일을 정리한다. 프로젝트의 기초를 탄탄히 하는 단계.

### 수정/개선 체크리스트

- [ ] **layout.tsx 다크 모드 버그 수정** — `<html className="dark">`에서 `className="dark"` 제거. `<body>`에서 `bg-slate-950 text-white` 제거하고 `bg-background text-foreground`로 변경하여 `globals.css`의 CSS 변수가 적용되도록 함
- [ ] **Navbar 모바일 햄버거 메뉴** — `"use client"` 지시어 추가, `useState`로 메뉴 열림/닫힘 관리, lucide-react `Menu`/`X` 아이콘, `md:hidden` 토글 버튼, 모바일 드롭다운 패널 (홈/도시/여행/리뷰 + 로그인/회원가입)
- [ ] **Navbar 활성 라우트 표시** — `usePathname()` 훅으로 현재 경로 감지, 활성 메뉴에 `text-gray-900 font-semibold` 시각적 구분
- [ ] **Footer 개선** — 소셜 링크 아이콘 추가 (lucide-react `Github`, `Twitter` 등), 3-column grid 레이아웃 (로고+설명 / 링크 / 소셜+언어), 저작권 연도 업데이트

### 수정할 파일
| 파일 | 변경 내용 |
|---|---|
| `src/app/layout.tsx` | `className="dark"` 제거, body 클래스 수정 |
| `src/components/layout/navbar.tsx` | `"use client"`, 햄버거 메뉴, 활성 라우트 |
| `src/components/layout/footer.tsx` | 3-column 레이아웃, 소셜 링크, 연도 |

### 검증 체크리스트
- [ ] 홈페이지가 흰 배경으로 정상 렌더링 (dark 모드 색상 충돌 해결)
- [ ] 데스크톱(md 이상)에서 기존 네비게이션 메뉴 정상 표시
- [ ] 모바일(md 미만)에서 햄버거 아이콘 표시, 클릭 시 메뉴 열림/닫힘
- [ ] 모바일 메뉴에서 링크 클릭 시 이동 + 메뉴 자동 닫힘
- [ ] 현재 경로의 네비게이션 항목이 시각적으로 구분됨
- [ ] Footer 3-column 레이아웃 정상 표시
- [ ] `next build` 에러 없이 완료

---

## Phase 2: 홈페이지 섹션 인터랙션 강화

### 오버뷰
홈페이지의 모든 인터랙티브 요소(검색, 태그, 페이지네이션, 뉴스레터)에 실제 동작을 부여한다. Toast 알림 시스템을 추가하고, StatsBar에 카운트 애니메이션을 구현한다. 모든 데이터는 mock-data 기반.

### 수정/개선 체크리스트

- [ ] **Toast 컴포넌트 추가** — `src/components/ui/toast.tsx` + `src/lib/use-toast.ts` (Context API 기반, 우하단 자동 사라짐)
- [ ] **Toast Provider 적용** — `layout.tsx`에 `ToastProvider` 래핑
- [ ] **HeroSection 검색 기능** — `"use client"`, 검색어 입력 시 mock 데이터에서 `name`/`englishName`/`country`/`tags` 검색 → 드롭다운 결과 표시. 결과 클릭 시 `/cities/[slug]`로 이동. 검색 버튼 클릭 시 `/cities?q=검색어`로 이동
- [ ] **인기 태그 클릭 연동** — 태그 클릭 시 검색 Input에 태그 텍스트 자동 입력 + 검색 드롭다운 트리거
- [ ] **StatsBar 카운트 애니메이션** — `"use client"`, `IntersectionObserver`로 뷰포트 진입 시 0→목표값 카운트업 (requestAnimationFrame + easeOut). 한 번만 실행
- [ ] **UserReviews 페이지네이션** — `"use client"`, mock reviews 10개로 확장, 페이지당 4개, `useState`로 현재 페이지 관리
- [ ] **Newsletter 구독 폼** — 이메일 유효성 검사, 구독 시 toast "구독이 완료되었습니다!", 0.5초 가짜 로딩, 입력 초기화
- [ ] **Mock 데이터 확장** — reviews 6개 추가(총 10개), `citySearchIndex` 배열 추가(최소 20개 도시 검색 인덱스)

### Mock 데이터 확장 구조
```typescript
// citySearchIndex (검색용 도시 인덱스)
{ name: string, englishName: string, slug: string, country: string, continent: string, tags: string[] }

// reviews 추가 (기존 4개 + 6개 = 10개, 기존 구조 동일)
{ id, author, username, avatar, city, cityFlag, rating, date, title, content, helpful, ... }
```

### 수정할 파일
| 파일 | 변경 내용 |
|---|---|
| `src/app/layout.tsx` | ToastProvider 래핑 |
| `src/components/sections/hero-section.tsx` | `"use client"`, 검색 로직, 태그 클릭 |
| `src/components/sections/stats-bar.tsx` | `"use client"`, IntersectionObserver 카운트업 |
| `src/components/sections/user-reviews.tsx` | `"use client"`, 페이지네이션 상태 관리 |
| `src/components/sections/newsletter.tsx` | 이메일 검증, toast, 로딩 상태 |
| `src/lib/mock-data.ts` | reviews 6개 추가, citySearchIndex 추가 |

### 새로 만들 파일
| 파일 | 내용 |
|---|---|
| `src/components/ui/toast.tsx` | Toast UI 컴포넌트 |
| `src/lib/use-toast.ts` | Toast Context + 커스텀 훅 |

### 검증 체크리스트
- [ ] 검색 Input에 "도쿄" 입력 시 드롭다운에 도쿄 표시
- [ ] 검색 결과 클릭 시 `/cities/tokyo`로 이동 시도
- [ ] 검색 버튼 클릭 시 `/cities?q=검색어`로 이동
- [ ] 인기 태그 클릭 시 검색 Input에 자동 입력 + 관련 결과 표시
- [ ] StatsBar 뷰포트 진입 시 카운트 애니메이션 실행 (1회만)
- [ ] 리뷰 페이지 2 클릭 시 다른 리뷰 4개 표시
- [ ] 이전/다음 버튼 첫/마지막 페이지에서 비활성화
- [ ] 유효한 이메일로 구독 시 toast 알림 표시
- [ ] 잘못된 이메일 입력 시 에러 표시
- [ ] 구독 버튼 클릭 시 로딩 스피너 잠시 표시

---

## Phase 3: 도시 탐색 페이지 구축

### 오버뷰
`/cities` 라우트(도시 목록)와 `/cities/[slug]` 라우트(도시 상세)를 구축한다. 대륙별/태그별 필터링, 정렬 기능을 구현하고 mock 데이터를 20개 이상의 도시로 확장한다. 홈페이지의 링크들을 실제 페이지에 연결한다.

### 수정/개선 체크리스트

- [ ] **Mock 데이터 확장** — `cities` 배열 20개+ (아시아 6, 유럽 5, 아메리카 4, 아프리카 2, 오세아니아 2, 극지방 1). 각 도시: `slug`, `name`, `englishName`, `country`, `flag`, `continent`, `description`, `temperature`, `weather`, `rating`, `reviewCount`, `tags`, `monthlyCost`, `internetSpeed`, `visa`, `safety`, `coworkingSpaces[]`, `highlights[]`, `bestMonths[]`
- [ ] **타입 정의** — `src/lib/types.ts`에 `City`, `Review` 등 인터페이스 정의
- [ ] **/cities 목록 페이지** — searchParams 지원 (`?q=`, `?continent=`, `?tag=`, `?sort=`). 상단 검색바 + 필터 바 + 도시 카드 그리드
- [ ] **도시 필터링 UI** — 대륙 필터(버튼 그룹), 태그 필터(Badge 토글), 정렬(평점순/리뷰순/이름순). 모든 필터 URL searchParams와 동기화
- [ ] **도시 카드 컴포넌트** — 재사용 가능, 도시 이모지/이름/국가/평점/리뷰 수/태그, "자세히 보기" → `/cities/[slug]`
- [ ] **/cities/[slug] 상세 페이지** — 도시 헤더, 개요(설명/비용/비자/인터넷), 코워킹 스페이스 목록, 관련 리뷰(Phase 4에서 연동), 비슷한 도시 추천, "찜하기" 버튼 (UI만, Phase 5에서 기능)
- [ ] **홈페이지 섹션 연동** — ContinentBrowse "탐색하기" → `/cities?continent=아시아`. PopularCities "자세히 보기" → `/cities/[slug]`. "전체 도시 보기" → `/cities`

### Mock 데이터 City 구조
```typescript
interface City {
  slug: string;           // "seoul"
  name: string;           // "서울"
  englishName: string;    // "Seoul"
  country: string;        // "대한민국"
  flag: string;           // "🇰🇷"
  continent: string;      // "아시아"
  imageEmoji: string;     // "🌆"
  description: string;
  temperature: string;    // "12°C"
  weather: string;        // "흐림"
  rating: number;         // 4.9
  reviewCount: number;
  tags: string[];
  monthlyCost: string;    // "₩1,500,000"
  internetSpeed: string;  // "100 Mbps"
  visa: string;           // "무비자 90일"
  safety: number;         // 1-5
  coworkingSpaces: { name: string; price: string; rating: number }[];
  highlights: string[];
  bestMonths: string[];
}
```

### 수정할 파일
| 파일 | 변경 내용 |
|---|---|
| `src/lib/mock-data.ts` | `City` 타입, `cities` 배열 20개+ |
| `src/components/sections/popular-cities.tsx` | "자세히 보기"/"전체 도시 보기" Link 연결 |
| `src/components/sections/continent-browse.tsx` | "탐색하기" → `/cities?continent=` Link |
| `src/components/sections/hero-section.tsx` | 검색 결과 클릭 시 slug 기반 이동 |

### 새로 만들 파일
| 파일 | 내용 |
|---|---|
| `src/lib/types.ts` | City, Review 등 TypeScript 인터페이스 |
| `src/app/cities/page.tsx` | 도시 목록 페이지 (searchParams 처리) |
| `src/app/cities/[slug]/page.tsx` | 도시 상세 페이지 |
| `src/components/cities/city-card.tsx` | 재사용 도시 카드 |
| `src/components/cities/city-filters.tsx` | 필터 UI (대륙/태그/정렬) |
| `src/components/cities/city-grid.tsx` | 도시 카드 그리드 레이아웃 |
| `src/components/cities/city-detail-header.tsx` | 상세 헤더 섹션 |
| `src/components/cities/city-detail-info.tsx` | 상세 정보 (비용/비자/인터넷) |
| `src/components/cities/coworking-list.tsx` | 코워킹 스페이스 목록 |

### 검증 체크리스트
- [ ] `/cities` 접근 시 도시 목록 페이지 렌더링 (데스크톱 3열, 태블릿 2열, 모바일 1열)
- [ ] 대륙 필터 "아시아" 선택 시 아시아 도시만 표시
- [ ] 태그 필터 선택 시 해당 태그 도시만 표시
- [ ] 정렬 "평점순" 선택 시 평점 높은 순 정렬
- [ ] `/cities?q=도쿄` 접근 시 검색어 적용된 결과 표시
- [ ] 도시 카드 "자세히 보기" 클릭 → `/cities/tokyo` 이동
- [ ] `/cities/seoul` 상세 페이지 정상 렌더링 (비용/비자/인터넷/코워킹)
- [ ] 존재하지 않는 slug 접근 시 적절한 에러 표시
- [ ] 홈 ContinentBrowse "탐색하기" → `/cities?continent=아시아` 이동
- [ ] 홈 PopularCities "전체 도시 보기" → `/cities` 이동
- [ ] `next build` 에러 없이 완료

---

## Phase 4: 리뷰 시스템

### 오버뷰
`/reviews` 라우트를 생성하여 전체 리뷰 탐색, 필터/정렬, 리뷰 작성 기능을 구현한다. 가짜 인증 Context를 만들어 로그인 상태 체크를 하고, 모든 데이터는 클라이언트 상태(useState/Context)로 관리한다.

### 수정/개선 체크리스트

- [ ] **Mock 데이터 확장** — reviews 20개로 확장, `citySlug` 필드 추가, 다양한 도시/평점/날짜 분포
- [ ] **가짜 인증 Context** — `src/lib/auth-context.tsx` (AuthProvider, useAuth 훅). `{ isLoggedIn, user, login, logout }` 제공. Phase 5에서 Navbar에 연동
- [ ] **리뷰 상태 Context** — `src/lib/reviews-context.tsx` (ReviewsProvider). 새 리뷰 추가, "도움이 됐어요" 토글 관리
- [ ] **/reviews 목록 페이지** — 필터: 도시별/평점별. 정렬: 최신순/도움순/평점순. 페이지당 6개 페이지네이션. "리뷰 작성" CTA
- [ ] **리뷰 카드 컴포넌트** — 기존 UserReviews 카드를 재사용 가능하게 분리. 작성자/도시/평점/내용 미리보기/도움 카운트/날짜
- [ ] **/reviews/write 리뷰 작성 페이지** — 도시 선택 드롭다운, 별점 클릭 입력, 제목/내용 입력, 태그 선택. 비로그인 시 `/login?redirect=/reviews/write`로 리다이렉트. 제출 시 Context에 추가 + toast + `/reviews`로 이동
- [ ] **별점 입력 컴포넌트** — 클릭 가능한 1-5점 별점
- [ ] **"도움이 됐어요" 기능** — 버튼 클릭 시 카운트 ±1 (토글 방식)
- [ ] **리뷰 상세 보기** — 카드 클릭 시 모달로 전체 내용 표시
- [ ] **도시 상세 리뷰 연동** — `/cities/[slug]`에서 해당 도시 리뷰만 필터링 표시

### Mock 데이터 Review 구조
```typescript
interface Review {
  id: number;
  author: string;
  username: string;
  avatar: string;      // 이니셜 2자
  city: string;
  citySlug: string;    // "tokyo", "paris"
  country: string;
  flag: string;
  cityFlag: string;
  rating: number;
  date: string;        // "YYYY.MM.DD"
  title: string;
  content: string;
  tags: string[];
  helpful: number;
}
```

### 수정할 파일
| 파일 | 변경 내용 |
|---|---|
| `src/lib/mock-data.ts` | reviews 20개, `citySlug` 추가 |
| `src/app/layout.tsx` | AuthProvider, ReviewsProvider 래핑 |
| `src/components/sections/user-reviews.tsx` | ReviewCard 분리 사용, "더 많은 리뷰" → `/reviews` |
| `src/app/cities/[slug]/page.tsx` | 해당 도시 리뷰 섹션 추가 |

### 새로 만들 파일
| 파일 | 내용 |
|---|---|
| `src/lib/auth-context.tsx` | 가짜 인증 Context (AuthProvider, useAuth) |
| `src/lib/reviews-context.tsx` | 리뷰 상태 Context |
| `src/app/reviews/page.tsx` | 리뷰 목록 페이지 |
| `src/app/reviews/write/page.tsx` | 리뷰 작성 페이지 |
| `src/components/reviews/review-card.tsx` | 재사용 리뷰 카드 |
| `src/components/reviews/review-filters.tsx` | 리뷰 필터 UI |
| `src/components/reviews/review-form.tsx` | 리뷰 작성 폼 |
| `src/components/reviews/star-rating-input.tsx` | 클릭 가능 별점 입력 |
| `src/components/reviews/review-detail-modal.tsx` | 리뷰 상세 모달 |

### 검증 체크리스트
- [ ] `/reviews` 접근 시 리뷰 목록 렌더링 + 페이지네이션 동작
- [ ] 도시별 필터 선택 시 해당 도시 리뷰만 표시
- [ ] 평점별 필터(4점 이상 등) 동작
- [ ] 정렬 변경 시 순서 변경
- [ ] 비로그인 "리뷰 작성" 클릭 → 로그인 페이지 이동
- [ ] 로그인 상태에서 `/reviews/write` 정상 표시
- [ ] 별점 클릭 UI 정상 동작 (1-5점)
- [ ] 리뷰 작성 완료 → `/reviews`로 이동 + 새 리뷰 목록에 표시
- [ ] "도움이 됐어요" 클릭 시 카운트 증가, 재클릭 시 감소
- [ ] `/cities/[slug]`에서 해당 도시 리뷰 표시

---

## Phase 5: 사용자 경험 및 프로필

### 오버뷰
마이페이지(`/profile`)를 구축하고 찜하기/내 리뷰 관리 기능을 구현한다. 인증 플로우를 개선(로딩/에러/비밀번호 강도)하고, Navbar에 로그인 상태를 반영한다. localStorage로 데이터 영속성 제공.

### 수정/개선 체크리스트

- [ ] **/profile 프로필 페이지** — 탭: "내 정보" / "찜한 도시" / "내 리뷰". 비로그인 시 로그인 페이지 리다이렉트
- [ ] **내 정보 탭** — 가짜 사용자 데이터(이름/이메일/가입일/아바타), 이름 수정 폼
- [ ] **찜하기 기능** — `src/lib/favorites-context.tsx` (useFavorites 훅, localStorage 영속). `/cities/[slug]` 찜하기 버튼 기능 연결 (하트 토글). 프로필 찜한 도시 탭에서 목록 표시
- [ ] **내 리뷰 관리** — 작성 리뷰 목록 표시, 삭제 기능 (확인 모달 후 Context에서 제거)
- [ ] **로그인 페이지 개선** — 폼 제출 로딩 스피너, Supabase 에러 한국어 매핑, 비밀번호 표시/숨김 토글 (눈 아이콘)
- [ ] **회원가입 페이지 개선** — 비밀번호 강도 표시기(약함/보통/강함), 실시간 비밀번호 일치 확인, 로딩 스피너
- [ ] **Navbar 로그인 상태 반영** — 로그인 시 아바타 + 드롭다운(마이페이지/로그아웃), 비로그인 시 기존 버튼

### Mock User 구조
```typescript
interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;       // 이니셜 2자
  joinDate: string;     // "2025.01.15"
  reviewCount: number;
  favoriteCount: number;
}
```

### 수정할 파일
| 파일 | 변경 내용 |
|---|---|
| `src/app/layout.tsx` | FavoritesProvider 래핑 |
| `src/components/layout/navbar.tsx` | 로그인 상태 조건부 렌더링 |
| `src/app/cities/[slug]/page.tsx` | 찜하기 버튼 기능 연결 |
| `src/app/login/page.tsx` | 로딩/에러/비밀번호 토글 |
| `src/app/register/page.tsx` | 강도 표시기/일치 확인/로딩 |
| `src/lib/mock-data.ts` | mockUser 데이터 추가 |
| `src/lib/auth-context.tsx` | login/logout 기능, mockUser 연동 |

### 새로 만들 파일
| 파일 | 내용 |
|---|---|
| `src/app/profile/page.tsx` | 프로필 메인 (탭 레이아웃) |
| `src/components/profile/profile-info.tsx` | 내 정보 탭 |
| `src/components/profile/favorite-cities.tsx` | 찜한 도시 탭 |
| `src/components/profile/my-reviews.tsx` | 내 리뷰 탭 |
| `src/components/profile/profile-tabs.tsx` | 탭 전환 UI |
| `src/components/ui/confirm-modal.tsx` | 확인/취소 모달 |
| `src/lib/favorites-context.tsx` | 찜하기 Context + localStorage |
| `src/components/auth/password-strength.tsx` | 비밀번호 강도 표시기 |
| `src/components/cities/favorite-button.tsx` | 찜하기 버튼 (하트 토글) |

### 검증 체크리스트
- [ ] 비로그인 `/profile` → 로그인 페이지 리다이렉트
- [ ] 로그인 `/profile` → 프로필 페이지 표시
- [ ] "내 정보" 탭 사용자 정보 표시
- [ ] `/cities/[slug]` 찜하기 버튼 토글 동작
- [ ] 찜한 도시 새로고침 후에도 유지 (localStorage)
- [ ] "내 리뷰" 탭 작성 리뷰 표시
- [ ] 리뷰 삭제: 확인 모달 → 삭제 완료
- [ ] Navbar 로그인 시 아바타 + 드롭다운 표시
- [ ] 로그인 폼 제출 시 로딩 스피너
- [ ] 로그인 에러 한국어 메시지
- [ ] 회원가입 비밀번호 강도 실시간 표시
- [ ] 비밀번호 불일치 실시간 경고

---

## Phase 6: 폴리싱 및 최적화

### 오버뷰
전체 프로젝트에 시각적 폴리싱을 적용한다. 스크롤 진입 애니메이션, 로딩 스켈레톤, SEO 메타데이터, 에러/404 페이지, 빈 상태 UI를 구현하여 프로덕션 수준의 완성도를 달성한다.

### 수정/개선 체크리스트

- [ ] **스크롤 진입 애니메이션** — `src/lib/use-scroll-animation.ts` (IntersectionObserver + CSS transition). 홈 각 섹션에 fade-in/slide-up 적용. stagger 효과로 카드 순차 진입
- [ ] **애니메이션 CSS** — `globals.css`에 `.animate-on-scroll` (opacity 0→1, translateY 20px→0), `.stagger-1~3` delay 클래스
- [ ] **로딩 스켈레톤** — 각 라우트에 `loading.tsx` 추가 (`cities/`, `cities/[slug]/`, `reviews/`, `profile/`). 스켈레톤 UI 컴포넌트 생성
- [ ] **SEO 메타데이터** — 각 페이지 `metadata` export. `/cities/[slug]`에 `generateMetadata` 동적 메타. Open Graph 태그 포함
- [ ] **404 페이지** — `src/app/not-found.tsx`, 미니멀 디자인 + "홈으로 돌아가기" + 검색바
- [ ] **에러 페이지** — `src/app/error.tsx` (`"use client"`), "다시 시도" + "홈으로" 버튼
- [ ] **빈 상태 UI** — 검색 결과 없음, 찜한 도시 없음, 리뷰 없음 등 공통 컴포넌트
- [ ] **UI 폴리싱** — 버튼 hover/active/focus 통일, 카드 hover 효과 통일, 반응형 점검 (375px/768px/1280px)

### 수정할 파일
| 파일 | 변경 내용 |
|---|---|
| `src/app/globals.css` | 스크롤 애니메이션 CSS 클래스 |
| `src/components/sections/hero-section.tsx` | animate-on-scroll 적용 |
| `src/components/sections/popular-cities.tsx` | staggered 애니메이션 |
| `src/components/sections/continent-browse.tsx` | staggered 애니메이션 |
| `src/components/sections/user-reviews.tsx` | animate-on-scroll |
| `src/components/sections/newsletter.tsx` | animate-on-scroll |
| `src/app/cities/page.tsx` | metadata, 빈 상태 UI |
| `src/app/cities/[slug]/page.tsx` | generateMetadata |
| `src/app/reviews/page.tsx` | metadata, 빈 상태 UI |
| `src/app/profile/page.tsx` | metadata, 빈 상태 UI |
| `src/app/layout.tsx` | OG 메타데이터 보강 |

### 새로 만들 파일
| 파일 | 내용 |
|---|---|
| `src/lib/use-scroll-animation.ts` | 스크롤 애니메이션 훅 |
| `src/app/not-found.tsx` | 404 페이지 |
| `src/app/error.tsx` | 에러 페이지 |
| `src/app/cities/loading.tsx` | 도시 목록 로딩 스켈레톤 |
| `src/app/cities/[slug]/loading.tsx` | 도시 상세 로딩 스켈레톤 |
| `src/app/reviews/loading.tsx` | 리뷰 로딩 스켈레톤 |
| `src/app/profile/loading.tsx` | 프로필 로딩 스켈레톤 |
| `src/components/ui/skeleton.tsx` | 스켈레톤 UI 컴포넌트 |
| `src/components/ui/empty-state.tsx` | 빈 상태 공통 컴포넌트 |

### 검증 체크리스트
- [ ] 홈페이지 스크롤 시 각 섹션 순차 fade-in (60fps)
- [ ] `/cities` 진입 시 로딩 스켈레톤 표시
- [ ] 각 페이지 `<title>` 올바르게 설정
- [ ] `/cities/seoul` title = "서울 - 도시 정보 | CityTrip"
- [ ] `/nonexistent` 접근 시 커스텀 404 표시
- [ ] 404 "홈으로 돌아가기" 동작
- [ ] 검색 결과 없을 때 빈 상태 UI 표시
- [ ] 찜 없을 때 빈 상태 UI 표시
- [ ] 모바일/태블릿/데스크톱 전 페이지 정상 표시
- [ ] `next build` 에러 없이 완료

---

## 전체 파일 변경 요약

| Phase | 핵심 | 수정 파일 수 | 신규 파일 수 | 주요 기술 |
|---|---|---|---|---|
| 1 | 기반 정비 | 3 | 0 | CSS 수정, useState, usePathname |
| 2 | 인터랙션 강화 | 6 | 2 | IntersectionObserver, Context API, toast |
| 3 | 도시 페이지 | 4 | 9 | 동적 라우트, searchParams |
| 4 | 리뷰 시스템 | 4 | 9 | Context API, 모달 |
| 5 | 프로필 | 7 | 9 | localStorage, 조건부 렌더링 |
| 6 | 폴리싱 | 11 | 9 | CSS 애니메이션, metadata API |
