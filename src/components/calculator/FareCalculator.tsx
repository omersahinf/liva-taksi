"use client";

import { useState, useMemo } from "react";
import { SITE } from "@/lib/site";
import { LOCATIONS, INTERCITY } from "@/lib/locations";
import { calculateFare, calculateDuration } from "@/lib/pricing";
import { Icon } from "@/components/ui/Icon";

type VehicleType = "sedan" | "vito" | "vip";

interface FareCalculatorProps {
  embedded?: boolean;
  onClose?: () => void;
}

export function FareCalculator({ embedded = false, onClose }: FareCalculatorProps) {
  const allPlaces = useMemo(() => {
    const center = LOCATIONS.find(l => l.id === "yenisehir")!;
    const intercityAsPlaces = INTERCITY.map(c => ({
      id: c.id, name: c.name,
      km: center.km + c.km,
      coast: false,
      type: "intercity" as const,
    }));
    return [...LOCATIONS, ...intercityAsPlaces];
  }, []);

  const [from, setFrom] = useState("yenisehir");
  const [to, setTo]     = useState("cukurova_hav");
  const [passengers, setPassengers] = useState(2);
  const [night, setNight] = useState(false);
  const [vehicle, setVehicle] = useState<VehicleType>("sedan");

  const fromP = allPlaces.find(p => p.id === from)!;
  const toP   = allPlaces.find(p => p.id === to)!;

  const distance = Math.abs(fromP.km - toP.km);
  const isAirport = fromP.type === "airport" || toP.type === "airport";
  const baseFare  = calculateFare(fromP.km, toP.km, isAirport, night);
  const multiplier = vehicle === "vito" ? 1.25 : vehicle === "vip" ? 1.55 : 1;
  const fare    = Math.round((baseFare * multiplier) / 50) * 50;
  const lowEnd  = Math.round((fare * 0.9) / 50) * 50;
  const highEnd = Math.round((fare * 1.1) / 50) * 50;
  const duration = calculateDuration(fromP.km, toP.km);

  const swap = () => { setFrom(to); setTo(from); };

  return (
    <div style={{
      position: "relative",
      borderRadius: embedded ? "var(--r-xl)" : 0,
      background: "linear-gradient(180deg, var(--bg-2) 0%, var(--bg) 100%)",
      border: "1px solid var(--line)",
      overflow: "hidden",
      color: "var(--cream)",
    }}>
      <div style={{
        position: "absolute", top: 0, left: 0, right: 0, height: 1,
        background: "linear-gradient(90deg, transparent, var(--gold), transparent)",
      }} />

      {onClose && (
        <button
          onClick={onClose}
          aria-label="Kapat"
          style={{
            position: "absolute", top: 18, right: 18, zIndex: 2,
            background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.12)",
            color: "var(--cream)", borderRadius: "var(--r-pill)",
            width: 36, height: 36, display: "grid", placeItems: "center",
            cursor: "pointer",
          }}
        >
          <Icon name="x" size={16} />
        </button>
      )}

      <div className="r-stack-tight" style={{
        display: "grid",
        gridTemplateColumns: embedded ? "1fr" : "1.2fr 1fr",
        gap: 0,
      }}>
        {/* Left — inputs */}
        <div style={{ padding: "40px 40px 32px" }}>
          <div className="eyebrow no-line">
            <span style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--gold)" }} />
            Tahmini Fiyat
          </div>
          <h3 className="display" style={{ fontSize: 36, marginTop: 12, marginBottom: 8 }}>
            Nereden, nereye?
          </h3>
          <p style={{ fontSize: 13, color: "rgba(245,241,232,0.55)", marginBottom: 32, lineHeight: 1.6 }}>
            Nokta seçin, anında tahmini fiyat görün. Net fiyat ve rezervasyon için{" "}
            <strong style={{ color: "var(--gold)" }}>{SITE.phoneDisplay}</strong>.
          </p>

          <div style={{ display: "grid", gap: 14 }}>
            {/* From/To with swap */}
            <div style={{ position: "relative" }}>
              <div style={{ display: "grid", gap: 8 }}>
                <LocationField label="Nereden" value={from} onChange={setFrom} places={allPlaces} iconColor="var(--gold)" />
                <LocationField label="Nereye"  value={to}   onChange={setTo}   places={allPlaces} iconColor="var(--cream)" />
              </div>
              <button
                onClick={swap}
                title="Yer değiştir"
                style={{
                  position: "absolute", right: 16, top: "50%", transform: "translateY(-50%)",
                  width: 36, height: 36, borderRadius: "50%",
                  background: "var(--bg)", border: "1px solid var(--gold)",
                  color: "var(--gold)", display: "grid", placeItems: "center",
                  cursor: "pointer", zIndex: 1,
                }}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <path d="M7 16V4M7 4l-3 3M7 4l3 3M17 8v12M17 20l-3-3M17 20l3-3" />
                </svg>
              </button>
            </div>

            {/* Vehicle */}
            <div>
              <div className="label" style={{ marginBottom: 10 }}>Araç Tipi</div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8 }}>
                {(["sedan", "vito", "vip"] as VehicleType[]).map((v) => (
                  <button
                    key={v}
                    onClick={() => setVehicle(v)}
                    style={{
                      padding: "12px 10px",
                      background: vehicle === v ? "rgba(212,175,55,0.12)" : "rgba(255,255,255,0.03)",
                      border: `1px solid ${vehicle === v ? "var(--gold)" : "rgba(255,255,255,0.10)"}`,
                      color: vehicle === v ? "var(--gold)" : "var(--cream)",
                      borderRadius: "var(--r-sm)",
                      cursor: "pointer", fontFamily: "inherit", textAlign: "center",
                      transition: "all 0.2s",
                    }}
                  >
                    <div style={{ fontSize: 13, fontWeight: 600 }}>{v === "sedan" ? "Sedan" : v === "vito" ? "Vito" : "VIP"}</div>
                    <div style={{ fontSize: 10, opacity: 0.6, marginTop: 2 }}>
                      {v === "sedan" ? "1-4 kişi" : v === "vito" ? "5-8 kişi" : "Mercedes"}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Options */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginTop: 4 }}>
              <div>
                <div className="label">Yolcu</div>
                <div style={{
                  display: "flex", alignItems: "center",
                  background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.10)",
                  borderRadius: "var(--r-md)", padding: 6,
                }}>
                  <button
                    onClick={() => setPassengers(Math.max(1, passengers - 1))}
                    aria-label="Yolcu azalt"
                    style={{ width: 30, height: 30, borderRadius: "var(--r-sm)", background: "rgba(255,255,255,0.06)", border: 0, color: "var(--cream)", cursor: "pointer" }}
                  >
                    <Icon name="minus" size={14} />
                  </button>
                  <div style={{ flex: 1, textAlign: "center", fontWeight: 600 }}>{passengers} kişi</div>
                  <button
                    onClick={() => setPassengers(Math.min(8, passengers + 1))}
                    aria-label="Yolcu artır"
                    style={{ width: 30, height: 30, borderRadius: "var(--r-sm)", background: "rgba(255,255,255,0.06)", border: 0, color: "var(--cream)", cursor: "pointer" }}
                  >
                    <Icon name="plus" size={14} />
                  </button>
                </div>
              </div>
              <div>
                <div className="label">Saat</div>
                <button
                  onClick={() => setNight(!night)}
                  style={{
                    width: "100%", display: "flex", alignItems: "center", gap: 10,
                    background: night ? "rgba(212,175,55,0.10)" : "rgba(255,255,255,0.04)",
                    border: `1px solid ${night ? "var(--gold)" : "rgba(255,255,255,0.10)"}`,
                    color: "var(--cream)", padding: "11px 14px",
                    borderRadius: "var(--r-md)", cursor: "pointer",
                    fontFamily: "inherit", fontSize: 13,
                  }}
                >
                  <Icon name="moon" size={16} />
                  <span>Gece tarifesi</span>
                  <span style={{ marginLeft: "auto", fontSize: 11, color: night ? "var(--gold)" : "rgba(245,241,232,0.4)" }}>
                    {night ? "Açık" : "Kapalı"}
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right — result */}
        <div style={{
          position: "relative",
          padding: "40px 40px 32px",
          background: `
            radial-gradient(400px 300px at 80% 20%, rgba(212,175,55,0.10), transparent 70%),
            linear-gradient(180deg, rgba(212,175,55,0.04), transparent)
          `,
          borderLeft: embedded ? "none" : "1px solid var(--line)",
          borderTop: embedded ? "1px solid var(--line)" : "none",
        }}>
          {/* Route preview */}
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 24 }}>
            <span style={{ width: 8, height: 8, borderRadius: "50%", background: "var(--gold)", flexShrink: 0 }} />
            <div style={{ flex: 1, fontFamily: "var(--font-display)", fontSize: 17, color: "var(--cream)" }}>
              {fromP.name}
            </div>
          </div>
          <div style={{
            marginLeft: 3, paddingLeft: 4, borderLeft: "1px dashed rgba(212,175,55,0.4)",
            paddingTop: 4, paddingBottom: 4, marginTop: -16, marginBottom: -16,
            display: "flex", alignItems: "center",
          }}>
            <div className="tabular" style={{ fontSize: 11, color: "rgba(245,241,232,0.5)", marginLeft: 16, letterSpacing: "0.08em" }}>
              ~ {distance} KM · {duration}
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 32 }}>
            <span style={{ width: 12, height: 12, borderRadius: 2, background: "var(--cream)", transform: "rotate(45deg)", flexShrink: 0, marginLeft: -2 }} />
            <div style={{ flex: 1, fontFamily: "var(--font-display)", fontSize: 17, color: "var(--cream)" }}>
              {toP.name}
            </div>
          </div>

          {/* Price */}
          <div style={{
            marginTop: 36, padding: "24px 0",
            borderTop: "1px solid rgba(212,175,55,0.2)",
            borderBottom: "1px solid rgba(212,175,55,0.2)",
          }}>
            <div className="eyebrow no-line" style={{ color: "var(--gold)" }}>
              <Icon name="sparkle" size={14} />
              Tahmini Fiyat
            </div>
            <div className="display tabular" style={{ fontSize: 64, color: "var(--gold)", marginTop: 8, lineHeight: 1 }}>
              {fare.toLocaleString("tr-TR")} <span style={{ fontSize: 32, opacity: 0.7 }}>₺</span>
            </div>
            <div className="tabular" style={{ fontSize: 12, color: "rgba(245,241,232,0.5)", marginTop: 8 }}>
              Aralık:{" "}
              <strong style={{ color: "var(--cream)" }}>
                {lowEnd.toLocaleString("tr-TR")} – {highEnd.toLocaleString("tr-TR")} ₺
              </strong>
              {night && <span style={{ marginLeft: 8, color: "var(--gold)" }}>· %25 gece</span>}
              {vehicle !== "sedan" && <span style={{ marginLeft: 8, color: "var(--gold)" }}>· {vehicle === "vito" ? "+%25 Vito" : "+%55 VIP"}</span>}
            </div>
          </div>

          {/* Disclaimer */}
          <div style={{
            display: "flex", gap: 10, marginTop: 16,
            padding: "12px 14px",
            background: "rgba(255,255,255,0.03)",
            borderRadius: "var(--r-sm)",
            fontSize: 11.5,
            color: "rgba(245,241,232,0.55)",
            lineHeight: 1.55,
          }}>
            <span style={{ color: "var(--gold)", marginTop: 2 }}>ⓘ</span>
            <span>
              Bu fiyat <strong style={{ color: "var(--cream)" }}>tahminidir</strong>. Trafik, durak ve özel istekler değişiklik yaratabilir.{" "}
              <strong style={{ color: "var(--cream)" }}>Net fiyat için lütfen arayın</strong> — rezervasyonda fiyat sabittir, sürpriz olmaz.
            </span>
          </div>

          {/* Actions */}
          <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: 8, marginTop: 16 }}>
            <a href={`tel:${SITE.phone}`} className="btn btn-gold" aria-label="Net fiyat için ara">
              <Icon name="phone" size={14} /> Net fiyat için ara
            </a>
            <a
              href={`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(`Merhaba, ${fromP.name} → ${toP.name} için rezervasyon istiyorum.`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp"
              aria-label="WhatsApp ile rezervasyon yap"
            >
              <Icon name="whatsapp" size={14} /> WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

interface LocationFieldProps {
  label: string;
  value: string;
  onChange: (v: string) => void;
  places: { id: string; name: string; type: string }[];
  iconColor: string;
}

function LocationField({ label, value, onChange, places, iconColor }: LocationFieldProps) {
  return (
    <div>
      <label aria-label={label} style={{
        display: "flex", alignItems: "center", gap: 14,
        background: "rgba(255,255,255,0.04)",
        border: "1px solid rgba(255,255,255,0.10)",
        borderRadius: "var(--r-md)",
        padding: "10px 16px",
      }}>
        <span style={{ color: iconColor }}>
          {iconColor === "var(--gold)" ? (
            <span style={{ display: "inline-block", width: 8, height: 8, borderRadius: "50%", background: "var(--gold)" }} />
          ) : (
            <span style={{ display: "inline-block", width: 10, height: 10, background: "var(--cream)", transform: "rotate(45deg)" }} />
          )}
        </span>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 10, color: "rgba(245,241,232,0.5)", letterSpacing: "0.12em", textTransform: "uppercase" }}>{label}</div>
          <select
            value={value}
            onChange={(e) => onChange(e.target.value)}
            aria-label={label}
            style={{
              width: "100%", background: "transparent", border: 0,
              color: "var(--cream)", fontFamily: "var(--font-display)",
              fontSize: 18, padding: "2px 0 0 0",
              outline: "none", cursor: "pointer", appearance: "none",
            }}
          >
            <optgroup label="Mersin İlçeleri">
              {places.filter(p => p.type === "district").map(p => (
                <option key={p.id} value={p.id} style={{ background: "var(--bg-2)" }}>{p.name}</option>
              ))}
            </optgroup>
            <optgroup label="Havalimanları">
              {places.filter(p => p.type === "airport").map(p => (
                <option key={p.id} value={p.id} style={{ background: "var(--bg-2)" }}>{p.name}</option>
              ))}
            </optgroup>
            <optgroup label="Şehirler Arası">
              {places.filter(p => p.type === "intercity").map(p => (
                <option key={p.id} value={p.id} style={{ background: "var(--bg-2)" }}>{p.name}</option>
              ))}
            </optgroup>
          </select>
        </div>
      </label>
    </div>
  );
}
