import { pageMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Kullanım Koşulları",
  description: `${SITE.name} web sitesi kullanım koşulları ve hizmet şartları.`,
  path: "/kullanim-kosullari",
});

export default function TermsPage() {
  return (
    <article className="section">
      <div className="container max-w-3xl">
        <h1 className="font-display font-extrabold text-ink text-4xl tracking-tight">Kullanım Koşulları</h1>
        <p className="mt-3 text-muted">Son güncelleme: {new Date().toLocaleDateString("tr-TR")}</p>

        <div className="mt-8 space-y-6 text-ink leading-relaxed">
          <p>
            Bu web sitesini ({SITE.url}) kullanarak aşağıdaki şartları kabul etmiş sayılırsınız.
          </p>

          <h2 className="font-display font-bold text-2xl mt-8">Hizmet kapsamı</h2>
          <p>
            {SITE.name}, Mersin merkezli bir taksi ve transfer hizmeti sağlayıcısıdır.
            Web sitesi üzerinden iletilen rezervasyon talepleri öneri niteliğinde olup,
            kesinleşme için telefon onayı gerekir.
          </p>

          <h2 className="font-display font-bold text-2xl mt-8">Fiyat ve iptal</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>Sitede yayınlanan sabit fiyatlar standart araç ve tek yön içindir.</li>
            <li>Gece 24:00–06:00 arası %20 ek ücret uygulanır.</li>
            <li>Rezervasyondan en az 1 saat öncesine kadar yapılan iptaller ücretsizdir.</li>
            <li>Şoför geldiği halde gerçekleşmeyen yolculuklarda hizmet bedeli kısmen alınabilir.</li>
          </ul>

          <h2 className="font-display font-bold text-2xl mt-8">Sorumluluk</h2>
          <p>
            {SITE.name} sigortalı araçlarla hizmet verir. Beklenmeyen trafik koşulları veya hava şartlarından kaynaklanan
            gecikmelerden sorumlu tutulamaz; bununla birlikte uçuş takibi yaparak mümkün olan en iyi hizmeti sunmaya gayret eder.
          </p>

          <h2 className="font-display font-bold text-2xl mt-8">İletişim</h2>
          <p>
            Sorularınız için: <a href={`mailto:${SITE.email}`} className="text-accent-strong font-semibold hover:underline">{SITE.email}</a> veya <a href={`tel:${SITE.phone}`} className="text-accent-strong font-semibold hover:underline">{SITE.phoneDisplay}</a>
          </p>
        </div>
      </div>
    </article>
  );
}
