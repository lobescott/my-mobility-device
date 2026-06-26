import { useState, useEffect } from "react";
import { X, Star, Minus, Plus, ShoppingCart, Check, ShieldCheck } from "lucide-react";
import { useCart } from "../context/CartContext";

export interface ProductData {
  id: number | string;
  name: string;
  category: string;
  price: number;
  originalPrice: number;
  rating: number;
  reviews: number;
  badge: string;
  badgeColor: string;
  features: string[];
  img: string;
}

/* ── Brand-style SVG icons ── */
const CardIcon = () => (
  <svg width="26" height="18" viewBox="0 0 28 20" fill="none">
    <rect width="28" height="20" rx="3" fill="#1A1F71"/>
    <text x="3" y="14" fill="#FFD700" fontSize="9" fontWeight="900" fontFamily="Arial,sans-serif">VISA</text>
    <circle cx="20" cy="10" r="5" fill="#EB001B" opacity="0.9"/>
    <circle cx="24" cy="10" r="5" fill="#F79E1B" opacity="0.9"/>
    <path d="M22 6.8a5 5 0 0 1 0 6.4A5 5 0 0 1 22 6.8z" fill="#FF5F00"/>
  </svg>
);
const PayPalIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
    <text x="1" y="18" fontSize="18" fontWeight="900" fill="#003087" fontFamily="Arial,sans-serif">P</text>
    <text x="7" y="18" fontSize="18" fontWeight="900" fill="#009CDE" fontFamily="Arial,sans-serif">P</text>
  </svg>
);
const ApplePayIcon = () => (
  <svg width="34" height="14" viewBox="0 0 38 16" fill="none">
    <text x="2" y="13" fontSize="12" fontWeight="600" fill="#000" fontFamily="-apple-system,Arial,sans-serif">Pay</text>
    <circle cx="32" cy="8" r="7" fill="#000"/>
    <path d="M32 4.5c.8 0 1.4.6 1.4 1.3 0 .8-.6 1.4-1.4 1.4s-1.4-.6-1.4-1.4c0-.7.6-1.3 1.4-1.3zm1.8 7h-3.6c-.2 0-.4-.1-.4-.3l-.4-4.2h4.8l-.4 4.2c0 .2-.2.3-.4.3z" fill="#fff"/>
  </svg>
);
const BitcoinIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="12" r="12" fill="#F7931A"/>
    <text x="6.5" y="16.5" fontSize="13" fontWeight="900" fill="#fff" fontFamily="Arial,sans-serif">₿</text>
  </svg>
);

const METHODS = [
  { id: "card",   label: "Credit / Debit", sub: "Visa · MC · Amex",  BrandIcon: CardIcon    },
  { id: "paypal", label: "PayPal",          sub: "Fast & secure",     BrandIcon: PayPalIcon  },
  { id: "apple",  label: "Apple Pay",       sub: "One-touch confirm", BrandIcon: ApplePayIcon},
  { id: "crypto", label: "Bitcoin (BTC)",   sub: "Crypto accepted",   BrandIcon: BitcoinIcon },
];

