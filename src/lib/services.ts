export interface Service {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  bullets: string[];
  photo: string;
}

export const SERVICES: Service[] = [
  {
    id: "airport",
    title: "Havalimanı Transferi",
    subtitle: "Sabit fiyat · uçuş takibi · 7/24",
    description:
      "Çukurova ve Adana havalimanlarına net fiyat. Uçuşunuzu sistemden takip eder, gecikme olsa bile bekleriz. Karşılama tabelası ve bagaj yardımı dahil.",
    bullets: [
      "Net sabit fiyat — sürpriz yok",
      "Uçuş takibi & gecikme garantisi",
      "İsme özel karşılama tabelası",
      "İngilizce konuşan şoför seçeneği",
    ],
    photo: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=1400&q=80&auto=format&fit=crop",
  },
  {
    id: "city",
    title: "Şehir İçi Taksi",
    subtitle: "Taksimetre · 5-10 dk · resmi",
    description:
      "Mersin'in tüm ilçelerinde taksimetre ile dakik servis. Tek aramayla 5-10 dakikada kapınızda. Kart, nakit, havale — tüm ödeme yöntemleri.",
    bullets: [
      "5-10 dakika ortalama ulaşım",
      "Taksimetre — resmi tarife",
      "Kart, nakit, havale kabul",
      "Bebek koltuğu ücretsiz",
    ],
    photo: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=1400&q=80&auto=format&fit=crop",
  },
  {
    id: "intercity",
    title: "Şehirler Arası",
    subtitle: "Sabit fiyat · konforlu · VIP seçenek",
    description:
      "Adana, Antalya, Konya, Ankara — Türkiye'nin her yerine sabit fiyat. Mercedes E-Class, Vito ve VIP araç seçenekleri. Profesyonel şoför.",
    bullets: [
      "Sabit fiyat — KM yarıda kesilmez",
      "Mercedes E-Class & Vito seçeneği",
      "Mola ve konaklama yardımı",
      "Faturalı çalışma — kurumsal hesap",
    ],
    photo: "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=1400&q=80&auto=format&fit=crop",
  },
];
