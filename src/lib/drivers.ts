export interface Driver {
  id: number;
  name: string;
  years: number;
  languages: string[];
  rides: number;
  rating: number;
  vehicle: string;
  plate: string;
  speciality: string;
  photo: string;
}

export const DRIVERS: Driver[] = [
  {
    id: 1,
    name: "Mehmet Yıldırım",
    years: 18,
    languages: ["TR", "EN", "DE"],
    rides: 14200,
    rating: 4.97,
    vehicle: "Mercedes E-Class · 2023",
    plate: "33 LV 001",
    speciality: "Havalimanı & VIP",
    photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80&auto=format&fit=crop",
  },
  {
    id: 2,
    name: "Hasan Köse",
    years: 22,
    languages: ["TR", "EN"],
    rides: 21500,
    rating: 4.95,
    vehicle: "Mercedes Vito · 2024",
    plate: "33 LV 007",
    speciality: "Şehirler arası uzun yol",
    photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600&q=80&auto=format&fit=crop",
  },
  {
    id: 3,
    name: "İbrahim Kara",
    years: 12,
    languages: ["TR", "EN", "AR"],
    rides: 9800,
    rating: 4.96,
    vehicle: "Toyota Corolla · 2023",
    plate: "33 LV 014",
    speciality: "Şehir içi & turist rehberi",
    photo: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=600&q=80&auto=format&fit=crop",
  },
  {
    id: 4,
    name: "Ömer Şahin",
    years: 8,
    languages: ["TR", "EN"],
    rides: 6400,
    rating: 4.94,
    vehicle: "Mercedes E-Class · 2024",
    plate: "33 LV 022",
    speciality: "Gece transferi",
    photo: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=600&q=80&auto=format&fit=crop",
  },
];
