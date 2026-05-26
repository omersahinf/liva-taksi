export const SITE = {
  name: "Liva Taksi",
  brand: "LIVA TAKSİ",
  city: "Mersin",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://livataksi.com",
  phone: process.env.NEXT_PUBLIC_PHONE ?? "+905555555555",
  phoneDisplay: process.env.NEXT_PUBLIC_PHONE_DISPLAY ?? "0 555 555 55 55",
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP ?? "905555555555",
  whatsappMessage:
    "Merhaba, Liva Taksi'den taksi istiyorum. Konumum: ",
  email: "iletisim@livataksi.com",
  founded: 2015,
  geo: {
    region: "TR-33",
    placename: "Mersin, Türkiye",
    latitude: 36.8121,
    longitude: 34.6415,
  },
} as const;

export const REGIONS = [
  "Yenişehir",
  "Mezitli",
  "Akdeniz",
  "Toroslar",
  "Erdemli",
  "Tarsus",
  "Silifke",
  "Anamur",
  "Bozyazı",
  "Aydıncık",
  "Çamlıyayla",
  "Gülnar",
] as const;

export const AIRPORT_PRICES = [
  { from: "Mersin Merkez", to: "Çukurova Havalimanı", price: "2.250 ₺", duration: "55 dk" },
  { from: "Mersin Merkez", to: "Adana Havalimanı", price: "1.850 ₺", duration: "70 dk" },
  { from: "Mezitli", to: "Çukurova Havalimanı", price: "2.450 ₺", duration: "1 sa 5 dk" },
  { from: "Erdemli", to: "Çukurova Havalimanı", price: "2.850 ₺", duration: "1 sa 25 dk" },
  { from: "Tarsus", to: "Adana Havalimanı", price: "1.450 ₺", duration: "45 dk" },
  { from: "Silifke", to: "Çukurova Havalimanı", price: "3.450 ₺", duration: "1 sa 55 dk" },
] as const;

export const INTERCITY_PRICES = [
  { route: "Mersin → Adana", price: "1.450 ₺", duration: "1 sa 10 dk" },
  { route: "Mersin → Tarsus", price: "750 ₺", duration: "35 dk" },
  { route: "Mersin → Silifke", price: "1.850 ₺", duration: "1 sa 20 dk" },
  { route: "Mersin → Anamur", price: "3.250 ₺", duration: "3 sa 20 dk" },
  { route: "Mersin → Antalya", price: "6.500 ₺", duration: "6 sa 30 dk" },
  { route: "Mersin → Konya", price: "5.250 ₺", duration: "4 sa 30 dk" },
] as const;

export const FAQS = [
  {
    q: "Fiyatlar sabit mi yoksa taksimetre mi?",
    a: "Şehir içi yolculuklarda taksimetre kullanılır. Havalimanı transferleri ve şehirler arası yolculuklarda ise net sabit fiyat veririz; siz binmeden önce fiyatı bilirsiniz, sürpriz olmaz.",
  },
  {
    q: "Çağırdığımda ne kadar sürede gelirsiniz?",
    a: "Mersin merkez içinde ortalama 5-10 dakika içinde kapınızdayız. Yoğun saatlerde bu süre 15 dakikaya kadar çıkabilir; aradığınızda size net süreyi söyleriz.",
  },
  {
    q: "Kredi kartı ile ödeme yapabilir miyim?",
    a: "Evet. Nakit, kredi kartı ve havale ile ödeme kabul ediyoruz. Havalimanı transferlerinde isterseniz rezervasyon sırasında ön ödeme de alabilirsiniz.",
  },
  {
    q: "Bebek koltuğu veya bagaj için ekstra ücret var mı?",
    a: "Bebek koltuğu talebinizi rezervasyon sırasında bildirirseniz ücretsiz olarak hazırlarız. Normal bagajlar için ekstra ücret alınmaz.",
  },
  {
    q: "Havalimanına gece geç saatte rezervasyon yapabilir miyim?",
    a: "7 gün 24 saat hizmet veriyoruz. Sabah erken uçuş veya gece geç iniş için tek yapmanız gereken rezervasyon vermek; biz dakika dakika takip eder, kapınızda oluruz.",
  },
  {
    q: "Şehirler arası uzun yol için araç tipi nedir?",
    a: "Klimalı, geniş bagajlı, bakımlı ticari taksilerimizle yola çıkıyoruz. Talep ederseniz daha geniş araç (minivan / VIP) seçeneklerimiz de mevcuttur.",
  },
] as const;
