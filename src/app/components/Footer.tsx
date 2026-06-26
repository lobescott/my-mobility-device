import { MapPin, Phone, Mail, Clock, Facebook, Instagram, Youtube, Heart } from "lucide-react";
import logoImg from "../../imports/Screenshot_2026-06-25_001635.png";

export function Footer() {
  return (
    <footer style={{ background: "linear-gradient(160deg, #040D1A 0%, #061426 50%, #030B16 100%)", color: "#fff", borderTop: "3px solid rgba(0,174,239,0.35)" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "40px 24px 24px" }}>

        {/* Main row — brand left, contact right */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 40,
          marginBottom: 28,
          paddingBottom: 24,
          borderBottom: "1px solid rgba(255,255,255,0.06)",
        }} className="footer-main-grid">

          {/* Brand */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
              <div style={{
                width: 42, height: 42, borderRadius: 10, overflow: "hidden",
                background: "#00AEEF", flexShrink: 0,
              }}>
                <img src={logoImg} alt="Logo" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              </div>
              <div>
                <div style={{ fontSize: 14, fontWeight: 800, color: "#fff" }}>My Mobility Device™</div>
                <div style={{ fontSize: 10, color: "#00AEEF", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase" }}>
                  Ruskin, Florida
                </div>
              </div>
            </div>
            <p style={{ fontSize: 13, color: "rgba(255,255,255,0.45)", lineHeight: 1.7, marginBottom: 18, maxWidth: 280 }}>
              A family-operated business passionate about helping our Florida community regain mobility and independence.
            </p>
            {/* Social */}
            <div style={{ display: "flex", gap: 8 }}>
              {[Facebook, Instagram, Youtube].map((Icon, i) => (
                <a key={i} href="#" style={{
                  width: 34, height: 34, borderRadius: 8,
                  background: "rgba(255,255,255,0.07)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  color: "rgba(255,255,255,0.55)", textDecoration: "none",
                  transition: "all 0.2s",
                }}
                  onMouseEnter={(e) => { (e.currentTarget).style.background = "#00AEEF"; (e.currentTarget).style.borderColor = "#00AEEF"; (e.currentTarget).style.color = "#fff"; }}
                  onMouseLeave={(e) => { (e.currentTarget).style.background = "rgba(255,255,255,0.07)"; (e.currentTarget).style.borderColor = "rgba(255,255,255,0.1)"; (e.currentTarget).style.color = "rgba(255,255,255,0.55)"; }}
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Contact info */}
          <div>
            <h4 style={{ fontSize: 12, fontWeight: 800, color: "#fff", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 16 }}>
              Visit Us
            </h4>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <div style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
                <MapPin size={14} color="#00AEEF" style={{ marginTop: 2, flexShrink: 0 }} />
                <span style={{ fontSize: 13, color: "rgba(255,255,255,0.55)", lineHeight: 1.5 }}>
                  729 Cypress Village Blvd<br />Ruskin, Florida 33570
                </span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <Phone size={14} color="#00AEEF" style={{ flexShrink: 0 }} />
                <a href="tel:+18135551234" style={{ fontSize: 13, color: "rgba(255,255,255,0.55)", textDecoration: "none" }}>
                  (813) 555-1234
                </a>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <Mail size={14} color="#00AEEF" style={{ flexShrink: 0 }} />
                <a href="mailto:info@mymobilitydevice.com" style={{ fontSize: 13, color: "rgba(255,255,255,0.55)", textDecoration: "none" }}>
                  info@mymobilitydevice.com
                </a>
              </div>
              <div style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
                <Clock size={14} color="#00AEEF" style={{ marginTop: 2, flexShrink: 0 }} />
                <span style={{ fontSize: 13, color: "rgba(255,255,255,0.55)", lineHeight: 1.6 }}>
                  Mon – Fri: 9am – 6pm<br />Saturday: 10am – 4pm
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 8 }}>
          <p style={{ fontSize: 12, color: "rgba(255,255,255,0.28)", margin: 0 }}>
            © 2026 My Mobility Device™. All rights reserved.
          </p>
          <p style={{ fontSize: 12, color: "rgba(255,255,255,0.28)", display: "flex", alignItems: "center", gap: 4, margin: 0 }}>
            Made with <Heart size={11} color="#FF6B8A" fill="#FF6B8A" /> for our Florida community
          </p>
          <a
            href="/admin"
            style={{ fontSize: 11, color: "rgba(255,255,255,0.18)", textDecoration: "none", letterSpacing: "0.04em", transition: "color 0.2s" }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = "rgba(0,174,239,0.6)"; }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = "rgba(255,255,255,0.18)"; }}
          >
            Staff Portal
          </a>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .footer-main-grid { grid-template-columns: 1fr !important; gap: 24px !important; }
        }
      `}</style>
    </footer>
  );
}
