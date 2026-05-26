import { pageMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Gizlilik Politikası",
  description: `${SITE.name} gizlilik politikası ve KVKK aydınlatma metni.`,
  path: "/gizlilik",
});

export default function PrivacyPage() {
  return (
    <article className="section">
      <div className="container max-w-3xl prose-content">
        <h1 className="font-display font-extrabold text-ink text-4xl tracking-tight">Gizlilik Politikası</h1>
        <p className="mt-3 text-muted">Son güncelleme: {new Date().toLocaleDateString("tr-TR")}</p>

        <div className="mt-8 space-y-6 text-ink leading-relaxed">
          <p>
            {SITE.name} olarak ziyaretçilerimizin ve müşterilerimizin kişisel verilerinin güvenliğine önem veriyoruz.
            Bu metin, web sitemizden topladığımız bilgileri ve bu bilgileri nasıl kullandığımızı açıklar.
          </p>

          <h2 className="font-display font-bold text-2xl mt-8">Topladığımız bilgiler</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>Rezervasyon formu üzerinden bize ilettiğiniz ad, telefon, e-posta, tarih, güzergah bilgileri</li>
            <li>Telefon veya WhatsApp ile bizimle iletişime geçtiğinizde paylaştığınız bilgiler</li>
            <li>Web sitemizi ziyaret ettiğinizde otomatik olarak toplanan istatistiksel veriler (sayfa görüntüleme, cihaz türü vb.)</li>
          </ul>

          <h2 className="font-display font-bold text-2xl mt-8">Bilgileri nasıl kullanırız</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>Rezervasyonunuzu işleme almak ve size hizmet sunmak için</li>
            <li>Talep ettiğiniz hizmetle ilgili sizinle iletişime geçmek için</li>
            <li>Hizmet kalitemizi iyileştirmek amacıyla anonim analiz yapmak için</li>
          </ul>

          <h2 className="font-display font-bold text-2xl mt-8">Bilgilerin paylaşımı</h2>
          <p>
            Kişisel bilgilerinizi yasal zorunluluklar dışında üçüncü taraflarla paylaşmıyoruz. Tüm veriler güvenli biçimde saklanır.
          </p>

          <h2 className="font-display font-bold text-2xl mt-8">Haklarınız</h2>
          <p>
            KVKK kapsamında verilerinize erişme, düzeltme veya silme talebinde bulunabilirsiniz.
            Bunun için bizimle <a href={`mailto:${SITE.email}`} className="text-accent-strong font-semibold hover:underline">{SITE.email}</a> adresinden iletişime geçebilirsiniz.
          </p>

          <h2 className="font-display font-bold text-2xl mt-8">İletişim</h2>
          <p>
            Gizlilik politikamızla ilgili sorularınız için bizi arayabilir ({SITE.phoneDisplay}) veya e-posta gönderebilirsiniz.
          </p>
        </div>
      </div>
    </article>
  );
}
