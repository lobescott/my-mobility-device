import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { ArrowRight, Star, MapPin, Shield, Heart, ChevronDown } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

const HERO_IMG  = "https://images.unsplash.com/photo-1773239621372-6284abef83e7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2JpbGl0eSUyMHNjb290ZXIlMjBlbGVjdHJpYyUyMHNlbmlvciUyMG91dGRvb3J8ZW58MXx8fHwxNzgyMzQzNDQyfDA&ixlib=rb-4.1.0&q=80&w=1080";
const HERO_IMG2 = "https://images.unsplash.com/photo-1565615833231-e8c91a38a012?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHx3aGVlbGNoYWlyJTIwbW9iaWxpdHklMjBzY290ZXIlMjBpbmRlcGVuZGVuY2UlMjBlbGRlcmx5fGVufDF8fHx8MTc4MjM0MzQzN3ww&ixlib=rb-4.1.0&q=80&w=1080";

function isStoreOpen(): boolean {
  const now  = new Date();
  const day  = now.getDay();
  const hour = now.getHours() + now.getMinutes() / 60;
  if (day >= 1 && day <= 5) return hour >= 9  && hour < 18;
  if (day === 6)             return hour >= 10 && hour < 16;
  return false;
}

export function Hero() {
  const navigate = useNavigate();
  const [visible, setVisible] = useState(false);
  const open = isStoreOpen();

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 80);
    return () => clearTimeout(t);
  }, []);

  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      style={{
        minHeight: "88vh",
        background: "linear-gradient(135deg, #0A1628 0%, #0D2444 40%, #003A6E 100%)",
        display: "flex",
        alignItems: "center",
        paddingTop: 100,
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Animated background orbs */}
      <div style={{ position: "absolute", inset: 0, pointerEvents: "none", overflow: "hidden" }}>
        <div style={{
          position: "absolute", top: "-15%", right: "-8%",
          width: 700, height: 700, borderRadius: "50%",
          background: "radial-gradient(circle, rgba(0,174,239,0.18) 0%, transparent 70%)",
          animation: "float 8s ease-in-out infinite",
        }} />
        <div style={{
          position: "absolute", bottom: "-15%", left: "-5%",
          width: 500, height: 500, borderRadius: "50%",
          background: "radial-gradient(circle, rgba(0,174,239,0.10) 0%, transparent 70%)",
          animation: "float 12s ease-in-out infinite reverse",
        }} />
        <div style={{
          position: "absolute", top: "30%", left: "50%",
          width: 1, height: "40%",
          background: "linear-gradient(to bottom, transparent, rgba(255,255,255,0.04), transparent)",
        }} />
        {/* Grid dots */}
        <div style={{
          position: "absolute", inset: 0,
          backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.04) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }} />
      </div>

      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "36px 24px", width: "100%", position: "relative" }}
        className="hero-inner-pad">
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "center" }}
          className="hero-grid">

          {/* ─── Left Content ─── */}
          <div>
            {/* Location + Open badge row — hidden on mobile */}
            <div className="hero-badges" style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16, flexWrap: "wrap" }}>
              <div style={{
                display: "inline-flex", alignItems: "center", gap: 8,
                background: "rgba(0,174,239,0.15)", borderRadius: 100,
                padding: "8px 16px",
                border: "1px solid rgba(0,174,239,0.3)",
                opacity: visible ? 1 : 0,
                animation: visible ? "fadeInUp 0.5s ease forwards" : "none",
              }}>
                <MapPin size={13} color="#00AEEF" />
                <span style={{ color: "#7DD3F5", fontSize: 12, fontWeight: 700, letterSpacing: "0.05em" }}>
                  Ruskin, Florida • Family Owned
                </span>
              </div>
              {/* Live open/closed badge */}
              <div style={{
                display: "inline-flex", alignItems: "center", gap: 7,
                background: open ? "rgba(34,197,94,0.15)" : "rgba(239,68,68,0.15)",
                border: `1px solid ${open ? "rgba(34,197,94,0.35)" : "rgba(239,68,68,0.35)"}`,
                borderRadius: 100, padding: "8px 14px",
                opacity: visible ? 1 : 0,
                animation: visible ? "fadeInUp 0.5s 0.1s ease forwards" : "none",
              }}>
                <span style={{
                  width: 7, height: 7, borderRadius: "50%",
                  background: open ? "#22C55E" : "#EF4444",
                  display: "inline-block",
                  boxShadow: open ? "0 0 6px #22C55E" : undefined,
                }} />
                <span style={{ color: open ? "#86EFAC" : "#FCA5A5", fontSize: 12, fontWeight: 700 }}>
                  {open ? "Open Now" : "Closed · Call Ahead"}
                </span>
              </div>
            </div>

            {/* Headline */}
            <h1 className="hero-h1" style={{
              fontSize: "clamp(38px, 5vw, 66px)",
              fontWeight: 900,
              color: "#FFFFFF",
              lineHeight: 1.04,
              marginBottom: 14,
              letterSpacing: "-0.03em",
              opacity: visible ? 1 : 0,
              animation: visible ? "fadeInUp 0.6s 0.15s ease forwards" : "none",
            }}>
              Regain Your
              <span style={{
                display: "block",
                background: "linear-gradient(90deg, #00AEEF, #60CFFF, #00AEEF)",
                backgroundSize: "200% auto",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}>
                Independence
              </span>
              <span style={{ fontSize: "0.62em", fontWeight: 700, color: "rgba(255,255,255,0.82)" }}>
                & Smile Every Day
              </span>
            </h1>

            <p className="hero-p" style={{
              fontSize: 16, color: "rgba(255,255,255,0.72)",
              lineHeight: 1.7, marginBottom: 24, maxWidth: 490,
              opacity: visible ? 1 : 0,
              animation: visible ? "fadeInUp 0.6s 0.25s ease forwards" : "none",
            }}>
              We're a passionate family-operated business dedicated to helping you find the perfect mobility device — wheelchairs, scooters &amp; accessories that restore your freedom.
            </p>

            {/* Trust badges — hidden on mobile */}
            <div className="hero-trust" style={{
              display: "flex", gap: 16, marginBottom: 22, flexWrap: "wrap",
              opacity: visible ? 1 : 0,
              animation: visible ? "fadeInUp 0.6s 0.3s ease forwards" : "none",
            }}>
              {[
                { icon: Shield, label: "Quality Guarantee" },
                { icon: Heart,  label: "Family Care" },
                { icon: Star,   label: "5-Star Rated" },
              ].map(({ icon: Icon, label }) => (
                <div key={label} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <div style={{
                    width: 30, height: 30, borderRadius: 9,
                    background: "rgba(0,174,239,0.2)", border: "1px solid rgba(0,174,239,0.3)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                  }}>
                    <Icon size={14} color="#00AEEF" />
                  </div>
                  <span style={{ color: "rgba(255,255,255,0.78)", fontSize: 13, fontWeight: 600 }}>{label}</span>
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="hero-cta" style={{
              display: "flex", gap: 14, flexWrap: "wrap",
              opacity: visible ? 1 : 0,
              animation: visible ? "fadeInUp 0.6s 0.35s ease forwards" : "none",
            }}>
              <button
                className="hero-btn-primary"
                onClick={() => scrollTo("#products")}
                style={{
                  display: "flex", alignItems: "center", gap: 9,
                  background: "linear-gradient(135deg, #00AEEF, #0080CC)",
                  color: "#fff", border: "none", borderRadius: 14,
                  padding: "17px 34px", fontSize: 16, fontWeight: 800,
                  cursor: "pointer",
                  boxShadow: "0 8px 32px rgba(0,174,239,0.5)",
                  transition: "all 0.25s",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-2px)";
                  e.currentTarget.style.boxShadow = "0 14px 44px rgba(0,174,239,0.65)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "none";
                  e.currentTarget.style.boxShadow = "0 8px 32px rgba(0,174,239,0.5)";
                }}
              >
                Shop Now <ArrowRight size={18} />
              </button>
              <button
                className="hero-btn-secondary"
                onClick={() => navigate("/contact")}
                style={{
                  background: "rgba(255,255,255,0.08)",
                  color: "#fff", border: "1.5px solid rgba(255,255,255,0.28)",
                  borderRadius: 14, padding: "17px 34px",
                  fontSize: 16, fontWeight: 700, cursor: "pointer",
                  backdropFilter: "blur(6px)",
                  transition: "all 0.25s",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "rgba(255,255,255,0.16)";
                  e.currentTarget.style.borderColor = "rgba(255,255,255,0.55)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "rgba(255,255,255,0.08)";
                  e.currentTarget.style.borderColor = "rgba(255,255,255,0.28)";
                }}
              >
                Free Consultation
              </button>
            </div>

            {/* Social proof */}
            <div className="hero-social" style={{
              display: "flex", alignItems: "center", gap: 14, marginTop: 24,
              opacity: visible ? 1 : 0,
              animation: visible ? "fadeInUp 0.6s 0.45s ease forwards" : "none",
            }}>
              <div style={{ display: "flex" }}>
                {[1, 2, 3, 4, 5].map((i) => (
                  <div key={i} style={{
                    width: 36, height: 36, borderRadius: "50%",
                    border: "2.5px solid rgba(0,174,239,0.6)",
                    background: `hsl(${200 + i * 28}, 65%, 48%)`,
                    marginLeft: i === 1 ? 0 : -10,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    color: "#fff", fontSize: 12, fontWeight: 800,
                    boxShadow: "0 2px 8px rgba(0,0,0,0.3)",
                  }}>
                    {["M","J","S","R","L"][i - 1]}
                  </div>
                ))}
              </div>
              <div>
                <div style={{ display: "flex", gap: 3 }}>
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star key={i} size={14} color="#FFD700" fill="#FFD700" />
                  ))}
                </div>
                <p style={{ color: "rgba(255,255,255,0.58)", fontSize: 12, marginTop: 3 }}>
                  <strong style={{ color: "#fff" }}>200+</strong> happy customers across Florida
                </p>
              </div>
            </div>
          </div>

          {/* ─── Right — Images ─── */}
          <div style={{ position: "relative", display: "flex", justifyContent: "center" }}
            className="hero-images">
            <div style={{ width: "100%", maxWidth: 440, position: "relative",
              opacity: visible ? 1 : 0,
              animation: visible ? "slideInRight 0.7s 0.2s ease forwards" : "none",
            }}>
              {/* Main image */}
              <div style={{
                borderRadius: 28, overflow: "hidden",
                boxShadow: "0 32px 90px rgba(0,0,0,0.55), 0 0 0 1px rgba(255,255,255,0.08)",
                aspectRatio: "4/5",
              }}>
                <ImageWithFallback
                  src={HERO_IMG}
                  alt="Person riding a mobility scooter outdoors in Florida"
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              </div>

              {/* Floating FDA badge — top left */}
              <div style={{
                position: "absolute", top: 24, left: -28,
                background: "#fff", borderRadius: 16, padding: "12px 18px",
                boxShadow: "0 10px 36px rgba(0,0,0,0.18)",
                display: "flex", alignItems: "center", gap: 10,
                animation: "float 5s ease-in-out infinite",
              }}>
                <div style={{
                  width: 40, height: 40, borderRadius: 11,
                  background: "linear-gradient(135deg, #00AEEF, #0080CC)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                }}>
                  <Shield size={18} color="#fff" />
                </div>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 900, color: "#0A1628" }}>FDA Approved</div>
                  <div style={{ fontSize: 11, color: "#6B7280", fontWeight: 500 }}>Certified Products</div>
                </div>
              </div>

              {/* Floating counter badge — bottom right */}
              <div style={{
                position: "absolute", bottom: 36, right: -32,
                background: "linear-gradient(135deg, #00AEEF, #0080CC)",
                borderRadius: 18, padding: "16px 22px",
                boxShadow: "0 10px 36px rgba(0,174,239,0.55)",
                color: "#fff",
                animation: "float 6s ease-in-out infinite 1s",
              }}>
                <div style={{ fontSize: 32, fontWeight: 900, lineHeight: 1 }}>200+</div>
                <div style={{ fontSize: 11, fontWeight: 600, opacity: 0.9, marginTop: 3 }}>Happy Customers</div>
              </div>

              {/* Second small floating image */}
              <div style={{
                position: "absolute", bottom: -20, left: -20,
                width: 100, height: 100, borderRadius: 20, overflow: "hidden",
                boxShadow: "0 8px 28px rgba(0,0,0,0.3)",
                border: "3px solid rgba(255,255,255,0.2)",
                animation: "float 7s ease-in-out infinite 0.5s",
              }}>
                <ImageWithFallback
                  src={HERO_IMG2}
                  alt="Wheelchair user"
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div style={{
          position: "absolute", bottom: -20, left: "50%",
          transform: "translateX(-50%)",
          display: "flex", flexDirection: "column", alignItems: "center", gap: 6,
          opacity: 0.5,
          cursor: "pointer",
        }} onClick={() => scrollTo("#features")}>
          <span style={{ color: "rgba(255,255,255,0.5)", fontSize: 11, fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase" }}>Scroll</span>
          <ChevronDown size={18} color="rgba(255,255,255,0.5)" style={{ animation: "bounce-arrow 1.5s ease-in-out infinite" }} />
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          #home               { padding-top: 68px !important; min-height: auto !important; }
          .hero-inner-pad     { padding: 20px 20px 32px !important; }
          .hero-grid          { grid-template-columns: 1fr !important; gap: 0 !important; }
          .hero-images        { display: none !important; }
          .hero-badges        { display: none !important; }
          .hero-trust         { display: none !important; }
          .hero-h1            { font-size: 32px !important; margin-bottom: 10px !important; }
          .hero-p             { font-size: 14px !important; margin-bottom: 16px !important; line-height: 1.6 !important; }
          .hero-cta           { flex-wrap: nowrap !important; gap: 10px !important; }
          .hero-btn-primary   { padding: 13px 18px !important; font-size: 14px !important; gap: 6px !important; }
          .hero-btn-secondary { padding: 13px 16px !important; font-size: 14px !important; }
          .hero-social        { margin-top: 16px !important; }
        }
      `}</style>
    </section>
  );
}
