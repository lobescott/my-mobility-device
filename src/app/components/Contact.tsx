import { useState } from "react";
import { MapPin, Phone, Clock, Mail, Send, CheckCircle } from "lucide-react";

export function Contact() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "", interest: "" });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1500);
  };

  return (
    <section className="contact-section" style={{ padding: "56px 20px", background: "linear-gradient(150deg, #EFF8FF 0%, #DBEAFE 40%, #EFF8FF 100%)" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 40 }}>
          <div style={{
            display: "inline-block",
            background: "#E8F7FF", borderRadius: 100,
            padding: "6px 18px", marginBottom: 16,
          }}>
            <span style={{ color: "#00AEEF", fontSize: 13, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase" }}>
              Get In Touch
            </span>
          </div>
          <h2 style={{
            fontSize: "clamp(28px, 4vw, 44px)",
            fontWeight: 900, color: "#0A1628",
            letterSpacing: "-0.02em", marginBottom: 16,
          }}>
            We'd Love to Help You
          </h2>
          <p style={{ fontSize: 18, color: "#6B7280", maxWidth: 520, margin: "0 auto", lineHeight: 1.7 }}>
            Come visit us in Ruskin, FL or send us a message. Free consultations are always available.
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1.4fr", gap: 40, alignItems: "start" }}
          className="contact-grid">
          {/* Left — Info */}
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {/* Address Card */}
            <div className="contact-info-card" style={{
              background: "linear-gradient(135deg, #00AEEF, #0080CC)",
              borderRadius: 20, padding: "22px 20px",
              color: "#fff",
            }}>
              <h3 style={{ fontSize: 20, fontWeight: 800, marginBottom: 18 }}>
                Visit Our Store
              </h3>
              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                <div style={{ display: "flex", gap: 14, alignItems: "flex-start" }}>
                  <div style={{
                    width: 40, height: 40, borderRadius: 10,
                    background: "rgba(255,255,255,0.2)",
                    display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
                  }}>
                    <MapPin size={18} color="#fff" />
                  </div>
                  <div>
                    <div style={{ fontSize: 13, opacity: 0.7, fontWeight: 600, marginBottom: 4 }}>Address</div>
                    <div style={{ fontSize: 15, fontWeight: 700, lineHeight: 1.5 }}>
                      729 Cypress Village Blvd<br />Ruskin, Florida 33570
                    </div>
                  </div>
                </div>
                <div style={{ display: "flex", gap: 14, alignItems: "flex-start" }}>
                  <div style={{
                    width: 40, height: 40, borderRadius: 10,
                    background: "rgba(255,255,255,0.2)",
                    display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
                  }}>
                    <Phone size={18} color="#fff" />
                  </div>
                  <div>
                    <div style={{ fontSize: 13, opacity: 0.7, fontWeight: 600, marginBottom: 4 }}>Phone</div>
                    <a href="tel:+18135551234" style={{ fontSize: 15, fontWeight: 700, color: "#fff", textDecoration: "none" }}>
                      (813) 555-1234
                    </a>
                  </div>
                </div>
                <div style={{ display: "flex", gap: 14, alignItems: "flex-start" }}>
                  <div style={{
                    width: 40, height: 40, borderRadius: 10,
                    background: "rgba(255,255,255,0.2)",
                    display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
                  }}>
                    <Mail size={18} color="#fff" />
                  </div>
                  <div>
                    <div style={{ fontSize: 13, opacity: 0.7, fontWeight: 600, marginBottom: 4 }}>Email</div>
                    <a href="mailto:info@mymobilitydevice.com" style={{ fontSize: 15, fontWeight: 700, color: "#fff", textDecoration: "none" }}>
                      info@mymobilitydevice.com
                    </a>
                  </div>
                </div>
                <div style={{ display: "flex", gap: 14, alignItems: "flex-start" }}>
                  <div style={{
                    width: 40, height: 40, borderRadius: 10,
                    background: "rgba(255,255,255,0.2)",
                    display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
                  }}>
                    <Clock size={18} color="#fff" />
                  </div>
                  <div>
                    <div style={{ fontSize: 13, opacity: 0.7, fontWeight: 600, marginBottom: 4 }}>Hours</div>
                    <div style={{ fontSize: 15, fontWeight: 700, lineHeight: 1.7 }}>
                      Mon – Fri: 9am – 6pm<br />
                      Saturday: 10am – 4pm<br />
                      Sunday: By Appointment
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Map embed placeholder */}
            <div style={{
              borderRadius: 20, overflow: "hidden",
              boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
              background: "#E8F7FF",
              height: 200,
              display: "flex", flexDirection: "column",
              alignItems: "center", justifyContent: "center",
              border: "2px solid #BAE6FD",
              cursor: "pointer",
            }}
              onClick={() => window.open("https://maps.google.com/?q=729+Cypress+Village+Blvd+Ruskin+FL+33570", "_blank")}
            >
              <MapPin size={36} color="#00AEEF" style={{ marginBottom: 12 }} />
              <div style={{ fontSize: 15, fontWeight: 700, color: "#0A1628" }}>Open in Google Maps</div>
              <div style={{ fontSize: 13, color: "#6B7280", marginTop: 4 }}>729 Cypress Village Blvd, Ruskin, FL</div>
            </div>
          </div>

          {/* Right — Form */}
          <div className="contact-form-card" style={{
            background: "#fff", borderRadius: 20, padding: "28px 24px",
            boxShadow: "0 8px 48px rgba(0,174,239,0.1), 0 2px 12px rgba(0,0,0,0.06)",
            border: "1px solid rgba(0,174,239,0.12)",
          }}>
            {submitted ? (
              <div style={{
                display: "flex", flexDirection: "column",
                alignItems: "center", justifyContent: "center",
                textAlign: "center", padding: "48px 0",
              }}>
                <div style={{
                  width: 72, height: 72, borderRadius: "50%",
                  background: "#E8F7FF",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  marginBottom: 24,
                }}>
                  <CheckCircle size={36} color="#00AEEF" />
                </div>
                <h3 style={{ fontSize: 24, fontWeight: 800, color: "#0A1628", marginBottom: 12 }}>
                  Message Sent!
                </h3>
                <p style={{ fontSize: 16, color: "#6B7280", lineHeight: 1.7, maxWidth: 360 }}>
                  Thank you! We'll be in touch within 1 business day. We look forward to helping you find your perfect mobility solution.
                </p>
                <button
                  onClick={() => { setSubmitted(false); setForm({ name: "", email: "", phone: "", message: "", interest: "" }); }}
                  style={{
                    marginTop: 28,
                    background: "linear-gradient(135deg, #00AEEF, #0080CC)",
                    color: "#fff", border: "none", borderRadius: 12,
                    padding: "12px 28px", fontSize: 15, fontWeight: 700, cursor: "pointer",
                  }}
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <>
                <h3 style={{ fontSize: 22, fontWeight: 800, color: "#0A1628", marginBottom: 6 }}>
                  Free Consultation Request
                </h3>
                <p style={{ fontSize: 15, color: "#6B7280", marginBottom: 28 }}>
                  Tell us what you need — no obligation, just friendly advice.
                </p>

                <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 18 }}>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }} className="form-2col">
                    {/* Name */}
                    <div>
                      <label style={{ display: "block", fontSize: 13, fontWeight: 700, color: "#374151", marginBottom: 6 }}>
                        Full Name *
                      </label>
                      <input
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Your name"
                        style={{
                          width: "100%", padding: "12px 14px",
                          border: "1.5px solid #E2E8F0", borderRadius: 10,
                          fontSize: 15, color: "#0A1628",
                          outline: "none", boxSizing: "border-box",
                          transition: "border-color 0.2s",
                        }}
                        onFocus={(e) => { e.target.style.borderColor = "#00AEEF"; }}
                        onBlur={(e) => { e.target.style.borderColor = "#E2E8F0"; }}
                      />
                    </div>
                    {/* Phone */}
                    <div>
                      <label style={{ display: "block", fontSize: 13, fontWeight: 700, color: "#374151", marginBottom: 6 }}>
                        Phone Number
                      </label>
                      <input
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="(813) 000-0000"
                        style={{
                          width: "100%", padding: "12px 14px",
                          border: "1.5px solid #E2E8F0", borderRadius: 10,
                          fontSize: 15, color: "#0A1628",
                          outline: "none", boxSizing: "border-box",
                          transition: "border-color 0.2s",
                        }}
                        onFocus={(e) => { e.target.style.borderColor = "#00AEEF"; }}
                        onBlur={(e) => { e.target.style.borderColor = "#E2E8F0"; }}
                      />
                    </div>
                  </div>

                  {/* Email */}
                  <div>
                    <label style={{ display: "block", fontSize: 13, fontWeight: 700, color: "#374151", marginBottom: 6 }}>
                      Email Address *
                    </label>
                    <input
                      required
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="your@email.com"
                      style={{
                        width: "100%", padding: "12px 14px",
                        border: "1.5px solid #E2E8F0", borderRadius: 10,
                        fontSize: 15, color: "#0A1628",
                        outline: "none", boxSizing: "border-box",
                        transition: "border-color 0.2s",
                      }}
                      onFocus={(e) => { e.target.style.borderColor = "#00AEEF"; }}
                      onBlur={(e) => { e.target.style.borderColor = "#E2E8F0"; }}
                    />
                  </div>

                  {/* Interest */}
                  <div>
                    <label style={{ display: "block", fontSize: 13, fontWeight: 700, color: "#374151", marginBottom: 6 }}>
                      I'm interested in
                    </label>
                    <select
                      value={form.interest}
                      onChange={(e) => setForm({ ...form, interest: e.target.value })}
                      style={{
                        width: "100%", padding: "12px 14px",
                        border: "1.5px solid #E2E8F0", borderRadius: 10,
                        fontSize: 15, color: form.interest ? "#0A1628" : "#9CA3AF",
                        outline: "none", boxSizing: "border-box",
                        background: "#fff", cursor: "pointer",
                        transition: "border-color 0.2s",
                      }}
                      onFocus={(e) => { e.target.style.borderColor = "#00AEEF"; }}
                      onBlur={(e) => { e.target.style.borderColor = "#E2E8F0"; }}
                    >
                      <option value="">Select a product type...</option>
                      <option value="power-chair">Power Wheelchair</option>
                      <option value="manual-chair">Manual Wheelchair</option>
                      <option value="scooter">Mobility Scooter</option>
                      <option value="accessories">Accessories & Parts</option>
                      <option value="not-sure">Not sure — need advice</option>
                    </select>
                  </div>

                  {/* Message */}
                  <div>
                    <label style={{ display: "block", fontSize: 13, fontWeight: 700, color: "#374151", marginBottom: 6 }}>
                      Message
                    </label>
                    <textarea
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Tell us about your mobility needs, any specific requirements, budget range, etc."
                      rows={4}
                      style={{
                        width: "100%", padding: "12px 14px",
                        border: "1.5px solid #E2E8F0", borderRadius: 10,
                        fontSize: 15, color: "#0A1628",
                        outline: "none", boxSizing: "border-box",
                        resize: "vertical", fontFamily: "inherit",
                        transition: "border-color 0.2s",
                      }}
                      onFocus={(e) => { e.target.style.borderColor = "#00AEEF"; }}
                      onBlur={(e) => { e.target.style.borderColor = "#E2E8F0"; }}
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    style={{
                      display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
                      background: loading ? "#93C5FD" : "linear-gradient(135deg, #00AEEF, #0080CC)",
                      color: "#fff", border: "none", borderRadius: 12,
                      padding: "15px 28px", fontSize: 16, fontWeight: 700,
                      cursor: loading ? "not-allowed" : "pointer",
                      boxShadow: loading ? "none" : "0 6px 20px rgba(0,174,239,0.4)",
                      transition: "all 0.2s",
                    }}
                  >
                    {loading ? "Sending..." : (
                      <><Send size={18} /> Send My Request</>
                    )}
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .contact-section    { padding: 36px 14px !important; }
          .contact-grid       { grid-template-columns: 1fr !important; gap: 14px !important; }
          .contact-info-card  { padding: 16px 14px !important; border-radius: 14px !important; }
          .contact-form-card  { padding: 18px 14px !important; border-radius: 14px !important; }
          .form-2col          { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
