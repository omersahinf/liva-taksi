export interface Location {
  id: string;
  name: string;
  km: number;
  coast: boolean;
  type: "district" | "airport" | "intercity";
}

export const LOCATIONS: Location[] = [
  { id: "anamur",       name: "Anamur",               km: 0,   coast: true,  type: "district" },
  { id: "bozyazi",      name: "Bozyazı",              km: 22,  coast: true,  type: "district" },
  { id: "aydincik",     name: "Aydıncık",             km: 52,  coast: true,  type: "district" },
  { id: "gulnar",       name: "Gülnar",               km: 78,  coast: false, type: "district" },
  { id: "silifke",      name: "Silifke",              km: 130, coast: true,  type: "district" },
  { id: "erdemli",      name: "Erdemli",              km: 180, coast: true,  type: "district" },
  { id: "camliyayla",   name: "Çamlıyayla",           km: 195, coast: false, type: "district" },
  { id: "mezitli",      name: "Mezitli",              km: 205, coast: true,  type: "district" },
  { id: "yenisehir",    name: "Yenişehir (Merkez)",   km: 218, coast: true,  type: "district" },
  { id: "akdeniz",      name: "Akdeniz",              km: 220, coast: true,  type: "district" },
  { id: "toroslar",     name: "Toroslar",             km: 222, coast: false, type: "district" },
  { id: "tarsus",       name: "Tarsus",               km: 248, coast: true,  type: "district" },
  { id: "cukurova_hav", name: "Çukurova Havalimanı",  km: 290, coast: false, type: "airport"  },
  { id: "adana_hav",    name: "Adana Havalimanı",     km: 278, coast: false, type: "airport"  },
];

export const INTERCITY = [
  { id: "adana",     name: "Adana",     km: 70  },
  { id: "antalya",   name: "Antalya",   km: 480 },
  { id: "konya",     name: "Konya",     km: 350 },
  { id: "ankara",    name: "Ankara",    km: 480 },
  { id: "gaziantep", name: "Gaziantep", km: 290 },
  { id: "kayseri",   name: "Kayseri",   km: 320 },
];
