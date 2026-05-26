import { SITE } from "@/lib/site";
import { CallButton } from "@/components/ui/CallButton";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

export function ContactCTA() {
  return (
    <section className="section">
      <div className="container">
        <div className="relative overflow-hidden rounded-3xl bg-bg text-white p-8 sm:p-12 lg:p-16">
          <div className="absolute -top-24 -right-24 h-96 w-96 rounded-full bg-accent/20 blur-3xl" aria-hidden />
          <div className="relative grid lg:grid-cols-[1.3fr_1fr] gap-10 items-center">
            <div>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl tracking-tight leading-tight">
                Yola çıkmaya hazır mısınız?
              </h2>
              <p className="mt-4 text-white/75 max-w-lg text-lg">
                Şu an arayın, en kısa sürede kapınızda olalım. 7 gün 24 saat hizmetinizdeyiz.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <CallButton size="xl" showNumber />
                <WhatsAppButton size="xl" variant="outline" />
              </div>
            </div>

            <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-6 backdrop-blur">
              <p className="text-white/60 text-xs uppercase tracking-widest font-display font-bold">İletişim</p>
              <ul className="mt-4 space-y-3 text-white">
                <li className="flex items-center gap-3">
                  <span className="grid place-items-center h-9 w-9 rounded-lg bg-white/10">
                    <svg viewBox="0 0 24 24" className="h-4 w-4 text-accent" fill="currentColor"><path d="M20 15.5c-1.3 0-2.5-.2-3.7-.6-.4-.1-.8 0-1.1.3l-2.2 2.2a15.1 15.1 0 0 1-6.6-6.6l2.2-2.2c.3-.3.4-.7.3-1.1-.4-1.2-.6-2.4-.6-3.7 0-.6-.4-1-1-1H4c-.6 0-1 .4-1 1 0 9.4 7.6 17 17 17 .6 0 1-.4 1-1v-3.5c0-.5-.4-.9-1-.9z"/></svg>
                  </span>
                  <a href={`tel:${SITE.phone}`} className="font-display font-bold text-lg hover:text-accent transition-colors">{SITE.phoneDisplay}</a>
                </li>
                <li className="flex items-center gap-3">
                  <span className="grid place-items-center h-9 w-9 rounded-lg bg-white/10">
                    <svg viewBox="0 0 24 24" className="h-4 w-4 text-success" fill="currentColor"><path d="M17.5 14.4c-.3-.1-1.7-.9-2-1-.3-.1-.5-.1-.7.1-.2.3-.7 1-.9 1.2-.2.2-.3.2-.6.1s-1.3-.5-2.4-1.5c-.9-.8-1.5-1.8-1.7-2-.2-.3 0-.5.1-.6l.4-.5c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5L9.1 7c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3c.1.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.1-.3-.2-.6-.4z"/></svg>
                  </span>
                  <a href={`https://wa.me/${SITE.whatsapp}`} target="_blank" rel="noreferrer noopener" className="font-display font-semibold hover:text-success transition-colors">WhatsApp ile yaz</a>
                </li>
                <li className="flex items-center gap-3">
                  <span className="grid place-items-center h-9 w-9 rounded-lg bg-white/10">
                    <svg viewBox="0 0 24 24" className="h-4 w-4 text-accent" fill="currentColor"><path d="M12 2a8 8 0 0 0-8 8c0 5.4 7 11.5 7.3 11.8.4.3 1 .3 1.4 0C13 21.5 20 15.4 20 10a8 8 0 0 0-8-8zm0 11a3 3 0 1 1 0-6 3 3 0 0 1 0 6z"/></svg>
                  </span>
                  <span>Mersin · 7/24 aktif</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
