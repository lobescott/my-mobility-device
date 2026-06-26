import { useState, useEffect, useRef } from "react";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { useNavigate } from "react-router";
import { ImageWithFallback } from "./figma/ImageWithFallback";

const categories = [
  {
    title: "Power Wheelchairs",
    desc: "Electric-powered chairs for maximum independence and comfort indoors and outdoors.",
    img: "https://images.unsplash.com/photo-1619618691037-751d1e6c9ad1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHx3aGVlbGNoYWlyJTIwbW9iaWxpdHklMjBzY290ZXIlMjBpbmRlcGVuZGVuY2UlMjBlbGRlcmx5fGVufDF8fHx8MTc4MjM0MzQzN3ww&ixlib=rb-4.1.0&q=80&w=1080",
    items: "15+ Models",
    accent: "#00AEEF",
    tab: "wheelchairs",
  },
  {
    title: "Mobility Scooters",
    desc: "3 and 4-wheel scooters perfect for errands, parks, and daily adventures in Florida sunshine.",
    img: "https://images.unsplash.com/photo-1781265285823-a9cfcdcfb5aa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHxtb2JpbGl0eSUyMHNjb290ZXIlMjBlbGVjdHJpYyUyMHNlbmlvciUyMG91dGRvb3J8ZW58MXx8fHwxNzgyMzQzNDQyfDA&ixlib=rb-4.1.0&q=80&w=1080",
    items: "20+ Models",
    accent: "#8B5CF6",
    tab: "scooters",
  },
  {
    title: "Manual Wheelchairs",
    desc: "Lightweight and transport chairs built for comfort, durability, and everyday reliability.",
    img: "https://images.unsplash.com/photo-1642680936843-b09109c69104?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw1fHx3aGVlbGNoYWlyJTIwbW9iaWxpdHklMjBzY290ZXIlMjBpbmRlcGVuZGVuY2UlMjBlbGRlcmx5fGVufDF8fHx8MTc4MjM0MzQzN3ww&ixlib=rb-4.1.0&q=80&w=1080",
    items: "12+ Models",
    accent: "#22C55E",
    tab: "wheelchairs",
  },
  {
    title: "Accessories & Parts",
    desc: "Cushions, ramps, cup holders, bags, and everything to customize your mobility experience.",
    img: "https://images.unsplash.com/photo-1543333995-a78aea2eee50?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aGVlbGNoYWlyJTIwbW9iaWxpdHklMjBzY290ZXIlMjBpbmRlcGVuZGVuY2UlMjBlbGRlcmx5fGVufDF8fHx8MTc4MjM0MzQzN3ww&ixlib=rb-4.1.0&q=80&w=1080",
    items: "100+ Items",
    accent: "#F59E0B",
    tab: "accessories",
  },
];

const INTERVAL = 4000;

