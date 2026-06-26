import { CheckCircle } from "lucide-react";
import { useNavigate } from "react-router";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import logoImg from "../../imports/Screenshot_2026-06-25_001635.png";

const values = [
  "We personally test every device before recommending it",
  "No-pressure sales — your needs come first, always",
  "We speak your language, not technical jargon",
  "Local, trusted, and here for the long haul",
  "Ongoing support after every purchase",
  "Proud members of the Ruskin, FL community",
];

export function About() {
  const navigate = useNavigate();
  return (
    <section className="about-section" style={{ padding: "56px 20px", background: "linear-gradient(160deg, #ffffff 0%, #F0F8FF 50%, #EBF5FF 100%)" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 56, alignItems: "center" }}
          className="about-grid">
          {/* Left — Images */}
          <div style={{ position: "relative" }} className="about-images">
            <div style={{ position: "relative", borderRadius: 28, overflow: "hidden", aspectRatio: "4/5", boxShadow: "0 32px 80px rgba(0,174,239,0.15), 0 8px 30px rgba(0,0,0,0.12)" }}>
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1543333995-a78aea2eee50?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aGVlbGNoYWlyJTIwbW9iaWxpdHklMjBzY290ZXIlMjBpbmRlcGVuZGVuY2UlMjBlbGRlcmx5fGVufDF8fHx8MTc4MjM0MzQzN3ww&ixlib=rb-4.1.0&q=80&w=800"
                alt="Family helping customer in wheelchair"
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
              {/* Overlay gradient */}
              <div style={{
                position: "absolute", inset: 0,
                background: "linear-gradient(to top, rgba(10,22,40,0.6) 0%, transparent 50%)",
              }} />
            </div>

            {/* Logo card floating */}
            <div style={{
              position: "absolute", bottom: -28, right: -20,
              background: "#fff",
              borderRadius: 20, padding: "20px 24px",
              boxShadow: "0 16px 48px rgba(0,0,0,0.15)",
              display: "flex", alignItems: "center", gap: 14,
            }}>
              <div style={{
                width: 56, height: 56, borderRadius: 14,
                overflow: "hidden", background: "#00AEEF",
                display: "flex", alignItems: "center", justifyContent: "center",
                flexShrink: 0,
              }}>
                <img src={logoImg} alt="Logo" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              </div>
              <div>
                <div style={{ fontSize: 15, fontWeight: 800, color: "#0A1628" }}>My Mobility Device™</div>
                <div style={{ fontSize: 12, color: "#6B7280", fontWeight: 500, marginTop: 2 }}>
                  Ruskin, Florida • Est. 2021
                </div>
              </div>
            </div>

            {/* Blue accent */}
            <div style={{
              position: "absolute", top: -16, left: -16,
              width: 140, height: 140, borderRadius: 28,
              background: "linear-gradient(135deg, #00AEEF, #0080CC)",
              zIndex: -1, opacity: 0.22,
            }} />
          </div>

          {/* Right — Content */}
          <div>
            <div style={{
              display: "inline-block",
              background: "#E8F7FF", borderRadius: 100,
              padding: "6px 18px", marginBottom: 20,
            }}>
              <span style={{ color: "#00AEEF", fontSize: 13, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase" }}>
                Our Story
              </span>
            </div>

            <h2 style={{
              fontSize: "clamp(28px, 3.5vw, 44px)",
              fontWeight: 900, color: "#0A1628",
              letterSpacing: "-0.02em", marginBottom: 20, lineHeight: 1.15,
            }}>
              A Family That Cares About
              <span style={{ color: "#00AEEF", display: "block" }}>Your Mobility</span>
            </h2>

            <p style={{ fontSize: 15, color: "#6B7280", lineHeight: 1.75, marginBottom: 14 }}>
              We started My Mobility Device with a simple belief: everyone deserves to move freely and with dignity. Located right here in sunny Ruskin, Florida, we're your neighbors — and we treat you that way.
            </p>

            <p style={{ fontSize: 15, color: "#6B7280", lineHeight: 1.75, marginBottom: 24 }}>
              Whether you need a lightweight transport chair for the grandkids' soccer games or a powerful scooter for your daily adventures, we'll help you find the perfect fit — no pressure, just passion for making you smile.
            </p>

            {/* Values list */}
            <div className="about-values" style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 28 }}>
              {values.map((v) => (
                <div key={v} style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
                  <CheckCircle size={18} color="#00AEEF" style={{ flexShrink: 0, marginTop: 1 }} />
                  <span className="about-value-text" style={{ fontSize: 14, color: "#374151", lineHeight: 1.5, fontWeight: 500 }}>{v}</span>
                </div>
              ))}
            </div>

            <div className="about-btns" style={{ display: "flex", gap: 12, flexWrap: "nowrap" }}>
              <button
                onClick={() => navigate("/contact")}
                className="about-btn-primary"
                style={{
                  background: "linear-gradient(135deg, #00AEEF, #0080CC)",
                  color: "#fff", border: "none", borderRadius: 12,
                  padding: "13px 24px", fontSize: 14, fontWeight: 700,
                  cursor: "pointer", boxShadow: "0 6px 20px rgba(0,174,239,0.35)",
                  transition: "all 0.2s", whiteSpace: "nowrap",
                }}
                onMouseEnter={(e) => { (e.currentTarget).style.transform = "translateY(-2px)"; }}
                onMouseLeave={(e) => { (e.currentTarget).style.transform = "none"; }}
              >
                Visit Our Store
              </button>
              <button
                onClick={() => navigate("/")}
                className="about-btn-secondary"
                style={{
                  background: "#F8FAFC", color: "#0A1628",
                  border: "1.5px solid #E2E8F0", borderRadius: 12,
                  padding: "13px 24px", fontSize: 14, fontWeight: 700,
                  cursor: "pointer", transition: "all 0.2s", whiteSpace: "nowrap",
                }}
                onMouseEnter={(e) => { (e.currentTarget).style.borderColor = "#00AEEF"; (e.currentTarget).style.color = "#00AEEF"; }}
                onMouseLeave={(e) => { (e.currentTarget).style.borderColor = "#E2E8F0"; (e.currentTarget).style.color = "#0A1628"; }}
              >
                Browse Products
              </button>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .about-section       { padding: 36px 16px !important; }
          .about-grid          { grid-template-columns: 1fr !important; gap: 0 !important; }
          .about-images        { display: none !important; }
          .about-values        { gap: 7px !important; margin-bottom: 20px !important; }
          .about-value-text    { font-size: 13px !important; }
          .about-btns          { flex-wrap: nowrap !important; gap: 8px !important; }
          .about-btn-primary   { padding: 11px 16px !important; font-size: 13px !important; }
          .about-btn-secondary { padding: 11px 16px !important; font-size: 13px !important; }
        }
      `}</style>
    </section>
  );
}
