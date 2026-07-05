export interface Review {
  name: string;
  role: string;
  rating: number;
  date: string;
  text: string;
}

export const REVIEWS: Review[] = [
  {
    name: "Ayşe K.",
    role: "Çukurova Hav. transferi",
    rating: 5,
    date: "3 hafta önce",
    text: "Sabah 04:30 uçuş için tam 04:00'da kapımdaydılar. Şoför Mehmet Bey çok kibar, araç tertemiz. Fiyat söz verdikleri gibi. Bir daha düşünmedim, telefonda kaydettim.",
  },
  {
    name: "James W.",
    role: "Turist · İngiltere",
    rating: 5,
    date: "1 ay önce",
    text: "We needed an English-speaking driver for a 3-day Mersin trip. İbrahim was professional, spoke fluent English, knew every spot. Absolutely recommend.",
  },
  {
    name: "Mehmet T.",
    role: "İş seyahati",
    rating: 5,
    date: "2 ay önce",
    text: "Şirket olarak yıllık ulaşımımızı Liva'ya verdik. Faturalı çalışıyorlar, dakika dakika geliyorlar. Mersin'de bu seviyede başka yer yok diyebilirim.",
  },
  {
    name: "Selin A.",
    role: "Düğün konvoyu",
    rating: 5,
    date: "1 ay önce",
    text: "Düğün günü gelin arabası ve aile konvoyu için 6 araç tuttuk. Saat saat planlı, hepsi aynı anda yerinde. Eline sağlık Hasan Bey.",
  },
  {
    name: "Burak Ö.",
    role: "Silifke gezisi",
    rating: 5,
    date: "2 hafta önce",
    text: "Aile ile Mersin'den Silifke turu. Fiyat baştan netti, sürpriz çıkmadı. Şoför Mehmet Abi yol boyunca yöre tarihi anlattı, çocuklar bayıldı.",
  },
  {
    name: "Ali D.",
    role: "Gece transferi",
    rating: 5,
    date: "3 hafta önce",
    text: "Gece 02:00'de Adana Havalimanı dönüşü. Tek arama, dakikasında bekliyordu. Mersin'de gece bu rahatlığı bulmak kolay değil.",
  },
];
