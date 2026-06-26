import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router";
import { Star, Zap, Heart, ArrowRight } from "lucide-react";
import { ProductModal, type ProductData } from "./ProductModal";
import type { AdminProduct } from "../admin/AdminDashboard";

const allProducts = [
  {
    id: 1,
    name: "ProDrive Elite Power Chair",
    category: "Power Wheelchair",
    price: 1299,
    originalPrice: 1599,
    rating: 4.9,
    reviews: 87,
    badge: "Best Seller",
    badgeColor: "#00AEEF",
    features: ["300 lbs capacity", "18-mile range", "USB charging"],
    img: "https://images.unsplash.com/photo-1642680936843-b09109c69104?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw1fHx3aGVlbGNoYWlyJTIwbW9iaWxpdHklMjBzY290ZXIlMjBpbmRlcGVuZGVuY2UlMjBlbGRlcmx5fGVufDF8fHx8MTc4MjM0MzQzN3ww&ixlib=rb-4.1.0&q=80&w=400",
    tab: "wheelchairs",
  },
  {
    id: 2,
    name: "SunRider 4-Wheel Scooter",
    category: "Mobility Scooter",
    price: 899,
    originalPrice: 1099,
    rating: 4.8,
    reviews: 64,
    badge: "Top Rated",
    badgeColor: "#22C55E",
    features: ["15 mph top speed", "Long range battery", "Basket included"],
    img: "https://images.unsplash.com/photo-1773239677122-2590354f76a4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxtb2JpbGl0eSUyMHNjb290ZXIlMjBlbGVjdHJpYyUyMHNlbmlvciUyMG91dGRvb3J8ZW58MXx8fHwxNzgyMzQzNDQyfDA&ixlib=rb-4.1.0&q=80&w=400",
    tab: "scooters",
  },
  {
    id: 3,
    name: "LiteGlide Transport Chair",
    category: "Manual Wheelchair",
    price: 299,
    originalPrice: 399,
    rating: 4.7,
    reviews: 102,
    badge: "Great Value",
    badgeColor: "#F59E0B",
    features: ["Only 19 lbs", "Foldable frame", "Padded armrests"],
    img: "https://images.unsplash.com/photo-1589228589773-7ebefccb6dfc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw2fHx3aGVlbGNoYWlyJTIwbW9iaWxpdHklMjBzY290ZXIlMjBpbmRlcGVuZGVuY2UlMjBlbGRlcmx5fGVufDF8fHx8MTc4MjM0MzQzN3ww&ixlib=rb-4.1.0&q=80&w=400",
    tab: "wheelchairs",
  },
  {
    id: 4,
    name: "Freedom Cruiser 3-Wheel",
    category: "Mobility Scooter",
    price: 749,
    originalPrice: 949,
    rating: 4.8,
    reviews: 55,
    badge: "New Arrival",
    badgeColor: "#8B5CF6",
    features: ["Tight turning radius", "Airline friendly", "Easy disassembly"],
    img: "https://images.unsplash.com/photo-1781265285307-e1b29b5774ab?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw0fHxtb2JpbGl0eSUyMHNjb290ZXIlMjBlbGVjdHJpYyUyMHNlbmlvciUyMG91dGRvb3J8ZW58MXx8fHwxNzgyMzQzNDQyfDA&ixlib=rb-4.1.0&q=80&w=400",
    tab: "scooters",
  },
  {
    id: 5,
    name: "ComfortPlus Gel Cushion",
    category: "Accessory",
    price: 79,
    originalPrice: 99,
    rating: 4.9,
    reviews: 218,
    badge: "Popular",
    badgeColor: "#FF6B8A",
    features: ["Pressure relief", "Machine washable", "Universal fit"],
    img: "https://images.unsplash.com/photo-1543333995-a78aea2eee50?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aGVlbGNoYWlyJTIwbW9iaWxpdHklMjBzY290ZXIlMjBpbmRlcGVuZGVuY2UlMjBlbGRlcmx5fGVufDF8fHx8MTc4MjM0MzQzN3ww&ixlib=rb-4.1.0&q=80&w=400",
    tab: "accessories",
  },
  {
    id: 6,
    name: "MaxPower Heavy Duty Chair",
    category: "Power Wheelchair",
    price: 1899,
    originalPrice: 2299,
    rating: 4.9,
    reviews: 42,
    badge: "Heavy Duty",
    badgeColor: "#0A1628",
    features: ["450 lbs capacity", "All-terrain wheels", "Dual joystick"],
    img: "https://images.unsplash.com/photo-1619618691037-751d1e6c9ad1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHx3aGVlbGNoYWlyJTIwbW9iaWxpdHklMjBzY290ZXIlMjBpbmRlcGVuZGVuY2UlMjBlbGRlcmx5fGVufDF8fHx8MTc4MjM0MzQzN3ww&ixlib=rb-4.1.0&q=80&w=400",
    tab: "wheelchairs",
  },
];

