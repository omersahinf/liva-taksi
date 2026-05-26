# Liva Taksi — livataksi.com

Mersin'in 7/24 güvenilir taksi hizmeti için Next.js 15 + Tailwind CSS landing site.

## Geliştirme

```bash
npm install
npm run dev          # http://localhost:3000
npm run build        # production build
npm start            # production server
```

## Klasör yapısı

```
src/
├─ app/                      # App Router sayfaları (her route bir klasör)
│  ├─ page.tsx               # / (ana sayfa, tüm bölümler)
│  ├─ havalimani-transferi/  # /havalimani-transferi + booking action
│  ├─ sehirler-arasi/
│  ├─ iletisim/
│  ├─ gizlilik/
│  ├─ kullanim-kosullari/
│  ├─ layout.tsx             # root layout, fonts, JSON-LD
│  ├─ sitemap.ts, robots.ts  # otomatik üretilen
│  └─ globals.css            # tasarım tokenları + base styles
├─ components/               # feature/surface bazlı klasörler
│  ├─ hero/, header/, footer/, trust/, services/, regions/,
│  │  airport/, how/, testimonials/, faq/, contact/, ui/
│  └─ ui/CallButton.tsx, WhatsAppButton.tsx, FloatingCallBar.tsx
└─ lib/
   ├─ site.ts                # SITE bilgileri, REGIONS, AIRPORT_PRICES, FAQS
   ├─ schema.ts              # JSON-LD: LocalBusiness, FAQPage, Breadcrumb
   └─ seo.ts                 # pageMetadata helper
```

## Yayına Almadan Önce

`.env.local` oluştur (referans için `.env.example`):

```env
NEXT_PUBLIC_SITE_URL=https://livataksi.com
NEXT_PUBLIC_PHONE=+905XXXXXXXXX
NEXT_PUBLIC_PHONE_DISPLAY=0 5XX XXX XX XX
NEXT_PUBLIC_WHATSAPP=905XXXXXXXXX
RESEND_API_KEY=re_xxx
RESERVATION_TO_EMAIL=baba@livataksi.com
RESERVATION_FROM_EMAIL=rezervasyon@livataksi.com
```

**Numarayı/fiyatları güncelle:**

| Konu | Dosya |
|------|-------|
| Telefon, WhatsApp, e-posta | `.env.local` (NEXT_PUBLIC_* değerleri) |
| Havalimanı sabit fiyatları | `src/lib/site.ts` → `AIRPORT_PRICES` |
| Şehirler arası fiyatlar | `src/lib/site.ts` → `INTERCITY_PRICES` |
| Hizmet bölgeleri | `src/lib/site.ts` → `REGIONS` |
| Sıkça Sorulanlar | `src/lib/site.ts` → `FAQS` |
| Müşteri yorumları | `src/components/testimonials/Testimonials.tsx` |

## Vercel'e Deploy

1. GitHub'a push et
2. [vercel.com/new](https://vercel.com/new) → projeyi import et
3. Environment variables ekle (yukarıdaki `.env` değerleri)
4. Deploy
5. Settings → Domains → `livataksi.com` ekle
6. Domain sağlayıcıda DNS kayıtları:
   - `A` → `76.76.21.21`
   - `CNAME www` → `cname.vercel-dns.com`
7. SSL otomatik kurulur (Let's Encrypt)

## Yayın Sonrası Checklist

- [ ] Google Search Console — domain doğrulama + sitemap submit (`/sitemap.xml`)
- [ ] [Google Business Profile](https://business.google.com/) — fiziksel işletme kaydı
- [ ] Google Analytics 4 — site eklenecek (henüz GTM kod eklenmedi)
- [ ] Google Ads conversion tag — telefon/WhatsApp tıklama event'leri için
- [ ] [Rich Results Test](https://search.google.com/test/rich-results) — LocalBusiness + FAQ schema kontrolü
- [ ] [PageSpeed Insights](https://pagespeed.web.dev/) — mobil 90+ doğrulama
- [ ] Telefon, WhatsApp, rezervasyon formu — gerçek cihazda end-to-end test

## SEO Notları

- Tüm sayfalarda unique `<title>` ve `<meta description>` (Next metadata API)
- `LocalBusiness` + `TaxiService` JSON-LD (root layout'ta global)
- `FAQPage` JSON-LD ana sayfa ve havalimanı sayfasında
- `BreadcrumbList` alt sayfalarda
- Türkçe `lang="tr"`, `geo.region="TR-33"`
- Otomatik sitemap.xml, robots.txt, Open Graph, Twitter Card

## Performans

Build çıktısı (sıkıştırılmış):
- Anasayfa: 110 kB First Load JS (hedef <150kB)
- Tüm sayfalar statik (SSG)
- Inter + Manrope font'ları `next/font` ile otomatik optimize ediliyor

## Lisans

Tüm hakları Liva Taksi'ye aittir.
