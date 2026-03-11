export interface City {
  slug: string;
  name: string;
  englishName: string;
  country: string;
  flag: string;
  continent: string;
  description: string;
  imageEmoji: string;
  temperature: string;
  weather: string;
  weatherIcon: string;
  rating: number;
  reviewCount: number;
  tags: string[];
  monthlyCost: {
    total: string;
    rent: string;
    food: string;
    transport: string;
  };
  internetSpeed: string;
  visa: string;
  safety: string;
  coworkingSpaces: CoworkingSpace[];
  highlights: string[];
  bestMonths: string[];
}

export interface CoworkingSpace {
  name: string;
  price: string;
  rating: number;
  features: string[];
}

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
