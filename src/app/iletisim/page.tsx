import { pageMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";
import { CallButton } from "@/components/ui/CallButton";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

export const metadata = pageMetadata({
  title: "İletişim",
  description: `${SITE.name} ile iletişime geçin. 7/24 telefon ve WhatsApp hattı, Mersin'in tüm ilçelerine hizmet.`,
  path: "/iletisim",
});

export default function ContactPage() {
  return (
    <section className="section">
      <div className="container grid lg:grid-cols-[1fr_1fr] gap-10">
        <div>
          <p className="text-accent-strong font-display font-bold text-sm uppercase tracking-widest">İletişim</p>
          <h1 className="mt-2 font-display font-extrabold text-ink text-4xl sm:text-5xl tracking-tight">
            Bizimle iletişime geçin.
          </h1>
          <p className="mt-4 text-muted text-lg max-w-md leading-relaxed">
            7 gün 24 saat hizmetinizdeyiz. Telefon, WhatsApp veya e-posta — size en uygun kanaldan ulaşın.
          </p>

          <div className="mt-8 space-y-5">
            <a href={`tel:${SITE.phone}`} className="flex items-center gap-4 p-5 rounded-2xl border border-line bg-white hover:border-accent transition-colors">
              <span className="grid place-items-center h-12 w-12 rounded-xl bg-accent text-bg">
                <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor"><path d="M20 15.5c-1.3 0-2.5-.2-3.7-.6-.4-.1-.8 0-1.1.3l-2.2 2.2a15.1 15.1 0 0 1-6.6-6.6l2.2-2.2c.3-.3.4-.7.3-1.1-.4-1.2-.6-2.4-.6-3.7 0-.6-.4-1-1-1H4c-.6 0-1 .4-1 1 0 9.4 7.6 17 17 17 .6 0 1-.4 1-1v-3.5c0-.5-.4-.9-1-.9z"/></svg>
              </span>
              <div>
                <p className="text-xs text-muted uppercase tracking-wider font-display font-bold">Telefon · 7/24</p>
                <p className="font-display font-extrabold text-ink text-xl mt-0.5">{SITE.phoneDisplay}</p>
              </div>
            </a>

            <a href={`https://wa.me/${SITE.whatsapp}`} target="_blank" rel="noreferrer noopener" className="flex items-center gap-4 p-5 rounded-2xl border border-line bg-white hover:border-success transition-colors">
              <span className="grid place-items-center h-12 w-12 rounded-xl bg-success text-white">
                <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor"><path d="M17.5 14.4c-.3-.1-1.7-.9-2-1-.3-.1-.5-.1-.7.1-.2.3-.7 1-.9 1.2-.2.2-.3.2-.6.1s-1.3-.5-2.4-1.5c-.9-.8-1.5-1.8-1.7-2-.2-.3 0-.5.1-.6l.4-.5c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5L9.1 7c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3c.1.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.1-.3-.2-.6-.4z"/></svg>
              </span>
              <div>
                <p className="text-xs text-muted uppercase tracking-wider font-display font-bold">WhatsApp</p>
                <p className="font-display font-extrabold text-ink text-xl mt-0.5">Hemen yaz</p>
              </div>
            </a>

            <a href={`mailto:${SITE.email}`} className="flex items-center gap-4 p-5 rounded-2xl border border-line bg-white hover:border-bg transition-colors">
              <span className="grid place-items-center h-12 w-12 rounded-xl bg-bg text-accent">
                <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2zm0 0l8 8 8-8" /></svg>
              </span>
              <div>
                <p className="text-xs text-muted uppercase tracking-wider font-display font-bold">E-posta</p>
                <p className="font-display font-bold text-ink text-lg mt-0.5">{SITE.email}</p>
              </div>
            </a>
          </div>

          <div className="mt-8 flex gap-3">
            <CallButton size="lg" />
            <WhatsAppButton size="lg" />
          </div>
        </div>

        <div className="rounded-3xl overflow-hidden border border-line bg-[#FAFBFC] min-h-[400px]">
          <iframe
            src="https://www.google.com/maps?q=Mersin&z=11&output=embed"
            title="Mersin haritası"
            width="100%"
            height="100%"
            style={{ border: 0, minHeight: 500 }}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}