export function Categories() {
  const navigate = useNavigate();
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const go = (idx: number) => setActive((idx + categories.length) % categories.length);
  const next = () => go(active + 1);
  const prev = () => go(active - 1);

  useEffect(() => {
    if (paused) return;
    timerRef.current = setInterval(next, INTERVAL);
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [active, paused]);

  const cur = categories[active];

  return (
    <section
      id="categories"
      style={{
        background: "linear-gradient(170deg, #EFF8FF 0%, #DBEAFE 60%, #EFF8FF 100%)",
        padding: "48px 10px 0",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Matching background orbs */}
      <div style={{ position: "absolute", top: -100, right: -100, width: 360, height: 360, borderRadius: "50%", background: "radial-gradient(circle, rgba(0,174,239,0.12) 0%, transparent 70%)", pointerEvents: "none" }} />
      <div style={{ position: "absolute", bottom: -80, left: -60, width: 260, height: 260, borderRadius: "50%", background: "radial-gradient(circle, rgba(0,174,239,0.08) 0%, transparent 70%)", pointerEvents: "none" }} />

      <div style={{ maxWidth: 1280, margin: "0 auto", position: "relative" }}>

        {/* Header row */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 10 }}>
            <div style={{ background: "#E8F7FF", borderRadius: 100, padding: "5px 16px", border: "1px solid rgba(0,174,239,0.22)" }}>
              <span style={{ color: "#00AEEF", fontSize: 12, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase" }}>
                Shop by Category
              </span>
            </div>
            <span style={{ fontSize: 13, color: "#6B7280" }}>{active + 1} / {categories.length}</span>
          </div>

          {/* Dot pills */}
          <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
            {categories.map((_, i) => (
              <button
                key={i}
                onClick={() => go(i)}
                style={{
                  width: i === active ? 32 : 8, height: 8,
                  borderRadius: 100, border: "none", cursor: "pointer", padding: 0,
                  background: i === active ? cur.accent : "rgba(0,130,180,0.22)",
                  boxShadow: i === active ? `0 2px 8px ${cur.accent}66` : "none",
                  transition: "all 0.4s ease",
                }}
              />
            ))}
          </div>
        </div>

        {/* Full-width slider */}
        <div
          style={{ position: "relative", width: "100%", borderRadius: "20px 20px 0 0", overflow: "hidden", cursor: "pointer" }}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onClick={() => navigate(`/products?tab=${cur.tab}`)}
        >
          {/* Slides */}
          {categories.map((cat, i) => (
            <div
              key={cat.title}
              style={{
                position: i === 0 ? "relative" : "absolute",
                inset: 0,
                opacity: i === active ? 1 : 0,
                transform: i === active ? "scale(1)" : "scale(1.03)",
                transition: "opacity 0.7s ease, transform 0.7s ease",
                pointerEvents: i === active ? "auto" : "none",
                height: i === 0 ? undefined : "100%",
              }}
            >
              {/* Image */}
              <div style={{ width: "100%", paddingBottom: "58%", position: "relative", overflow: "hidden" }} className="cat-slide-img">
                <ImageWithFallback
                  src={cat.img}
                  alt={cat.title}
                  style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                />
              </div>

              {/* Gradient overlay — blends into section bg at edges */}
              <div style={{
                position: "absolute", inset: 0,
                background: `
                  linear-gradient(to right, rgba(219,234,254,0.38) 0%, transparent 18%, transparent 82%, rgba(239,248,255,0.38) 100%),
                  linear-gradient(to top, rgba(10,22,40,0.88) 0%, rgba(10,22,40,0.42) 40%, transparent 72%)
                `,
              }} />

              {/* Content */}
              <div style={{
                position: "absolute", bottom: 0, left: 0, right: 0,
                padding: "clamp(20px,4vw,52px)",
                display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: 24,
              }}>
                <div>
                  <div style={{
                    display: "inline-block", background: cat.accent, color: "#fff",
                    borderRadius: 100, padding: "4px 16px", fontSize: 12, fontWeight: 700,
                    marginBottom: 14, boxShadow: `0 4px 16px ${cat.accent}55`,
                  }}>
                    {cat.items}
                  </div>
                  <h3 style={{
                    fontSize: "clamp(22px, 4vw, 42px)", fontWeight: 900, color: "#fff",
                    marginBottom: 10, letterSpacing: "-0.02em", lineHeight: 1.1,
                    textShadow: "0 2px 12px rgba(0,0,0,0.3)",
                  }}>
                    {cat.title}
                  </h3>
                  <p style={{
                    fontSize: "clamp(13px, 1.4vw, 16px)", color: "rgba(255,255,255,0.8)",
                    lineHeight: 1.6, maxWidth: 480,
                  }}>
                    {cat.desc}
                  </p>
                </div>

                {/* CTA pill */}
                <div style={{
                  flexShrink: 0,
                  display: "inline-flex", alignItems: "center", gap: 8,
                  background: cat.accent,
                  color: "#fff", borderRadius: 100,
                  padding: "14px 28px", fontSize: 14, fontWeight: 800,
                  boxShadow: `0 8px 28px ${cat.accent}55`,
                  whiteSpace: "nowrap",
                }}>
                  Shop Now <ArrowRight size={16} />
                </div>
              </div>
            </div>
          ))}

          {/* Prev arrow */}
          <button
            onClick={(e) => { e.stopPropagation(); prev(); }}
            style={{
              position: "absolute", left: 16, top: "50%", transform: "translateY(-50%)",
              width: 44, height: 44, borderRadius: "50%",
              background: "rgba(239,248,255,0.22)", backdropFilter: "blur(10px)",
              border: "1.5px solid rgba(255,255,255,0.35)",
              color: "#fff", cursor: "pointer", zIndex: 10,
              display: "flex", alignItems: "center", justifyContent: "center",
              transition: "background 0.2s, transform 0.2s",
            }}
            onMouseEnter={(e) => { const b = e.currentTarget as HTMLButtonElement; b.style.background = "rgba(255,255,255,0.38)"; b.style.transform = "translateY(-50%) scale(1.08)"; }}
            onMouseLeave={(e) => { const b = e.currentTarget as HTMLButtonElement; b.style.background = "rgba(239,248,255,0.22)"; b.style.transform = "translateY(-50%) scale(1)"; }}
          >
            <ChevronLeft size={22} />
          </button>

          {/* Next arrow */}
          <button
            onClick={(e) => { e.stopPropagation(); next(); }}
            style={{
              position: "absolute", right: 16, top: "50%", transform: "translateY(-50%)",
              width: 44, height: 44, borderRadius: "50%",
              background: "rgba(239,248,255,0.22)", backdropFilter: "blur(10px)",
              border: "1.5px solid rgba(255,255,255,0.35)",
              color: "#fff", cursor: "pointer", zIndex: 10,
              display: "flex", alignItems: "center", justifyContent: "center",
              transition: "background 0.2s, transform 0.2s",
            }}
            onMouseEnter={(e) => { const b = e.currentTarget as HTMLButtonElement; b.style.background = "rgba(255,255,255,0.38)"; b.style.transform = "translateY(-50%) scale(1.08)"; }}
            onMouseLeave={(e) => { const b = e.currentTarget as HTMLButtonElement; b.style.background = "rgba(239,248,255,0.22)"; b.style.transform = "translateY(-50%) scale(1)"; }}
          >
            <ChevronRight size={22} />
          </button>

        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .cat-slide-img { padding-bottom: 80% !important; }
        }
      `}</style>
    </section>
  );
}
