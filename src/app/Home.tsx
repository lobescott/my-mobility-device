import { useNavigate } from "react-router";
import { ArrowRight, BookOpen, Mail, Award, MessageSquare } from "lucide-react";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { Categories } from "./components/Categories";
import { Products } from "./components/Products";
import { Footer } from "./components/Footer";

const navCards = [
  {
    to: "/why-choose-us",
    label: "Why Choose Us",
    desc: "Discover what sets our family-operated shop apart from the rest.",
    Icon: Award,
    gradient: "linear-gradient(135deg, #22C55E, #16A34A)",
  },
  {
    to: "/customer-stories",
    label: "Customer Stories",
    desc: "Real stories from Florida neighbors who found their mobility solution.",
    Icon: MessageSquare,
    gradient: "linear-gradient(135deg, #F59E0B, #D97706)",
  },
  {
    to: "/about",
    label: "Our Story",
    desc: "Learn about our family, our values, and why we love what we do.",
    Icon: BookOpen,
    gradient: "linear-gradient(135deg, #00AEEF, #0080CC)",
  },
  {
    to: "/contact",
    label: "Get In Touch",
    desc: "Visit us in Ruskin, FL or send us a message — free consultations always.",
    Icon: Mail,
    gradient: "linear-gradient(135deg, #8B5CF6, #6D28D9)",
  },
];

function SectionNavCard({
  to,
  label,
  desc,
  Icon,
  gradient,
}: {
  to: string;
  label: string;
  desc: string;
  Icon: React.ElementType;
  gradient: string;
}) {
  const navigate = useNavigate();
  return (
    <button
      onClick={() => navigate(to)}
      className="snc-btn"
      style={{
        width: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "18px 28px",
        background: "transparent",
        border: "none",
        borderTop: "1px solid rgba(0,174,239,0.1)",
        cursor: "pointer",
        transition: "background 0.18s",
        textAlign: "left",
      }}
      onMouseEnter={(e) => { (e.currentTarget).style.background = "rgba(0,174,239,0.07)"; }}
      onMouseLeave={(e) => { (e.currentTarget).style.background = "transparent"; }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
        <div style={{
          width: 44, height: 44, borderRadius: 12,
          background: gradient,
          display: "flex", alignItems: "center", justifyContent: "center",
          flexShrink: 0,
          boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
        }}>
          <Icon size={20} color="#fff" />
        </div>
        <div>
          <div style={{ fontSize: 15, fontWeight: 800, color: "#0A1628", lineHeight: 1.2 }}>
            {label}
          </div>
          <div style={{ fontSize: 12, color: "#6B7280", marginTop: 3 }}>
            {desc}
          </div>
        </div>
      </div>
      <ArrowRight size={18} color="#00AEEF" style={{ flexShrink: 0, marginLeft: 12 }} />
    </button>
  );
}

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Categories />
      <Products />

      {/* All section nav cards */}
      <div style={{
        borderTop: "3px solid transparent",
        borderImage: "linear-gradient(90deg, #00AEEF, rgba(0,174,239,0.15)) 1",
        borderBottom: "1px solid #E8F0FE",
        background: "linear-gradient(180deg, #F5FBFF 0%, #EBF5FF 100%)",
      }}>
        {navCards.map((card) => (
          <SectionNavCard key={card.to} {...card} />
        ))}
      </div>

      <Footer />

      <style>{`
        @media (max-width: 768px) {
          .snc-btn { padding: 14px 16px !important; }
        }
      `}</style>
    </>
  );
}
