"use server";

import { SITE } from "@/lib/site";

export type BookingState = {
  ok: boolean;
  message: string;
};

function escape(value: string) {
  return value.replace(/[<>&"']/g, (c) => `&#${c.charCodeAt(0)};`);
}

export async function submitBooking(
  _prev: BookingState,
  formData: FormData,
): Promise<BookingState> {
  const honeypot = String(formData.get("website") ?? "");
  if (honeypot) {
    return { ok: true, message: "Talebiniz alındı." };
  }

  const fullName = String(formData.get("fullName") ?? "").trim();
  const phone = String(formData.get("phone") ?? "").trim();
  const date = String(formData.get("date") ?? "").trim();
  const time = String(formData.get("time") ?? "").trim();
  const from = String(formData.get("from") ?? "").trim();
  const to = String(formData.get("to") ?? "").trim();
  const passengers = String(formData.get("passengers") ?? "1").trim();
  const note = String(formData.get("note") ?? "").trim();

  if (!fullName || !phone || !date || !time || !from || !to) {
    return { ok: false, message: "Lütfen zorunlu alanları doldurun." };
  }

  if (!/^[0-9+\s()-]{7,20}$/.test(phone)) {
    return { ok: false, message: "Geçerli bir telefon numarası girin." };
  }

  const apiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.RESERVATION_TO_EMAIL;
  const fromEmail = process.env.RESERVATION_FROM_EMAIL ?? "rezervasyon@livataksi.com";

  const subject = `Yeni Rezervasyon · ${fullName} · ${date} ${time}`;
  const html = `
    <h2>Yeni havalimanı transferi talebi</h2>
    <p><strong>Ad Soyad:</strong> ${escape(fullName)}</p>
    <p><strong>Telefon:</strong> <a href="tel:${escape(phone)}">${escape(phone)}</a></p>
    <p><strong>Tarih / Saat:</strong> ${escape(date)} ${escape(time)}</p>
    <p><strong>Nereden:</strong> ${escape(from)}</p>
    <p><strong>Nereye:</strong> ${escape(to)}</p>
    <p><strong>Yolcu sayısı:</strong> ${escape(passengers)}</p>
    ${note ? `<p><strong>Not:</strong> ${escape(note)}</p>` : ""}
    <hr />
    <p style="color:#666;font-size:12px">${SITE.name} rezervasyon formu</p>
  `;

  if (!apiKey || !toEmail) {
    console.log("[booking] (e-posta gönderilemedi — env eksik)", {
      fullName, phone, date, time, from, to, passengers, note,
    });
    return {
      ok: true,
      message: "Talebiniz alındı. Size birazdan döneceğiz. (Hızlı dönüş için bizi de arayabilirsiniz.)",
    };
  }

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: `${SITE.name} <${fromEmail}>`,
        to: [toEmail],
        reply_to: undefined,
        subject,
        html,
      }),
    });

    if (!res.ok) {
      const text = await res.text();
      console.error("[booking] resend error", res.status, text);
      return {
        ok: false,
        message: "Şu an talebinizi alamadık. Lütfen doğrudan arayın.",
      };
    }
  } catch (err) {
    console.error("[booking] fetch error", err);
    return {
      ok: false,
      message: "Bir hata oluştu. Lütfen doğrudan arayın.",
    };
  }

  return {
    ok: true,
    message: "Rezervasyon talebiniz alındı. En kısa sürede sizinle iletişime geçeceğiz.",
  };
}
