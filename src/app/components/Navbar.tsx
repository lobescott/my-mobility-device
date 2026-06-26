import { useState, useEffect, useRef } from "react";
import { useNavigate, useLocation } from "react-router";
import { Menu, X, Phone, MapPin, Clock, ShoppingBag, ShoppingCart } from "lucide-react";
import { useCart } from "../context/CartContext";
import logoImg from "../../imports/Screenshot_2026-06-25_001635.png";
import { trackActivity } from "../utils/activity";

const navLinks = [
  { label: "Home", href: "#home", route: null },
  { label: "Products", href: "#products", route: "/products" },
  { label: "Categories", href: "#categories", route: null },
  { label: "About Us", href: "#about", route: "/about" },
  { label: "Contact", href: "#contact", route: "/contact" },
];

function isStoreOpen(): boolean {
  const now = new Date();
  const day = now.getDay();
  const hour = now.getHours() + now.getMinutes() / 60;
  if (day >= 1 && day <= 5) return hour >= 9 && hour < 18;
  if (day === 6) return hour >= 10 && hour < 16;
  return false;
}

export function Navbar({ wishlistCount = 0 }: { wishlistCount?: number }) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const lastScrollY = useRef(0);
  const navigate = useNavigate();
  const location = useLocation();
  const { totalItems, openDrawer } = useCart();
  const open = isStoreOpen();

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 60);

      if (y < 100) {
        setHidden(false);
      } else if (y > lastScrollY.current + 4) {
        setHidden(true);
        setIsOpen(false);
      } else if (y < lastScrollY.current - 2) {
        setHidden(false);
      }
      lastScrollY.current = y;

      // Scroll-spy only on home page
      if (location.pathname === "/") {
        const sections = ["home", "categories", "products"];
        let current = "home";
        for (const id of sections) {
          const el = document.getElementById(id);
          if (el && y >= el.offsetTop - 130) current = id;
        }
        setActiveSection(current);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [location.pathname]);

  // Derive active link including route-based pages
  const effectiveActive =
    location.pathname === "/about" ? "about" :
      location.pathname === "/contact" ? "contact" :
        location.pathname === "/products" ? "products" :
          location.pathname === "/why-choose-us" ? "about" :
            location.pathname === "/customer-stories" ? "about" :
              activeSection;

  const handleNavClick = (link: { href: string; route: string | null }) => {
    setIsOpen(false);
    if (link.route) {
      navigate(link.route);
      return;
    }
    if (location.pathname !== "/") {
      navigate("/");
      return;
    }
    document.querySelector(link.href)?.scrollIntoView({ behavior: "smooth" });
  };

  /* ─── Derived colours ─── */
  const utilBg = scrolled ? "rgba(5,10,22,0.97)" : "transparent";
  const navBg = scrolled ? "rgba(10,18,34,0.97)" : "transparent";
  const navShadow = scrolled ? "0 4px 28px rgba(0,0,0,0.35)" : "none";
  const navBorder = scrolled ? "1px solid rgba(255,255,255,0.07)" : "none";

  return (
    /* ── Single fixed wrapper — slide up/down together ── */
    <div style={{
      position: "fixed", top: 0, left: 0, right: 0,
      zIndex: 60,
      transform: hidden ? "translateY(-110%)" : "translateY(0)",
      transition: "transform 0.35s cubic-bezier(0.4,0,0.2,1)",
      willChange: "transform",
    }}>

      {/* ── Utility Bar (desktop only) ── */}
      <div
        className="utility-bar"
        style={{
          background: utilBg,
          backdropFilter: scrolled ? "blur(14px)" : "none",
          WebkitBackdropFilter: scrolled ? "blur(14px)" : "none",
          padding: "7px 24px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          fontSize: 12,
          transition: "background 0.3s ease",
          borderBottom: scrolled ? "1px solid rgba(255,255,255,0.05)" : "none",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 6, color: "rgba(255,255,255,0.6)" }}>
            <MapPin size={12} color="#00AEEF" />
            <span>729 Cypress Village Blvd, Ruskin, FL 33570</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 6, color: "rgba(255,255,255,0.6)" }}>
            <Clock size={12} color="#00AEEF" />
            <span>Mon–Fri 9am–6pm &nbsp;|&nbsp; Sat 10am–4pm</span>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <span style={{
              width: 7, height: 7, borderRadius: "50%",
              background: open ? "#22C55E" : "#EF4444",
              display: "inline-block",
              boxShadow: open ? "0 0 6px #22C55E" : "0 0 6px #EF4444",
            }} />
            <span style={{ color: open ? "#86EFAC" : "#FCA5A5", fontWeight: 600, fontSize: 11 }}>
              {open ? "Open Now" : "Currently Closed"}
            </span>
          </div>
          <a href="tel:+18135551234" style={{
            display: "flex", alignItems: "center", gap: 6,
            color: "#00AEEF", textDecoration: "none", fontWeight: 700,
          }}>
            <Phone size={12} />
            (813) 555-1234
          </a>
        </div>
      </div>

      {/* ── Main Navbar ── */}
      <nav style={{
        background: navBg,
        backdropFilter: scrolled ? "blur(18px)" : "none",
        WebkitBackdropFilter: scrolled ? "blur(18px)" : "none",
        boxShadow: navShadow,
        borderBottom: navBorder,
        transition: "background 0.3s ease, box-shadow 0.3s ease",
      }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: 64 }}>

            {/* Logo + Brand */}
            <button
              onClick={() => handleNavClick({ href: "#home", route: null })}
              style={{ display: "flex", alignItems: "center", gap: 11, background: "none", border: "none", cursor: "pointer", padding: 0 }}
            >
              <div style={{
                width: 44, height: 44, borderRadius: 11, overflow: "hidden",
                background: "#00AEEF",
                boxShadow: "0 2px 12px rgba(0,174,239,0.4)",
                flexShrink: 0,
              }}>
                <img src={logoImg} alt="My Mobility Device Logo" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              </div>
              <div style={{ textAlign: "left" }}>
                <div style={{ fontSize: 14, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.1, letterSpacing: "-0.02em" }}>
                  My Mobility Device
                </div>
                <div
                  className="brand-location"
                  style={{ fontSize: 9, fontWeight: 700, color: "#00AEEF", letterSpacing: "0.14em", textTransform: "uppercase", marginTop: 1 }}
                >
                  Ruskin, Florida™
                </div>
              </div>
            </button>

            {/* Desktop Nav Links */}
            <div style={{ display: "flex", alignItems: "center", gap: 2 }} className="hidden-mobile">
              {navLinks.map((link) => {
                const sectionId = link.href.replace("#", "");
                const isActive = effectiveActive === sectionId;
                return (
                  <button
                    key={link.label}
                    onClick={() => handleNavClick(link)}
                    style={{
                      background: isActive ? "rgba(0,174,239,0.18)" : "none",
                      border: "none",
                      cursor: "pointer",
                      padding: "7px 15px",
                      borderRadius: 9,
                      color: isActive ? "#00AEEF" : "rgba(255,255,255,0.82)",
                      fontSize: 14,
                      fontWeight: isActive ? 800 : 500,
                      transition: "all 0.2s",
                      position: "relative",
                    }}
                    onMouseEnter={(e) => {
                      if (!isActive) {
                        (e.currentTarget).style.color = "#00AEEF";
                        (e.currentTarget).style.background = "rgba(0,174,239,0.1)";
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (!isActive) {
                        (e.currentTarget).style.color = "rgba(255,255,255,0.82)";
                        (e.currentTarget).style.background = "none";
                      }
                    }}
                  >
                    {link.label}
                    {isActive && (
                      <span style={{
                        position: "absolute", bottom: 1, left: "50%",
                        transform: "translateX(-50%)",
                        width: 16, height: 2.5, borderRadius: 2,
                        background: "#00AEEF",
                        display: "block",
                      }} />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Desktop CTAs */}
            <div style={{ display: "flex", alignItems: "center", gap: 10 }} className="hidden-mobile">
              <a
                href="tel:+18135551234"
                style={{
                  display: "flex", alignItems: "center", gap: 6,
                  color: "rgba(255,255,255,0.85)", textDecoration: "none",
                  fontSize: 13, fontWeight: 700,
                  padding: "7px 14px", borderRadius: 9,
                  border: "1.5px solid rgba(255,255,255,0.22)",
                  transition: "all 0.2s",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget).style.borderColor = "#00AEEF";
                  (e.currentTarget).style.color = "#00AEEF";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget).style.borderColor = "rgba(255,255,255,0.22)";
                  (e.currentTarget).style.color = "rgba(255,255,255,0.85)";
                }}
              >
                <Phone size={13} color="#00AEEF" />
                Call Us
              </a>
              {/* Cart icon — desktop */}
              <button
                onClick={openDrawer}
                style={{
                  position: "relative", background: "none", border: "none",
                  cursor: "pointer", padding: "7px 10px", borderRadius: 9,
                  display: "flex", alignItems: "center",
                  transition: "background 0.15s",
                }}
                onMouseEnter={(e) => { (e.currentTarget).style.background = "rgba(255,255,255,0.08)"; }}
                onMouseLeave={(e) => { (e.currentTarget).style.background = "none"; }}
                aria-label="Open cart"
              >
                <ShoppingCart size={20} color="rgba(255,255,255,0.85)" />
                {totalItems > 0 && (
                  <span style={{
                    position: "absolute", top: 3, right: 3,
                    background: "#FF6B8A", color: "#fff",
                    borderRadius: "50%", minWidth: 17, height: 17,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 9, fontWeight: 800, lineHeight: 1,
                    padding: "0 3px",
                  }}>
                    {totalItems > 9 ? "9+" : totalItems}
                  </span>
                )}
              </button>

              <button
                onClick={() => handleNavClick({ href: "#products", route: "/products" })}
                style={{
                  display: "flex", alignItems: "center", gap: 7,
                  background: "linear-gradient(135deg, #00AEEF, #0080CC)",
                  color: "#fff", border: "none", borderRadius: 9,
                  padding: "9px 20px", fontSize: 14, fontWeight: 800,
                  cursor: "pointer",
                  boxShadow: "0 4px 16px rgba(0,174,239,0.45)",
                  transition: "all 0.2s",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget).style.transform = "translateY(-1px)";
                  (e.currentTarget).style.boxShadow = "0 8px 24px rgba(0,174,239,0.6)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget).style.transform = "none";
                  (e.currentTarget).style.boxShadow = "0 4px 16px rgba(0,174,239,0.45)";
                }}
              >
                <ShoppingBag size={14} />
                Shop Now
                {wishlistCount > 0 && (
                  <span style={{
                    background: "#FF6B8A", color: "#fff",
                    borderRadius: "50%", width: 17, height: 17,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 10, fontWeight: 800, marginLeft: 2,
                  }}>{wishlistCount}</span>
                )}
              </button>
            </div>

            {/* Mobile: cart + hamburger */}
            <div style={{ display: "none", alignItems: "center", gap: 2 }} className="show-mobile">
              <button
                onClick={openDrawer}
                style={{
                  position: "relative", background: "none", border: "none",
                  cursor: "pointer", padding: "7px 8px", borderRadius: 8,
                  display: "flex", alignItems: "center",
                }}
                aria-label="Open cart"
              >
                <ShoppingCart size={21} color="rgba(255,255,255,0.9)" />
                {totalItems > 0 && (
                  <span style={{
                    position: "absolute", top: 3, right: 2,
                    background: "#FF6B8A", color: "#fff",
                    borderRadius: "50%", minWidth: 16, height: 16,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 9, fontWeight: 800, lineHeight: 1,
                    padding: "0 3px",
                  }}>
                    {totalItems > 9 ? "9+" : totalItems}
                  </span>
                )}
              </button>
              <button
                onClick={() => setIsOpen((v) => !v)}
                style={{ background: "none", border: "none", cursor: "pointer", padding: 8 }}
              >
                {isOpen ? <X size={24} color="#fff" /> : <Menu size={24} color="#fff" />}
              </button>
            </div>

          </div>

          {/* Mobile Dropdown — always solid dark so text is readable */}
          {isOpen && (
            <div style={{
              background: "rgba(10,18,34,0.98)",
              backdropFilter: "blur(18px)",
              WebkitBackdropFilter: "blur(18px)",
              padding: "12px 0 20px",
              borderTop: "1px solid rgba(255,255,255,0.08)",
              borderRadius: "0 0 20px 20px",
              display: "flex", flexDirection: "column", gap: 2,
              animation: "fadeInUp 0.2s ease",
            }}>
              {navLinks.map((link) => {
                const sectionId = link.href.replace("#", "");
                const isActive = effectiveActive === sectionId;
                return (
                  <button
                    key={link.label}
                    onClick={() => handleNavClick(link)}
                    style={{
                      background: isActive ? "rgba(0,174,239,0.15)" : "none",
                      border: "none", cursor: "pointer",
                      padding: "12px 18px", borderRadius: 10, textAlign: "left",
                      color: isActive ? "#00AEEF" : "rgba(255,255,255,0.82)",
                      fontSize: 15, fontWeight: isActive ? 800 : 500,
                      transition: "background 0.15s",
                    }}
                  >
                    {link.label}
                  </button>
                );
              })}
              <div style={{ display: "flex", gap: 10, marginTop: 8, padding: "0 4px" }}>
                <a
                  href="tel:+18135551234"
                  style={{
                    flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: 7,
                    background: "rgba(255,255,255,0.08)",
                    border: "1.5px solid rgba(255,255,255,0.18)",
                    color: "#fff", borderRadius: 10,
                    padding: "13px 0", fontSize: 14, fontWeight: 700, textDecoration: "none",
                  }}
                >
                  <Phone size={15} color="#00AEEF" /> Call Us
                </a>
                <button
                  onClick={() => handleNavClick({ href: "#products", route: "/products" })}
                  style={{
                    flex: 1,
                    background: "linear-gradient(135deg, #00AEEF, #0080CC)",
                    color: "#fff", border: "none", borderRadius: 10,
                    padding: "13px 0", fontSize: 14, fontWeight: 800,
                    cursor: "pointer",
                    boxShadow: "0 4px 14px rgba(0,174,239,0.4)",
                  }}
                >
                  Shop Now
                </button>
              </div>
            </div>
          )}
        </div>
      </nav>
    </div>
  );
}

/* ── Global responsive styles ── */
const _css = `
  .utility-bar { display: flex; }
  @media (max-width: 768px) {
    .hidden-mobile  { display: none !important; }
    .show-mobile    { display: flex !important; }
    .utility-bar    { display: none !important; }
    .brand-location { display: none !important; }
  }
  @media (min-width: 769px) {
    .show-mobile { display: none !important; }
  }
`;

/* Inject once */
if (typeof document !== "undefined" && !document.getElementById("navbar-styles")) {
  const tag = document.createElement("style");
  tag.id = "navbar-styles";
  tag.textContent = _css;
  document.head.appendChild(tag);
}
