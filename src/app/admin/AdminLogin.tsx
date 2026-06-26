import { useState } from "react";
import { useNavigate } from "react-router";
import { Shield, Eye, EyeOff, LogIn } from "lucide-react";
import logoImg from "../../imports/Screenshot_2026-06-25_001635.png";

const ADMIN_EMAIL = "lobewayne442@gmail.com";
const ADMIN_PASSWORD = "Otia442jean";

export function AdminLogin() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    setTimeout(() => {
      if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
        sessionStorage.setItem("mmd_admin_auth", "1");
        navigate("/admin/dashboard");
      } else {
        setError("Invalid email or password.");
        setLoading(false);
      }
    }, 800);
  };

  const inputStyle: React.CSSProperties = {
    width: "100%",
    padding: "12px 14px",
    border: "1.5px solid #E2E8F0",
    borderRadius: 10,
    fontSize: 15,
    color: "#0A1628",
    outline: "none",
    boxSizing: "border-box",
    fontFamily: "inherit",
    transition: "border-color 0.2s",
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #0A1628 0%, #0D2444 40%, #003A6E 100%)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: "24px",
    }}>
      {/* Background grid dots */}
      <div style={{
        position: "fixed", inset: 0, pointerEvents: "none",
        backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.04) 1px, transparent 1px)",
        backgroundSize: "40px 40px",
      }} />

      <div style={{
        background: "#fff",
        borderRadius: 24,
        padding: "44px 40px",
        width: "100%",
        maxWidth: 440,
        boxShadow: "0 32px 90px rgba(0,0,0,0.4)",
        position: "relative",
      }}>
        {/* Logo */}
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <div style={{
            width: 64, height: 64, borderRadius: 18,
            background: "linear-gradient(135deg, #00AEEF, #0080CC)",
            display: "flex", alignItems: "center", justifyContent: "center",
            margin: "0 auto 14px",
            overflow: "hidden",
          }}>
            <img src={logoImg} alt="Logo" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          </div>
          <h1 style={{ fontSize: 22, fontWeight: 900, color: "#0A1628", marginBottom: 4 }}>
            Admin Portal
          </h1>
          <p style={{ fontSize: 14, color: "#6B7280" }}>My Mobility Device™ — Staff Access</p>
        </div>

        {/* Shield badge */}
        <div style={{
          display: "flex", alignItems: "center", gap: 8,
          background: "#E8F7FF", borderRadius: 10,
          padding: "10px 14px", marginBottom: 28,
        }}>
          <Shield size={16} color="#00AEEF" />
          <span style={{ fontSize: 13, color: "#0369A1", fontWeight: 600 }}>
            Secure — authorized personnel only
          </span>
        </div>

        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div>
            <label style={{ display: "block", fontSize: 13, fontWeight: 700, color: "#374151", marginBottom: 6 }}>
              Email Address
            </label>
            <input
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@example.com"
              style={inputStyle}
              onFocus={(e) => { e.target.style.borderColor = "#00AEEF"; }}
              onBlur={(e) => { e.target.style.borderColor = "#E2E8F0"; }}
            />
          </div>

          <div>
            <label style={{ display: "block", fontSize: 13, fontWeight: 700, color: "#374151", marginBottom: 6 }}>
              Password
            </label>
            <div style={{ position: "relative" }}>
              <input
                required
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                style={{ ...inputStyle, paddingRight: 44 }}
                onFocus={(e) => { e.target.style.borderColor = "#00AEEF"; }}
                onBlur={(e) => { e.target.style.borderColor = "#E2E8F0"; }}
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                style={{
                  position: "absolute", right: 12, top: "50%",
                  transform: "translateY(-50%)",
                  background: "none", border: "none", cursor: "pointer",
                  padding: 4, color: "#9CA3AF",
                }}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          {error && (
            <div style={{
              background: "#FEF2F2", border: "1px solid #FECACA",
              borderRadius: 8, padding: "10px 14px",
              fontSize: 14, color: "#DC2626", fontWeight: 500,
            }}>
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            style={{
              display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
              background: loading ? "#93C5FD" : "linear-gradient(135deg, #00AEEF, #0080CC)",
              color: "#fff", border: "none", borderRadius: 12,
              padding: "14px 28px", fontSize: 15, fontWeight: 700,
              cursor: loading ? "not-allowed" : "pointer",
              boxShadow: loading ? "none" : "0 6px 20px rgba(0,174,239,0.4)",
              transition: "all 0.2s",
              marginTop: 4,
            }}
          >
            {loading ? "Verifying..." : <><LogIn size={17} /> Sign In</>}
          </button>
        </form>

        <div style={{ marginTop: 24, textAlign: "center" }}>
          <a
            href="/"
            style={{ fontSize: 13, color: "#9CA3AF", textDecoration: "none" }}
            onMouseEnter={(e) => { (e.target as HTMLAnchorElement).style.color = "#00AEEF"; }}
            onMouseLeave={(e) => { (e.target as HTMLAnchorElement).style.color = "#9CA3AF"; }}
          >
            ← Back to website
          </a>
        </div>
      </div>
    </div>
  );
}
