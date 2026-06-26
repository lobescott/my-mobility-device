import { useState } from "react";
import { Star, Quote, ChevronDown, ChevronUp } from "lucide-react";

const testimonials = [
  {
    name: "Margaret S.",
    location: "Ruskin, FL",
    rating: 5,
    text: "After my hip surgery, I thought I'd never be able to enjoy my neighborhood walks again. My Mobility Device found me the perfect scooter and delivered it the same week. I'm smiling every morning now!",
    product: "SunRider 4-Wheel Scooter",
    initials: "MS",
    color: "#00AEEF",
  },
  {
    name: "Robert & Linda T.",
    location: "Wimauma, FL",
    rating: 5,
    text: "This family-run shop goes above and beyond. They took the time to understand exactly what Robert needed and helped us compare three different chairs. No pressure, just genuine care. Incredible experience!",
    product: "ProDrive Elite Power Chair",
    initials: "RL",
    color: "#22C55E",
  },
  {
    name: "Patricia K.",
    location: "Sun City Center, FL",
    rating: 5,
    text: "I was quoted $800 more at the big store in Tampa. My Mobility Device had the same chair, delivered it, AND threw in a free cushion. They genuinely care about their customers — not just the sale.",
    product: "LiteGlide Transport Chair",
    initials: "PK",
    color: "#8B5CF6",
  },
  {
    name: "James M.",
    location: "Riverview, FL",
    rating: 5,
    text: "My 88-year-old father can finally get around the house independently. The team explained everything patiently and helped set up the chair perfectly. Dad is more confident and happy than he's been in years.",
    product: "MaxPower Heavy Duty Chair",
    initials: "JM",
    color: "#F59E0B",
  },
];

const PREVIEW_LENGTH = 72;

export function Testimonials() {
  const [expanded, setExpanded] = useState<number[]>([]);

  const toggle = (i: number) =>
    setExpanded((prev) => prev.includes(i) ? prev.filter((x) => x !== i) : [...prev, i]);

  return (
    <section style={{ padding: "56px 20px", background: "linear-gradient(135deg, #060E1C 0%, #0A1628 50%, #0D2040 100%)", position: "relative", overflow: "hidden" }}>
      {/* Dot mesh overlay */}
      <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(circle, rgba(0,174,239,0.06) 1px, transparent 1px)", backgroundSize: "32px 32px", pointerEvents: "none" }} />
      {/* Accent orbs */}
      <div style={{ position: "absolute", top: -60, right: -40, width: 280, height: 280, borderRadius: "50%", background: "radial-gradient(circle, rgba(0,174,239,0.1) 0%, transparent 70%)", pointerEvents: "none" }} />
      <div style={{ maxWidth: 1280, margin: "0 auto", position: "relative" }}>
        {/* Compact header */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 10, marginBottom: 20 }}>
          <div style={{
            display: "inline-block",
            background: "rgba(0,174,239,0.15)", borderRadius: 100,
            padding: "5px 16px",
            border: "1px solid rgba(0,174,239,0.3)",
          }}>
            <span style={{ color: "#7DD3F5", fontSize: 12, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase" }}>
              Customer Stories
            </span>
          </div>
          <span style={{ fontSize: 13, color: "rgba(255,255,255,0.4)" }}>
            Real stories from our Florida neighbors
          </span>
        </div>

        {/* Testimonial Grid */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(2, 1fr)",
          gap: 16,
        }} className="testimonials-grid">
          {testimonials.map(({ name, location, text, product, initials, color }, i) => {
            const isExpanded = expanded.includes(i);
            const preview = text.length > PREVIEW_LENGTH
              ? text.slice(0, PREVIEW_LENGTH).trimEnd() + "…"
              : text;

            return (
              <div
                key={name}
                className="t-card"
                style={{
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  borderRadius: 20, padding: "22px 24px",
                  transition: "background 0.3s ease, border-color 0.3s ease",
                  display: "flex", flexDirection: "column",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget).style.background = "rgba(255,255,255,0.08)";
                  (e.currentTarget).style.borderColor = "rgba(0,174,239,0.4)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget).style.background = "rgba(255,255,255,0.04)";
                  (e.currentTarget).style.borderColor = "rgba(255,255,255,0.1)";
                }}
              >
                {/* Quote icon */}
                <div className="t-quote" style={{ marginBottom: 10 }}>
                  <Quote size={20} color={color} fill={color} style={{ opacity: 0.6 }} />
                </div>

                {/* Stars */}
                <div className="t-stars" style={{ display: "flex", gap: 3, marginBottom: 10 }}>
                  {[1,2,3,4,5].map((s) => (
                    <Star key={s} size={13} color="#FFD700" fill="#FFD700" />
                  ))}
                </div>

                {/* Text — truncated or full */}
                <p className="t-text" style={{
                  fontSize: 15, color: "rgba(255,255,255,0.8)",
                  lineHeight: 1.65, marginBottom: 10, fontStyle: "italic",
                  flex: 1,
                }}>
                  "{isExpanded ? text : preview}"
                </p>

                {/* Read more / less button */}
                {text.length > PREVIEW_LENGTH && (
                  <button
                    onClick={() => toggle(i)}
                    className="t-toggle"
                    style={{
                      display: "inline-flex", alignItems: "center", gap: 4,
                      background: "none", border: "none", cursor: "pointer",
                      color, fontSize: 12, fontWeight: 700,
                      padding: "0 0 12px", marginBottom: 2,
                    }}
                  >
                    {isExpanded
                      ? <><ChevronUp size={13} /> Show less</>
                      : <><ChevronDown size={13} /> Read more</>
                    }
                  </button>
                )}

                {/* Product tag — shown only when expanded */}
                {isExpanded && (
                  <div className="t-tag" style={{
                    display: "inline-block",
                    background: `${color}22`,
                    border: `1px solid ${color}44`,
                    borderRadius: 8, padding: "4px 12px",
                    marginBottom: 12,
                  }}>
                    <span style={{ color, fontSize: 11, fontWeight: 700 }}>
                      Purchased: {product}
                    </span>
                  </div>
                )}

                {/* Author */}
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginTop: "auto" }}>
                  <div className="t-avatar" style={{
                    width: 38, height: 38, borderRadius: "50%",
                    background: `linear-gradient(135deg, ${color}, ${color}88)`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    color: "#fff", fontSize: 12, fontWeight: 800,
                    flexShrink: 0,
                  }}>
                    {initials}
                  </div>
                  <div>
                    <div className="t-name" style={{ fontSize: 14, fontWeight: 800, color: "#fff" }}>{name}</div>
                    <div className="t-loc" style={{ fontSize: 12, color: "rgba(255,255,255,0.5)", fontWeight: 500 }}>{location}</div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>

      <style>{`
        @media (max-width: 768px) {
          .testimonials-grid { grid-template-columns: repeat(2, 1fr) !important; gap: 10px !important; }
          .t-card            { padding: 12px 10px !important; border-radius: 14px !important; }
          .t-quote           { display: none !important; }
          .t-stars           { margin-bottom: 6px !important; }
          .t-text            { font-size: 11px !important; line-height: 1.45 !important; margin-bottom: 4px !important; }
          .t-toggle          { font-size: 10px !important; padding-bottom: 6px !important; }
          .t-tag             { display: none !important; }
          .t-avatar          { width: 26px !important; height: 26px !important; font-size: 9px !important; }
          .t-name            { font-size: 11px !important; }
          .t-loc             { font-size: 10px !important; }
        }
      `}</style>
    </section>
  );
}
