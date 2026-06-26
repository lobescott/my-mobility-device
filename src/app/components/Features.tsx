import { Heart, Award, Truck, Phone, DollarSign, Users } from "lucide-react";

const features = [
  {
    icon: Heart,
    title: "Family Operated",
    desc: "We treat every customer like family. Our passion for mobility care drives everything we do.",
    color: "#FF6B8A",
    bg: "#FFF0F3",
  },
  {
    icon: Award,
    title: "Quality Products",
    desc: "Only the best mobility devices — tested, certified and backed by manufacturer warranties.",
    color: "#00AEEF",
    bg: "#E8F7FF",
  },
  {
    icon: DollarSign,
    title: "Better Prices",
    desc: "We offer a superior alternative to big-box stores with unbeatable value and expert guidance.",
    color: "#22C55E",
    bg: "#F0FDF4",
  },
  {
    icon: Phone,
    title: "Expert Advice",
    desc: "Our knowledgeable team helps you find the perfect device for your unique needs.",
    color: "#F59E0B",
    bg: "#FFFBEB",
  },
  {
    icon: Truck,
    title: "Local Delivery",
    desc: "Serving Ruskin, FL and surrounding areas. We deliver right to your door.",
    color: "#8B5CF6",
    bg: "#F5F3FF",
  },
  {
    icon: Users,
    title: "Community Focused",
    desc: "Putting smiles on faces while helping our Florida community regain independence every day.",
    color: "#06B6D4",
    bg: "#ECFEFF",
  },
];

export function Features() {
  return (
    <section style={{ padding: "56px 20px", background: "linear-gradient(135deg, #071020 0%, #0A1628 45%, #0D2444 100%)", position: "relative", overflow: "hidden" }}>
      {/* Background orbs */}
      <div style={{ position: "absolute", top: -100, left: -80, width: 400, height: 400, borderRadius: "50%", background: "radial-gradient(circle, rgba(0,174,239,0.12) 0%, transparent 70%)", pointerEvents: "none" }} />
      <div style={{ position: "absolute", bottom: -80, right: -60, width: 350, height: 350, borderRadius: "50%", background: "radial-gradient(circle, rgba(0,128,204,0.1) 0%, transparent 70%)", pointerEvents: "none" }} />
      <div style={{ maxWidth: 1280, margin: "0 auto", position: "relative" }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 36 }}>
          <div style={{
            display: "inline-block",
            background: "rgba(0,174,239,0.15)", borderRadius: 100,
            padding: "5px 16px", marginBottom: 12,
            border: "1px solid rgba(0,174,239,0.3)",
          }}>
            <span style={{ color: "#7DD3F5", fontSize: 12, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase" }}>
              Why Choose Us
            </span>
          </div>
          <h2 style={{
            fontSize: "clamp(22px, 3.5vw, 38px)",
            fontWeight: 900, color: "#fff",
            letterSpacing: "-0.02em", marginBottom: 10,
          }}>
            The Mobility Device Difference
          </h2>
          <p style={{ fontSize: 15, color: "rgba(255,255,255,0.5)", maxWidth: 520, margin: "0 auto", lineHeight: 1.6 }}>
            We're not just a store — we're your neighbors in Ruskin, FL, committed to enhancing your quality of life.
          </p>
        </div>

        {/* Grid */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: 14,
        }} className="features-grid">
          {features.map(({ icon: Icon, title, desc, color }) => (
            <div
              key={title}
              className="f-card"
              style={{
                background: "rgba(255,255,255,0.04)",
                borderRadius: 16, padding: "22px 20px",
                boxShadow: "0 4px 24px rgba(0,0,0,0.2)",
                border: "1px solid rgba(255,255,255,0.08)",
                transition: "all 0.3s ease",
                cursor: "default",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget).style.transform = "translateY(-4px)";
                (e.currentTarget).style.background = "rgba(255,255,255,0.08)";
                (e.currentTarget).style.borderColor = `${color}55`;
                (e.currentTarget).style.boxShadow = `0 12px 40px rgba(0,0,0,0.3), 0 0 0 1px ${color}33`;
              }}
              onMouseLeave={(e) => {
                (e.currentTarget).style.transform = "none";
                (e.currentTarget).style.background = "rgba(255,255,255,0.04)";
                (e.currentTarget).style.borderColor = "rgba(255,255,255,0.08)";
                (e.currentTarget).style.boxShadow = "0 4px 24px rgba(0,0,0,0.2)";
              }}
            >
              <div style={{
                width: 48, height: 48, borderRadius: 14,
                background: `${color}22`,
                border: `1px solid ${color}44`,
                display: "flex", alignItems: "center", justifyContent: "center",
                marginBottom: 14,
                boxShadow: `0 4px 14px ${color}22`,
              }}>
                <Icon size={22} color={color} />
              </div>
              <h3 className="f-title" style={{ fontSize: 15, fontWeight: 800, color: "#fff", marginBottom: 8 }}>
                {title}
              </h3>
              <p className="f-desc" style={{ fontSize: 13, color: "rgba(255,255,255,0.5)", lineHeight: 1.6, margin: 0 }}>
                {desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .features-grid { grid-template-columns: repeat(2, 1fr) !important; gap: 10px !important; }
        }
        @media (max-width: 768px) {
          .features-grid { grid-template-columns: repeat(2, 1fr) !important; gap: 8px !important; }
          .f-card        { padding: 12px 10px !important; border-radius: 12px !important; }
          .f-title       { font-size: 13px !important; margin-bottom: 4px !important; }
          .f-desc        { font-size: 11px !important; line-height: 1.45 !important; }
        }
      `}</style>
    </section>
  );
}