const tabs = [
  { id: "all", label: "All Products" },
  { id: "scooters", label: "Scooters" },
  { id: "wheelchairs", label: "Wheelchairs" },
  { id: "accessories", label: "Accessories" },
];

export function Products() {
  const navigate  = useNavigate();
  const location  = useLocation();

  // Read ?tab= from URL (set by category cards)
  const urlTab = new URLSearchParams(location.search).get("tab") ?? "all";
  const [activeTab, setActiveTab] = useState(urlTab);
  const [wishlist, setWishlist] = useState<number[]>([]);
  const [adminProducts, setAdminProducts] = useState<AdminProduct[]>([]);
  const [modalProduct, setModalProduct] = useState<ProductData | null>(null);

  // Sync tab when URL changes (e.g. navigating from Categories)
  useEffect(() => {
    const t = new URLSearchParams(location.search).get("tab") ?? "all";
    setActiveTab(t);
    // Scroll to products section smoothly
    if (t !== "all") {
      setTimeout(() => {
        document.getElementById("products")?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 80);
    }
  }, [location.search]);

  useEffect(() => {
    try {
      const stored = localStorage.getItem("mmd_admin_products");
      if (stored) setAdminProducts(JSON.parse(stored));
    } catch {}
  }, []);

  const combined = [
    ...allProducts,
    ...adminProducts.map((p) => ({
      id: p.id as unknown as number,
      name: p.name,
      category: p.category,
      price: p.price,
      originalPrice: p.originalPrice,
      rating: p.rating,
      reviews: p.reviews,
      badge: p.badge,
      badgeColor: p.badgeColor,
      features: p.features,
      img: p.img,
      tab: p.tab,
      isAdmin: true,
    })),
  ];

  const filtered = activeTab === "all"
    ? combined
    : combined.filter((p) => p.tab === activeTab);

  const toggleWishlist = (id: number | string) =>
    setWishlist((prev) => prev.includes(id as number) ? prev.filter((x) => x !== id) : [...prev, id as number]);

  return (
    <section id="products" style={{ padding: "56px 10px 72px", background: "linear-gradient(180deg, #F8FAFC 0%, #F0F8FF 100%)" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        {/* Compact header */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 12, marginBottom: 20 }}>
          <div style={{
            display: "inline-block",
            background: "#E8F7FF", borderRadius: 100,
            padding: "5px 16px",
            border: "1px solid rgba(0,174,239,0.2)",
          }}>
            <span style={{ color: "#00AEEF", fontSize: 12, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase" }}>
              Our Products
            </span>
          </div>
          <span style={{ fontSize: 13, color: "#6B7280" }}>
            Free consultation &amp; local delivery · Ruskin, FL
          </span>
        </div>

        {/* Tabs */}
        <div className="prod-tabs" style={{ display: "flex", justifyContent: "flex-start", gap: 8, marginBottom: 24, flexWrap: "nowrap", overflowX: "auto", paddingBottom: 2 }}>
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                padding: "10px 24px", borderRadius: 100,
                border: activeTab === tab.id ? "none" : "1.5px solid #E2E8F0",
                background: activeTab === tab.id ? "linear-gradient(135deg, #00AEEF, #0080CC)" : "#fff",
                color: activeTab === tab.id ? "#fff" : "#64748B",
                fontSize: 14, fontWeight: 700, cursor: "pointer",
                boxShadow: activeTab === tab.id ? "0 4px 14px rgba(0,174,239,0.35)" : "none",
                transition: "all 0.2s",
                whiteSpace: "nowrap", flexShrink: 0,
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: 24,
        }} className="products-grid">
          {filtered.map((product) => (
            <div
              key={product.id}
              className="prod-card"
              onClick={() => setModalProduct({
                id: product.id, name: product.name, category: product.category,
                price: product.price, originalPrice: product.originalPrice,
                rating: product.rating, reviews: product.reviews,
                badge: product.badge, badgeColor: product.badgeColor,
                features: product.features, img: product.img,
              })}
              style={{
                background: "#fff",
                borderRadius: 20, overflow: "hidden",
                boxShadow: "0 1px 3px rgba(0,0,0,0.06), 0 4px 20px rgba(0,0,0,0.04)",
                border: "1px solid #F1F5F9",
                transition: "all 0.3s ease",
                cursor: "pointer",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget).style.transform = "translateY(-6px)";
                (e.currentTarget).style.boxShadow = "0 20px 56px rgba(0,174,239,0.14), 0 6px 20px rgba(0,0,0,0.1)";
                (e.currentTarget).style.borderColor = "rgba(0,174,239,0.3)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget).style.transform = "none";
                (e.currentTarget).style.boxShadow = "0 1px 3px rgba(0,0,0,0.06), 0 4px 20px rgba(0,0,0,0.04)";
                (e.currentTarget).style.borderColor = "#F1F5F9";
              }}
            >
              {/* Image */}
              <div style={{ position: "relative", aspectRatio: "4/3", overflow: "hidden" }}>
                <img
                  src={product.img}
                  alt={product.name}
                  style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.4s ease" }}
                  onMouseEnter={(e) => { (e.target as HTMLImageElement).style.transform = "scale(1.05)"; }}
                  onMouseLeave={(e) => { (e.target as HTMLImageElement).style.transform = "scale(1)"; }}
                />
                {/* Badge */}
                <div style={{
                  position: "absolute", top: 14, left: 14,
                  background: product.badgeColor, color: "#fff",
                  borderRadius: 100, padding: "4px 12px",
                  fontSize: 11, fontWeight: 800,
                }}>
                  {product.badge}
                </div>
                {/* Wishlist */}
                <button
                  onClick={(e) => { e.stopPropagation(); toggleWishlist(product.id); }}
                  style={{
                    position: "absolute", top: 14, right: 14,
                    width: 36, height: 36, borderRadius: "50%",
                    background: "#fff", border: "none", cursor: "pointer",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
                    transition: "all 0.2s",
                  }}
                >
                  <Heart
                    size={16}
                    color={wishlist.includes(product.id) ? "#FF6B8A" : "#9CA3AF"}
                    fill={wishlist.includes(product.id) ? "#FF6B8A" : "none"}
                  />
                </button>
                {/* Discount */}
                <div style={{
                  position: "absolute", bottom: 14, right: 14,
                  background: "#22C55E", color: "#fff",
                  borderRadius: 8, padding: "3px 10px",
                  fontSize: 12, fontWeight: 800,
                }}>
                  Save ${product.originalPrice - product.price}
                </div>
              </div>

              {/* Content */}
              <div className="prod-body" style={{ padding: "20px 22px 24px" }}>
                <p className="prod-cat" style={{ fontSize: 12, color: "#00AEEF", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 6 }}>
                  {product.category}
                </p>
                <h3 className="prod-name" style={{ fontSize: 17, fontWeight: 800, color: "#0A1628", marginBottom: 8, lineHeight: 1.3 }}>
                  {product.name}
                </h3>

                {/* Rating */}
                <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 12 }}>
                  <div style={{ display: "flex", gap: 2 }}>
                    {[1,2,3,4,5].map((i) => (
                      <Star key={i} size={13} color="#FFD700" fill={i <= Math.floor(product.rating) ? "#FFD700" : "none"} />
                    ))}
                  </div>
                  <span style={{ fontSize: 13, color: "#374151", fontWeight: 600 }}>{product.rating}</span>
                  <span style={{ fontSize: 13, color: "#9CA3AF" }}>({product.reviews} reviews)</span>
                </div>

                {/* Features */}
                <div className="prod-features" style={{ display: "flex", flexDirection: "column", gap: 4, marginBottom: 16 }}>
                  {product.features.map((f) => (
                    <div key={f} style={{ display: "flex", alignItems: "center", gap: 6 }}>
                      <div style={{ width: 5, height: 5, borderRadius: "50%", background: "#00AEEF", flexShrink: 0 }} />
                      <span style={{ fontSize: 13, color: "#6B7280" }}>{f}</span>
                    </div>
                  ))}
                </div>

                {/* Price + CTA */}
                <div className="prod-price-row" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
                  <div>
                    <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
                      <span className="prod-price" style={{ fontSize: 22, fontWeight: 900, color: "#0A1628" }}>
                        ${product.price.toLocaleString()}
                      </span>
                      <span className="prod-orig-price" style={{ fontSize: 14, color: "#9CA3AF", textDecoration: "line-through" }}>
                        ${product.originalPrice.toLocaleString()}
                      </span>
                    </div>
                  </div>
                  <button
                    className="prod-shop-btn"
                    onClick={(e) => {
                      e.stopPropagation();
                      navigate("/checkout", {
                        state: {
                          buyNow: {
                            id: product.id, name: product.name, category: product.category,
                            price: product.price, originalPrice: product.originalPrice,
                            img: product.img, badge: product.badge, badgeColor: product.badgeColor,
                            quantity: 1,
                          },
                        },
                      });
                    }}
                    style={{
                      display: "flex", alignItems: "center", justifyContent: "center", gap: 6,
                      background: "linear-gradient(135deg, #00AEEF, #0080CC)",
                      color: "#fff", border: "none", borderRadius: 10,
                      padding: "10px 18px", fontSize: 13, fontWeight: 700,
                      cursor: "pointer", boxShadow: "0 4px 14px rgba(0,174,239,0.35)",
                      whiteSpace: "nowrap", transition: "all 0.2s",
                    }}
                    onMouseEnter={(e) => { (e.currentTarget).style.transform = "translateY(-1px)"; }}
                    onMouseLeave={(e) => { (e.currentTarget).style.transform = "none"; }}
                  >
                    <Zap size={14} />
                    Buy Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View all CTA — hidden on the /products page itself */}
        {typeof window !== "undefined" && window.location.pathname !== "/products" && (
          <div style={{ textAlign: "center", marginTop: 36 }}>
            <button
              onClick={() => navigate("/products")}
              style={{
                display: "inline-flex", alignItems: "center", gap: 8,
                background: "none", border: "2px solid #00AEEF",
                color: "#00AEEF", borderRadius: 14,
                padding: "14px 36px", fontSize: 16, fontWeight: 700,
                cursor: "pointer", transition: "all 0.2s",
              }}
              onMouseEnter={(e) => { (e.currentTarget).style.background = "#00AEEF"; (e.currentTarget).style.color = "#fff"; }}
              onMouseLeave={(e) => { (e.currentTarget).style.background = "none"; (e.currentTarget).style.color = "#00AEEF"; }}
            >
              View All Products <ArrowRight size={18} />
            </button>
          </div>
        )}
      </div>

      {modalProduct && <ProductModal product={modalProduct} onClose={() => setModalProduct(null)} />}

      <style>{`
        @media (max-width: 900px) {
          .products-grid { grid-template-columns: repeat(2, 1fr) !important; gap: 14px !important; }
        }
        @media (max-width: 768px) {
          .products-grid    { grid-template-columns: repeat(2, 1fr) !important; gap: 10px !important; }
          .prod-card        { border-radius: 14px !important; }
          .prod-body        { padding: 10px 10px 12px !important; }
          .prod-cat         { font-size: 9px !important; margin-bottom: 3px !important; }
          .prod-name        { font-size: 12px !important; margin-bottom: 5px !important; }
          .prod-features    { display: none !important; }
          .prod-price       { font-size: 15px !important; }
          .prod-orig-price  { display: none !important; }
          .prod-price-row   { flex-direction: column !important; align-items: stretch !important; gap: 8px !important; }
          .prod-shop-btn    { width: 100% !important; padding: 9px 10px !important; font-size: 12px !important; border-radius: 8px !important; }
          .prod-tabs        { gap: 6px !important; margin-bottom: 16px !important; }
          .prod-tabs button { padding: 8px 14px !important; font-size: 12px !important; }
          .prod-tabs::-webkit-scrollbar { display: none; }
        }
      `}</style>
    </section>
  );
}
