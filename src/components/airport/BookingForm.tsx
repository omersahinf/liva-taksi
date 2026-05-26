"use client";

import { useActionState } from "react";
import { submitBooking, type BookingState } from "@/app/havalimani-transferi/actions";

const initial: BookingState = { ok: false, message: "" };

const inputCls =
  "w-full rounded-xl border border-line bg-white px-4 py-3 text-ink placeholder:text-muted focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30 transition-all";
const labelCls = "block text-sm font-display font-semibold text-ink mb-1.5";

export function BookingForm() {
  const [state, formAction, pending] = useActionState(submitBooking, initial);

  if (state.ok && state.message) {
    return (
      <div className="rounded-3xl bg-success/10 border border-success/30 p-8 text-center">
        <div className="mx-auto grid place-items-center h-14 w-14 rounded-full bg-success text-white">
          <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="mt-5 font-display font-extrabold text-2xl text-ink">Talebiniz Alındı</h3>
        <p className="mt-3 text-muted max-w-md mx-auto leading-relaxed">{state.message}</p>
      </div>
    );
  }

  return (
    <form action={formAction} className="rounded-3xl bg-white border border-line shadow-soft p-6 sm:p-8 grid gap-5">
      {/* Honeypot — hidden from real users */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />

      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="fullName" className={labelCls}>Ad Soyad *</label>
          <input id="fullName" name="fullName" required className={inputCls} placeholder="Adınız ve soyadınız" />
        </div>
        <div>
          <label htmlFor="phone" className={labelCls}>Telefon *</label>
          <input id="phone" name="phone" type="tel" required className={inputCls} placeholder="0 5XX XXX XX XX" />
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="date" className={labelCls}>Tarih *</label>
          <input id="date" name="date" type="date" required className={inputCls} />
        </div>
        <div>
          <label htmlFor="time" className={labelCls}>Saat *</label>
          <input id="time" name="time" type="time" required className={inputCls} />
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="from" className={labelCls}>Nereden *</label>
          <input id="from" name="from" required className={inputCls} placeholder="Örn. Yenişehir / Mersin" />
        </div>
        <div>
          <label htmlFor="to" className={labelCls}>Nereye *</label>
          <input id="to" name="to" required className={inputCls} placeholder="Örn. Çukurova Havalimanı" />
        </div>
      </div>

      <div className="grid sm:grid-cols-[120px_1fr] gap-5">
        <div>
          <label htmlFor="passengers" className={labelCls}>Yolcu</label>
          <select id="passengers" name="passengers" className={inputCls} defaultValue="1">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <option key={n} value={n}>{n} kişi</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="note" className={labelCls}>Not (isteğe bağlı)</label>
          <input id="note" name="note" className={inputCls} placeholder="Uçuş no, bagaj, bebek koltuğu vs." />
        </div>
      </div>

      {state.message && !state.ok && (
        <p className="text-sm text-red-600 bg-red-50 border border-red-100 rounded-xl px-4 py-3">{state.message}</p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-accent text-bg font-display font-bold py-4 text-base hover:bg-accent-strong transition-colors disabled:opacity-60 disabled:cursor-not-allowed shadow-glow"
      >
        {pending ? "Gönderiliyor..." : "Rezervasyon Talebi Gönder"}
      </button>

      <p className="text-xs text-muted text-center">
        Talebinizi aldığımızda en kısa sürede size dönüş yapılacaktır. Acil durumlar için doğrudan arayın.
      </p>
    </form>
  );
}
