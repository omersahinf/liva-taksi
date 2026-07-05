export interface Capability {
  icon: string;
  title: string;
  desc: string;
}

export const CAPABILITIES: Capability[] = [
  {
    icon: "globe",
    title: "Çok Dilli Şoförler",
    desc: "İngilizce, Almanca ve Arapça bilen şoför kadromuzla turist ve iş seyahatlerinde rahat iletişim.",
  },
  {
    icon: "shield",
    title: "Sigortalı & Plakalı",
    desc: "Tüm araçlar kasko + ferdi kaza sigortalı. Resmi taksi plakası, kayıtlı şoför.",
  },
  {
    icon: "clock",
    title: "7/24 Operasyon",
    desc: "Gece sabah fark etmez. Operasyon merkezimiz 24 saat aktif, ortalama 90 saniyede cevap.",
  },
  {
    icon: "receipt",
    title: "Kurumsal Faturalı",
    desc: "İşletmeler için aylık fatura, dijital makbuz, KDV dahil sözleşmeli çalışma.",
  },
  {
    icon: "card",
    title: "Tüm Ödemeler",
    desc: "Kart, nakit, havale, IBAN. Yurt dışı kart kabul edilir. Ön ödemeli rezervasyon mümkün.",
  },
  {
    icon: "luggage",
    title: "Karşılama Hizmeti",
    desc: "Havalimanında isminize özel tabela, bagaj yardımı, çocuk koltuğu ücretsiz.",
  },
];