export function ProductModal({ product, onClose }: { product: ProductData; onClose: () => void }) {
  const { addItem, openDrawer } = useCart();
  const [qty, setQty]                 = useState(1);
  const [method, setMethod]           = useState("card");
  const [addedToCart, setAddedToCart] = useState(false);
  const [step, setStep]               = useState<"view" | "checkout" | "confirmed">("view");
  const orderRef = `MMD-${Date.now().toString().slice(-6)}`;

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  const discount     = product.originalPrice - product.price;
  const subtotal     = product.price * qty;
  const totalSavings = discount * qty;
  const pctOff       = Math.round((discount / product.originalPrice) * 100);

  const doAdd = () => {
    addItem({
      id: product.id, name: product.name, price: product.price,
      originalPrice: product.originalPrice, img: product.img,
      category: product.category, badge: product.badge, badgeColor: product.badgeColor,
    }, qty);
  };

  const handleAddToCart = () => {
    doAdd();
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  const handlePlaceOrder = () => { doAdd(); setStep("confirmed"); };

  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed", inset: 0, zIndex: 1000,
        background: "rgba(10,22,40,0.72)",
        backdropFilter: "blur(5px)",
        display: "flex", alignItems: "center", justifyContent: "center",
        padding: 16,
        animation: "pmFadeIn 0.2s ease",
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="pmodal-wrap"
        style={{
          background: "#fff", borderRadius: 24,
          width: "100%", maxWidth: 900,
          maxHeight: "92vh", overflow: "auto",
          boxShadow: "0 32px 80px rgba(0,0,0,0.4)",
          position: "relative",
          animation: "pmScaleIn 0.22s ease",
        }}
      >
        {/* Close */}
        <button
          onClick={onClose}
          style={{
            position: "absolute", top: 14, right: 14, zIndex: 10,
            width: 34, height: 34, borderRadius: "50%",
            background: "rgba(15,23,42,0.08)", border: "none",
            cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center",
            transition: "background 0.15s",
          }}
          onMouseEnter={(e) => { (e.currentTarget).style.background = "#F1F5F9"; }}
          onMouseLeave={(e) => { (e.currentTarget).style.background = "rgba(15,23,42,0.08)"; }}
        >
          <X size={17} color="#0A1628" />
        </button>

        <div className="pmodal-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr" }}>

          {/* ── LEFT: Product visuals ── */}
          <div>
            <div style={{ position: "relative", aspectRatio: "1/1", overflow: "hidden", borderRadius: "24px 0 0 0" }}>
              <img
                src={product.img} alt={product.name}
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
              <div style={{
                position: "absolute", top: 14, left: 14,
                background: product.badgeColor, color: "#fff",
                borderRadius: 100, padding: "4px 14px", fontSize: 12, fontWeight: 800,
              }}>
                {product.badge}
              </div>
              <div style={{
                position: "absolute", bottom: 14, right: 14,
                background: "#22C55E", color: "#fff",
                borderRadius: 10, padding: "4px 12px", fontSize: 12, fontWeight: 800,
              }}>
                Save ${discount.toLocaleString()} ({pctOff}% off)
              </div>
            </div>

            <div style={{ padding: "22px 26px 28px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 4, marginBottom: 8 }}>
                {[1,2,3,4,5].map((s) => (
                  <Star key={s} size={13} color="#FFD700" fill={s <= Math.floor(product.rating) ? "#FFD700" : "none"} />
                ))}
                <span style={{ fontSize: 13, color: "#374151", fontWeight: 600, marginLeft: 5 }}>{product.rating}</span>
                <span style={{ fontSize: 12, color: "#9CA3AF" }}>({product.reviews} reviews)</span>
              </div>
              <p style={{ fontSize: 11, color: "#00AEEF", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 6 }}>
                {product.category}
              </p>
              <h2 style={{ fontSize: 20, fontWeight: 900, color: "#0A1628", marginBottom: 16, lineHeight: 1.25 }}>
                {product.name}
              </h2>
              <div style={{ display: "flex", flexDirection: "column", gap: 9 }}>
                {product.features.map((f) => (
                  <div key={f} style={{ display: "flex", alignItems: "center", gap: 9 }}>
                    <div style={{ width: 18, height: 18, borderRadius: "50%", background: "#F0FDF4", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                      <Check size={11} color="#22C55E" />
                    </div>
                    <span style={{ fontSize: 13, color: "#374151" }}>{f}</span>
                  </div>
                ))}
              </div>
              {/* Trust badges */}
              <div style={{ display: "flex", gap: 8, marginTop: 20 }}>
                {["Free Delivery", "Warranty Included", "Setup Included"].map((t) => (
                  <div key={t} style={{
                    background: "#F8FAFC", border: "1px solid #E2E8F0",
                    borderRadius: 8, padding: "4px 10px",
                    fontSize: 10, fontWeight: 600, color: "#6B7280",
                  }}>
                    {t}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ── RIGHT: Purchase panel ── */}
          <div
            className="pmodal-right"
            style={{
              padding: "32px 28px",
              background: "#F8FAFC",
              borderRadius: "0 24px 24px 0",
              display: "flex", flexDirection: "column", gap: 18,
            }}
          >

            {/* ── STEP 1: View — price, qty, main CTAs ── */}
            {step === "view" && (
              <>
                {/* Price */}
                <div>
                  <div style={{ display: "flex", alignItems: "baseline", gap: 10, marginBottom: 4 }}>
                    <span style={{ fontSize: 32, fontWeight: 900, color: "#0A1628" }}>
                      ${product.price.toLocaleString()}
                    </span>
                    <span style={{ fontSize: 17, color: "#9CA3AF", textDecoration: "line-through" }}>
                      ${product.originalPrice.toLocaleString()}
                    </span>
                  </div>
                  <span style={{
                    display: "inline-block", background: "#F0FDF4", color: "#16A34A",
                    borderRadius: 8, padding: "3px 10px", fontSize: 12, fontWeight: 700,
                  }}>
                    You save ${discount.toLocaleString()} ({pctOff}% off)
                  </span>
                </div>

                {/* Qty selector */}
                <div>
                  <div style={{ fontSize: 12, fontWeight: 700, color: "#374151", textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 8 }}>
                    Quantity
                  </div>
                  <div style={{ display: "flex", alignItems: "center" }}>
                    <button
                      onClick={() => setQty((q) => Math.max(1, q - 1))}
                      style={{
                        width: 38, height: 38, borderRadius: "10px 0 0 10px",
                        border: "1.5px solid #E2E8F0", borderRight: "none",
                        background: "#fff", cursor: "pointer",
                        display: "flex", alignItems: "center", justifyContent: "center",
                      }}
                    >
                      <Minus size={14} color="#374151" />
                    </button>
                    <div style={{
                      width: 52, height: 38, border: "1.5px solid #E2E8F0",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      fontSize: 15, fontWeight: 800, color: "#0A1628", background: "#fff",
                    }}>
                      {qty}
                    </div>
                    <button
                      onClick={() => setQty((q) => q + 1)}
                      style={{
                        width: 38, height: 38, borderRadius: "0 10px 10px 0",
                        border: "1.5px solid #E2E8F0", borderLeft: "none",
                        background: "#fff", cursor: "pointer",
                        display: "flex", alignItems: "center", justifyContent: "center",
                      }}
                    >
                      <Plus size={14} color="#374151" />
                    </button>
                  </div>
                </div>

                {/* Trust badges */}
                <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <ShieldCheck size={13} color="#22C55E" />
                  <span style={{ fontSize: 11, color: "#9CA3AF" }}>Free delivery · Warranty included · Easy returns</span>
                </div>

                {/* Spacer so buttons sit naturally */}
                <div style={{ flex: 1 }} />

                {/* CTAs */}
                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                  <button
                    onClick={() => setStep("checkout")}
                    style={{
                      width: "100%", padding: "15px",
                      background: "linear-gradient(135deg, #00AEEF, #0080CC)",
                      color: "#fff", border: "none", borderRadius: 13,
                      fontSize: 15, fontWeight: 800, cursor: "pointer",
                      boxShadow: "0 6px 20px rgba(0,174,239,0.38)",
                      transition: "transform 0.15s, box-shadow 0.15s",
                    }}
                    onMouseEnter={(e) => { (e.currentTarget).style.transform = "translateY(-1px)"; (e.currentTarget).style.boxShadow = "0 10px 28px rgba(0,174,239,0.5)"; }}
                    onMouseLeave={(e) => { (e.currentTarget).style.transform = "none"; (e.currentTarget).style.boxShadow = "0 6px 20px rgba(0,174,239,0.38)"; }}
                  >
                    Buy Now
                  </button>
                  <button
                    onClick={handleAddToCart}
                    style={{
                      width: "100%", padding: "13px",
                      background: addedToCart ? "#F0FDF4" : "#fff",
                      color: addedToCart ? "#16A34A" : "#0A1628",
                      border: addedToCart ? "2px solid #22C55E" : "2px solid #E2E8F0",
                      borderRadius: 13, fontSize: 14, fontWeight: 700, cursor: "pointer",
                      display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
                      transition: "all 0.2s",
                    }}
                  >
                    {addedToCart
                      ? <><Check size={15} /> Added to Cart!</>
                      : <><ShoppingCart size={15} /> Add to Cart</>
                    }
                  </button>
                </div>
              </>
            )}

            {/* ── STEP 2: Checkout — summary + payment ── */}
            {step === "checkout" && (
              <>
                {/* Back link */}
                <button
                  onClick={() => setStep("view")}
                  style={{
                    background: "none", border: "none", cursor: "pointer",
                    display: "flex", alignItems: "center", gap: 6,
                    color: "#6B7280", fontSize: 13, fontWeight: 600, padding: 0,
                    alignSelf: "flex-start",
                  }}
                >
                  ← Back
                </button>

                {/* Order summary */}
                <div style={{
                  background: "#fff", borderRadius: 14, padding: "16px 18px",
                  border: "1px solid #E8F0FE",
                }}>
                  <div style={{ fontSize: 11, fontWeight: 800, color: "#0A1628", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 12 }}>
                    Order Summary
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                    <div style={{ display: "flex", justifyContent: "space-between" }}>
                      <span style={{ fontSize: 13, color: "#6B7280" }}>Price × {qty}</span>
                      <span style={{ fontSize: 13, fontWeight: 600, color: "#0A1628" }}>${subtotal.toLocaleString()}</span>
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between" }}>
                      <span style={{ fontSize: 13, color: "#16A34A", fontWeight: 600 }}>Savings</span>
                      <span style={{ fontSize: 13, color: "#16A34A", fontWeight: 600 }}>−${totalSavings.toLocaleString()}</span>
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between" }}>
                      <span style={{ fontSize: 13, color: "#6B7280" }}>Delivery</span>
                      <span style={{ fontSize: 13, color: "#16A34A", fontWeight: 600 }}>FREE</span>
                    </div>
                    <div style={{
                      borderTop: "1px solid #F1F5F9", paddingTop: 10, marginTop: 2,
                      display: "flex", justifyContent: "space-between",
                    }}>
                      <span style={{ fontSize: 15, fontWeight: 800, color: "#0A1628" }}>Total</span>
                      <span style={{ fontSize: 16, fontWeight: 900, color: "#0A1628" }}>${subtotal.toLocaleString()}</span>
                    </div>
                  </div>
                </div>

                {/* Payment method */}
                <div>
                  <div style={{ fontSize: 12, fontWeight: 700, color: "#374151", textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 10 }}>
                    Payment Method
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                    {METHODS.map(({ id, label, sub, BrandIcon }) => (
                      <button
                        key={id}
                        onClick={() => setMethod(id)}
                        style={{
                          padding: "10px 10px 8px", borderRadius: 11, textAlign: "left",
                          border: method === id ? "2px solid #00AEEF" : "1.5px solid #E2E8F0",
                          background: method === id ? "#F0FAFF" : "#fff",
                          cursor: "pointer", transition: "all 0.15s",
                        }}
                      >
                        <div style={{ marginBottom: 5, height: 22, display: "flex", alignItems: "center" }}>
                          <BrandIcon />
                        </div>
                        <div style={{ fontSize: 11, fontWeight: 700, color: method === id ? "#00AEEF" : "#0A1628", marginBottom: 2 }}>
                          {label}
                        </div>
                        <div style={{ fontSize: 9.5, color: "#9CA3AF", lineHeight: 1.3 }}>{sub}</div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Security */}
                <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <ShieldCheck size={13} color="#22C55E" />
                  <span style={{ fontSize: 11, color: "#9CA3AF" }}>Secure checkout · 30-day returns · Free delivery</span>
                </div>

                {/* Place order */}
                <button
                  onClick={handlePlaceOrder}
                  style={{
                    width: "100%", padding: "15px",
                    background: "linear-gradient(135deg, #00AEEF, #0080CC)",
                    color: "#fff", border: "none", borderRadius: 13,
                    fontSize: 15, fontWeight: 800, cursor: "pointer",
                    boxShadow: "0 6px 20px rgba(0,174,239,0.38)",
                    transition: "transform 0.15s, box-shadow 0.15s",
                  }}
                  onMouseEnter={(e) => { (e.currentTarget).style.transform = "translateY(-1px)"; (e.currentTarget).style.boxShadow = "0 10px 28px rgba(0,174,239,0.5)"; }}
                  onMouseLeave={(e) => { (e.currentTarget).style.transform = "none"; (e.currentTarget).style.boxShadow = "0 6px 20px rgba(0,174,239,0.38)"; }}
                >
                  Place Order
                </button>
              </>
            )}

            {/* ── STEP 3: Confirmed ── */}
            {step === "confirmed" && (
              <div style={{
                display: "flex", flexDirection: "column", alignItems: "center",
                justifyContent: "center", textAlign: "center", flex: 1, padding: "24px 0",
              }}>
                <div style={{
                  width: 76, height: 76, borderRadius: "50%",
                  background: "linear-gradient(135deg, #22C55E, #16A34A)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  marginBottom: 22,
                  boxShadow: "0 8px 28px rgba(34,197,94,0.35)",
                }}>
                  <Check size={36} color="#fff" strokeWidth={3} />
                </div>
                <h3 style={{ fontSize: 22, fontWeight: 900, color: "#0A1628", marginBottom: 8 }}>
                  Order Submitted!
                </h3>
                <p style={{ fontSize: 13, color: "#6B7280", lineHeight: 1.65, maxWidth: 260, marginBottom: 10 }}>
                  Your request for <strong style={{ color: "#0A1628" }}>{product.name}</strong> has been received.
                </p>
                <div style={{
                  background: "#E8F7FF", borderRadius: 10, padding: "7px 20px",
                  fontSize: 12, color: "#00AEEF", fontWeight: 700, marginBottom: 18,
                  letterSpacing: "0.04em",
                }}>
                  Order #{orderRef}
                </div>
                <p style={{ fontSize: 13, color: "#6B7280", lineHeight: 1.65, maxWidth: 280, marginBottom: 28 }}>
                  We'll contact you within 1 business day to confirm your{" "}
                  <strong style={{ color: "#0A1628" }}>
                    {METHODS.find((m) => m.id === method)?.label}
                  </strong>{" "}
                  payment and arrange free delivery.
                </p>
                <div style={{ display: "flex", flexDirection: "column", gap: 10, width: "100%" }}>
                  <button
                    onClick={() => { openDrawer(); onClose(); }}
                    style={{
                      width: "100%", padding: "13px",
                      background: "linear-gradient(135deg, #00AEEF, #0080CC)",
                      color: "#fff", border: "none", borderRadius: 12,
                      fontSize: 14, fontWeight: 800, cursor: "pointer",
                    }}
                  >
                    View Cart
                  </button>
                  <button
                    onClick={onClose}
                    style={{
                      width: "100%", padding: "11px",
                      background: "none", border: "1.5px solid #E2E8F0",
                      color: "#6B7280", borderRadius: 12,
                      fontSize: 14, fontWeight: 600, cursor: "pointer",
                    }}
                  >
                    Continue Shopping
                  </button>
                </div>
              </div>
            )}

          </div>
        </div>
      </div>

      <style>{`
        @keyframes pmFadeIn  { from { opacity: 0 } to { opacity: 1 } }
        @keyframes pmScaleIn { from { transform: scale(0.94); opacity: 0 } to { transform: scale(1); opacity: 1 } }
        @media (max-width: 640px) {
          .pmodal-wrap  { border-radius: 18px !important; }
          .pmodal-grid  { grid-template-columns: 1fr !important; }
          .pmodal-grid > div:first-child > div:first-child { border-radius: 18px 18px 0 0 !important; }
          .pmodal-right { border-radius: 0 0 18px 18px !important; padding: 20px 18px !important; }
        }
      `}</style>
    </div>
  );
}
