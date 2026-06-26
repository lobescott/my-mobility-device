import { useState } from "react";
import { useNavigate, useLocation } from "react-router";
import {
  ShieldCheck, Check, ArrowLeft, Truck, PackageCheck, Trash2, Minus, Plus,
} from "lucide-react";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { useCart } from "./context/CartContext";
import { trackActivity } from "./utils/activity";

/* ── Brand SVG icons (4 methods) ── */
const CardIcon = () => (
  <svg width="32" height="20" viewBox="0 0 32 20" fill="none">
    <rect width="32" height="20" rx="3" fill="#1A1F71"/>
    <text x="3" y="14" fill="#FFD700" fontSize="9" fontWeight="900" fontFamily="Arial,sans-serif">VISA</text>
    <circle cx="22" cy="10" r="5" fill="#EB001B" opacity="0.85"/>
    <circle cx="27" cy="10" r="5" fill="#F79E1B" opacity="0.85"/>
    <path d="M24.5 6.3a5 5 0 0 1 0 7.4A5 5 0 0 1 24.5 6.3z" fill="#FF5F00"/>
  </svg>
);
const PayPalIcon = () => (
  <svg width="28" height="20" viewBox="0 0 28 20" fill="none">
    <text x="0" y="16" fontSize="16" fontWeight="900" fill="#003087" fontFamily="Arial,sans-serif">P</text>
    <text x="9" y="16" fontSize="16" fontWeight="900" fill="#009CDE" fontFamily="Arial,sans-serif">P</text>
  </svg>
);
const ApplePayIcon = () => (
  <svg width="44" height="18" viewBox="0 0 44 18" fill="none">
    <text x="2" y="14" fontSize="12" fontWeight="700" fill="#000" fontFamily="-apple-system,Arial,sans-serif"> Pay</text>
    <circle cx="38" cy="9" r="8" fill="#000"/>
    <path d="M38 5c.9 0 1.6.7 1.6 1.5 0 .9-.7 1.6-1.6 1.6s-1.6-.7-1.6-1.6C36.4 5.7 37.1 5 38 5zm2 8h-4c-.2 0-.4-.1-.4-.3l-.5-4.7h5.4l-.5 4.7c0 .2-.2.3-.4.3z" fill="#fff"/>
  </svg>
);
const BitcoinIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="12" r="12" fill="#F7931A"/>
    <text x="6" y="16.5" fontSize="13" fontWeight="900" fill="#fff" fontFamily="Arial,sans-serif">₿</text>
  </svg>
);

const METHODS = [
  { id: "card",   label: "Credit / Debit", sub: "Visa · MC · Amex",   BrandIcon: CardIcon    },
  { id: "paypal", label: "PayPal",          sub: "Fast & secure",      BrandIcon: PayPalIcon  },
  { id: "apple",  label: "Apple Pay",       sub: "One-touch confirm",  BrandIcon: ApplePayIcon},
  { id: "crypto", label: "Bitcoin (BTC)",   sub: "Crypto accepted",    BrandIcon: BitcoinIcon },
];

const inp: React.CSSProperties = {
  width: "100%", padding: "9px 12px", borderRadius: 9,
  border: "1.5px solid #E2E8F0", fontSize: 13, color: "#0A1628",
  background: "#FAFCFF", outline: "none", boxSizing: "border-box",
  fontFamily: "inherit", transition: "border-color 0.15s",
};

export default function CheckoutPage() {
  const navigate  = useNavigate();
  const location  = useLocation();
  const { items: cartItems, updateQty, removeItem, totalPrice: cartTotal, clearCart } = useCart();

  // Buy Now flow: product passed via router state, bypasses the cart entirely
  const buyNowRaw = (location.state as { buyNow?: { id: number|string; name: string; category: string; price: number; originalPrice: number; img: string; badge: string; badgeColor: string; quantity: number } } | null)?.buyNow;
  const [buyNowQty, setBuyNowQty] = useState(buyNowRaw?.quantity ?? 1);

  const isBuyNow = !!buyNowRaw;
  const items = isBuyNow
    ? [{ ...buyNowRaw!, quantity: buyNowQty }]
    : cartItems;
  const totalPrice = isBuyNow
    ? buyNowRaw!.price * buyNowQty
    : cartTotal;

  const [method, setMethod]       = useState("card");
  const [confirmed, setConfirmed] = useState(false);
  const [loading, setLoading]     = useState(false);
  const [ship, setShip] = useState({
    name: "", phone: "", email: "",
    address: "", zip: "", city: "Ruskin, FL",
    countryType: "us" as "us" | "other",
    otherCountry: "", otherCity: "",
  });

  const orderRef     = `MMD-${Date.now().toString().slice(-6)}`;
  const totalSavings = items.reduce((s, i) => s + (i.originalPrice - i.price) * i.quantity, 0);

  const handlePlaceOrder = () => {
    setLoading(true);
    setTimeout(() => {
      // Persist order to localStorage for admin dashboard
      const order = {
        id: orderRef,
        ref: orderRef,
        timestamp: Date.now(),
        customer: {
          name: ship.name,
          email: ship.email,
          phone: ship.phone,
          address: ship.address,
          zip: ship.zip,
          city: ship.countryType === "us" ? ship.city : ship.otherCity,
          country: ship.countryType === "us" ? "United States" : (ship.otherCountry || "Other"),
        },
        items: items.map((i) => ({
          id: i.id, name: i.name, price: i.price,
          originalPrice: i.originalPrice, quantity: i.quantity,
          img: i.img, category: i.category,
        })),
        total: totalPrice,
        paymentMethod: METHODS.find((m) => m.id === method)?.label ?? method,
        status: "pending",
      };
      try {
        const orders = JSON.parse(localStorage.getItem("mmd_orders") || "[]");
        orders.unshift(order);
        localStorage.setItem("mmd_orders", JSON.stringify(orders));
      } catch {}
      trackActivity("order_placed", `Order ${orderRef} — ${ship.name || "Guest"}`, `$${totalPrice}`);
      setLoading(false);
      clearCart();
      setConfirmed(true);
    }, 1400);
  };

  /* ── Confirmation screen ── */
  if (confirmed) {
    return (
      <>
        <Navbar />
        <div style={{ paddingTop: 96, minHeight: "100vh", background: "linear-gradient(160deg,#EFF8FF 0%,#DBEAFE 100%)", display: "flex", alignItems: "center", justifyContent: "center", padding: "120px 20px 60px" }}>
          <div style={{ background: "#fff", borderRadius: 28, padding: "48px 40px", maxWidth: 460, width: "100%", textAlign: "center", boxShadow: "0 20px 80px rgba(0,174,239,0.15)" }}>
            <div style={{ width: 80, height: 80, borderRadius: "50%", background: "linear-gradient(135deg,#22C55E,#16A34A)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px", boxShadow: "0 10px 32px rgba(34,197,94,0.35)" }}>
              <Check size={38} color="#fff" strokeWidth={3} />
            </div>
            <h2 style={{ fontSize: 26, fontWeight: 900, color: "#0A1628", marginBottom: 8 }}>Order Placed!</h2>
            <p style={{ fontSize: 14, color: "#6B7280", lineHeight: 1.7, marginBottom: 12 }}>
              Thanks{ship.name ? `, ${ship.name.split(" ")[0]}` : ""}! We'll contact you within 1 business day to confirm your{" "}
              <strong style={{ color: "#0A1628" }}>{METHODS.find(m => m.id === method)?.label}</strong> payment and arrange free delivery.
            </p>
            <div style={{ background: "#E8F7FF", borderRadius: 10, padding: "8px 20px", display: "inline-block", fontSize: 12, color: "#00AEEF", fontWeight: 800, letterSpacing: "0.05em", marginBottom: 28 }}>
              Order #{orderRef}
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <button onClick={() => navigate("/products")} style={{ width: "100%", padding: "13px", background: "linear-gradient(135deg,#00AEEF,#0080CC)", color: "#fff", border: "none", borderRadius: 12, fontSize: 14, fontWeight: 800, cursor: "pointer", boxShadow: "0 6px 20px rgba(0,174,239,0.38)" }}>
                Continue Shopping
              </button>
              <button onClick={() => navigate("/")} style={{ width: "100%", padding: "11px", background: "none", border: "1.5px solid #E2E8F0", color: "#6B7280", borderRadius: 12, fontSize: 13, fontWeight: 600, cursor: "pointer" }}>
                Back to Home
              </button>
            </div>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  /* ── Empty cart ── */
  if (items.length === 0) {
    return (
      <>
        <Navbar />
        <div style={{ paddingTop: 96, minHeight: "80vh", display: "flex", alignItems: "center", justifyContent: "center", background: "linear-gradient(160deg,#EFF8FF 0%,#DBEAFE 100%)" }}>
          <div style={{ textAlign: "center", padding: "40px 20px" }}>
            <div style={{ fontSize: 52, marginBottom: 14 }}>🛒</div>
            <h2 style={{ fontSize: 22, fontWeight: 800, color: "#0A1628", marginBottom: 6 }}>Your cart is empty</h2>
            <p style={{ color: "#6B7280", marginBottom: 24 }}>Add some products before checking out.</p>
            <button onClick={() => navigate("/products")} style={{ background: "linear-gradient(135deg,#00AEEF,#0080CC)", color: "#fff", border: "none", borderRadius: 12, padding: "12px 26px", fontSize: 14, fontWeight: 700, cursor: "pointer" }}>
              Browse Products
            </button>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  /* ── Main checkout ── */
  return (
    <>
      <Navbar />
      <div style={{ paddingTop: 90, background: "linear-gradient(160deg,#EFF8FF 0%,#DBEAFE 40%,#EFF8FF 100%)", minHeight: "100vh" }}>
        <div style={{ maxWidth: 1080, margin: "0 auto", padding: "26px 20px 60px" }}>

          <button onClick={() => navigate(-1)} style={{ display: "flex", alignItems: "center", gap: 6, background: "none", border: "none", cursor: "pointer", color: "#00AEEF", fontSize: 13, fontWeight: 700, marginBottom: 16, padding: 0 }}>
            <ArrowLeft size={15} /> Back
          </button>

          <h1 style={{ fontSize: "clamp(20px,3vw,26px)", fontWeight: 900, color: "#0A1628", marginBottom: 20, letterSpacing: "-0.02em" }}>
            Checkout
          </h1>

          <div className="checkout-grid" style={{ display: "grid", gridTemplateColumns: "1.2fr 0.8fr", gap: 20, alignItems: "start" }}>

            {/* ── LEFT: Order summary ── */}
            <div style={{ background: "#fff", borderRadius: 18, padding: "18px 18px", boxShadow: "0 4px 24px rgba(0,174,239,0.08),0 1px 4px rgba(0,0,0,0.04)", border: "1px solid rgba(0,174,239,0.1)" }}>
              <h2 style={{ fontSize: 13, fontWeight: 800, color: "#0A1628", marginBottom: 13 }}>
                Order Summary · {items.reduce((s, i) => s + i.quantity, 0)} item{items.reduce((s, i) => s + i.quantity, 0) !== 1 ? "s" : ""}
              </h2>

              <div style={{ display: "flex", flexDirection: "column", gap: 11 }}>
                {items.map((item) => (
                  <div key={item.id} style={{ display: "flex", gap: 11, paddingBottom: 11, borderBottom: "1px solid #F1F5F9" }}>
                    <img src={item.img} alt={item.name} style={{ width: 60, height: 60, objectFit: "cover", borderRadius: 9, flexShrink: 0 }} />
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: 9, color: "#00AEEF", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 1 }}>{item.category}</div>
                      <div style={{ fontSize: 12, fontWeight: 700, color: "#0A1628", lineHeight: 1.3, marginBottom: 6 }}>{item.name}</div>
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                        <div style={{ display: "flex", alignItems: "center" }}>
                          <button onClick={() => isBuyNow ? setBuyNowQty(q => Math.max(1, q - 1)) : updateQty(item.id, item.quantity - 1)} style={{ width: 22, height: 22, borderRadius: "5px 0 0 5px", border: "1.5px solid #E2E8F0", borderRight: "none", background: "#fff", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}><Minus size={8} color="#374151" /></button>
                          <div style={{ width: 28, height: 22, border: "1.5px solid #E2E8F0", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 700, color: "#0A1628", background: "#fff" }}>{item.quantity}</div>
                          <button onClick={() => isBuyNow ? setBuyNowQty(q => q + 1) : updateQty(item.id, item.quantity + 1)} style={{ width: 22, height: 22, borderRadius: "0 5px 5px 0", border: "1.5px solid #E2E8F0", borderLeft: "none", background: "#fff", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}><Plus size={8} color="#374151" /></button>
                        </div>
                        <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
                          <span style={{ fontSize: 13, fontWeight: 800, color: "#0A1628" }}>${(item.price * item.quantity).toLocaleString()}</span>
                          {!isBuyNow && (
                            <button onClick={() => removeItem(item.id)} style={{ background: "none", border: "none", cursor: "pointer", color: "#FDA4B4", display: "flex", alignItems: "center" }}
                              onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.color = "#F43F5E"; }}
                              onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.color = "#FDA4B4"; }}>
                              <Trash2 size={12} />
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Totals */}
              <div style={{ marginTop: 12, display: "flex", flexDirection: "column", gap: 7 }}>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span style={{ fontSize: 12, color: "#6B7280" }}>Subtotal</span>
                  <span style={{ fontSize: 12, fontWeight: 600, color: "#0A1628" }}>${(totalPrice + totalSavings).toLocaleString()}</span>
                </div>
                {totalSavings > 0 && (
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span style={{ fontSize: 12, color: "#16A34A", fontWeight: 600 }}>Savings</span>
                    <span style={{ fontSize: 12, color: "#16A34A", fontWeight: 700 }}>−${totalSavings.toLocaleString()}</span>
                  </div>
                )}
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span style={{ fontSize: 12, color: "#6B7280", display: "flex", alignItems: "center", gap: 5 }}><Truck size={12} color="#22C55E" /> Delivery</span>
                  <span style={{ fontSize: 12, color: "#16A34A", fontWeight: 700 }}>FREE</span>
                </div>
                <div style={{ borderTop: "2px solid #F1F5F9", paddingTop: 9, marginTop: 2, display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                  <span style={{ fontSize: 14, fontWeight: 900, color: "#0A1628" }}>Total</span>
                  <span style={{ fontSize: 21, fontWeight: 900, color: "#0A1628" }}>${totalPrice.toLocaleString()}</span>
                </div>
              </div>

              {/* Trust badges */}
              <div style={{ display: "flex", gap: 7, flexWrap: "wrap", marginTop: 13 }}>
                {["Free Delivery", "Warranty", "Easy Returns", "Secure Pay"].map((t) => (
                  <div key={t} style={{ background: "#F8FAFC", borderRadius: 7, padding: "4px 9px", fontSize: 10, fontWeight: 600, color: "#374151", border: "1px solid #E8F0FE", display: "flex", alignItems: "center", gap: 4 }}>
                    <Check size={9} color="#22C55E" /> {t}
                  </div>
                ))}
              </div>
            </div>

            {/* ── RIGHT: Shipping + Payment ── */}
            <div style={{ background: "#fff", borderRadius: 18, padding: "18px 16px", boxShadow: "0 4px 24px rgba(0,174,239,0.08),0 1px 4px rgba(0,0,0,0.04)", border: "1px solid rgba(0,174,239,0.1)", position: "sticky", top: 98 }}>

              {/* Shipping form */}
              <h2 style={{ fontSize: 12, fontWeight: 800, color: "#0A1628", marginBottom: 9, display: "flex", alignItems: "center", gap: 5 }}>
                <Truck size={13} color="#00AEEF" /> Delivery Details
              </h2>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 7, marginBottom: 7 }}>
                {/* Row 1: Name + Phone */}
                <input style={inp} placeholder="Full Name *" value={ship.name}
                  onChange={(e) => setShip({ ...ship, name: e.target.value })}
                  onFocus={(e) => { (e.target as HTMLInputElement).style.borderColor = "#00AEEF"; }}
                  onBlur={(e)  => { (e.target as HTMLInputElement).style.borderColor = "#E2E8F0"; }} />
                <input style={inp} placeholder="Phone Number *" type="tel" value={ship.phone}
                  onChange={(e) => setShip({ ...ship, phone: e.target.value })}
                  onFocus={(e) => { (e.target as HTMLInputElement).style.borderColor = "#00AEEF"; }}
                  onBlur={(e)  => { (e.target as HTMLInputElement).style.borderColor = "#E2E8F0"; }} />
                {/* Row 2: Email full width */}
                <input style={{ ...inp, gridColumn: "1 / -1" }} placeholder="Email Address *" type="email" value={ship.email}
                  onChange={(e) => setShip({ ...ship, email: e.target.value })}
                  onFocus={(e) => { (e.target as HTMLInputElement).style.borderColor = "#00AEEF"; }}
                  onBlur={(e)  => { (e.target as HTMLInputElement).style.borderColor = "#E2E8F0"; }} />
                {/* Row 3: Street address */}
                <input style={{ ...inp, gridColumn: "1 / -1" }} placeholder="Street Address *" value={ship.address}
                  onChange={(e) => setShip({ ...ship, address: e.target.value })}
                  onFocus={(e) => { (e.target as HTMLInputElement).style.borderColor = "#00AEEF"; }}
                  onBlur={(e)  => { (e.target as HTMLInputElement).style.borderColor = "#E2E8F0"; }} />
                {/* Row 4: ZIP + City / State (editable in both modes) */}
                <input style={inp} placeholder={ship.countryType === "us" ? "ZIP Code" : "ZIP / Postal Code"} value={ship.zip}
                  onChange={(e) => setShip({ ...ship, zip: e.target.value })}
                  onFocus={(e) => { (e.target as HTMLInputElement).style.borderColor = "#00AEEF"; }}
                  onBlur={(e)  => { (e.target as HTMLInputElement).style.borderColor = "#E2E8F0"; }} />
                {ship.countryType === "us"
                  ? <input style={inp} placeholder="City, State (e.g. Ruskin, FL)" value={ship.city}
                      onChange={(e) => setShip({ ...ship, city: e.target.value })}
                      onFocus={(e) => { (e.target as HTMLInputElement).style.borderColor = "#00AEEF"; }}
                      onBlur={(e)  => { (e.target as HTMLInputElement).style.borderColor = "#E2E8F0"; }} />
                  : <input style={inp} placeholder="City, State / Region" value={ship.otherCity}
                      onChange={(e) => setShip({ ...ship, otherCity: e.target.value })}
                      onFocus={(e) => { (e.target as HTMLInputElement).style.borderColor = "#00AEEF"; }}
                      onBlur={(e)  => { (e.target as HTMLInputElement).style.borderColor = "#E2E8F0"; }} />
                }
              </div>

              {/* Country selector */}
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: ship.countryType === "other" ? 7 : 14, padding: "8px 10px", background: "#F8FAFF", borderRadius: 9, border: "1px solid #E8F0FE" }}>
                <span style={{ fontSize: 10.5, fontWeight: 700, color: "#6B7280", flexShrink: 0 }}>Country:</span>
                {/* US radio */}
                <label style={{ display: "flex", alignItems: "center", gap: 5, cursor: "pointer", fontSize: 11, fontWeight: 600, color: ship.countryType === "us" ? "#00AEEF" : "#374151" }}>
                  <div onClick={() => setShip({ ...ship, countryType: "us", otherCountry: "" })} style={{ width: 14, height: 14, borderRadius: "50%", border: `2px solid ${ship.countryType === "us" ? "#00AEEF" : "#D1D5DB"}`, background: ship.countryType === "us" ? "#00AEEF" : "#fff", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, cursor: "pointer", transition: "all 0.15s" }}>
                    {ship.countryType === "us" && <div style={{ width: 5, height: 5, borderRadius: "50%", background: "#fff" }} />}
                  </div>
                  🇺🇸 United States
                </label>
                {/* Other radio */}
                <label style={{ display: "flex", alignItems: "center", gap: 5, cursor: "pointer", fontSize: 11, fontWeight: 600, color: ship.countryType === "other" ? "#00AEEF" : "#374151" }}>
                  <div onClick={() => setShip({ ...ship, countryType: "other" })} style={{ width: 14, height: 14, borderRadius: "50%", border: `2px solid ${ship.countryType === "other" ? "#00AEEF" : "#D1D5DB"}`, background: ship.countryType === "other" ? "#00AEEF" : "#fff", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, cursor: "pointer", transition: "all 0.15s" }}>
                    {ship.countryType === "other" && <div style={{ width: 5, height: 5, borderRadius: "50%", background: "#fff" }} />}
                  </div>
                  🌍 Other
                </label>
              </div>

              {/* Country dropdown — only when Other is selected */}
              {ship.countryType === "other" && (
                <select
                  value={ship.otherCountry}
                  onChange={(e) => setShip({ ...ship, otherCountry: e.target.value })}
                  style={{ ...inp, marginBottom: 14, color: ship.otherCountry ? "#0A1628" : "#9CA3AF", cursor: "pointer" }}
                >
                  <option value="" disabled>Select your country *</option>
                  {[
                    "Afghanistan","Albania","Algeria","Angola","Argentina","Armenia","Australia","Austria","Azerbaijan",
                    "Bahamas","Bahrain","Bangladesh","Barbados","Belarus","Belgium","Belize","Benin","Bolivia","Bosnia and Herzegovina",
                    "Botswana","Brazil","Brunei","Bulgaria","Burkina Faso","Burundi","Cambodia","Cameroon","Canada","Cape Verde",
                    "Central African Republic","Chad","Chile","China","Colombia","Comoros","Congo","Costa Rica","Croatia","Cuba",
                    "Cyprus","Czech Republic","Denmark","Djibouti","Dominican Republic","DR Congo","Ecuador","Egypt","El Salvador",
                    "Equatorial Guinea","Eritrea","Estonia","Eswatini","Ethiopia","Fiji","Finland","France","Gabon","Gambia",
                    "Georgia","Germany","Ghana","Greece","Guatemala","Guinea","Guinea-Bissau","Guyana","Haiti","Honduras",
                    "Hungary","Iceland","India","Indonesia","Iran","Iraq","Ireland","Israel","Italy","Ivory Coast",
                    "Jamaica","Japan","Jordan","Kazakhstan","Kenya","Kosovo","Kuwait","Kyrgyzstan","Laos","Latvia",
                    "Lebanon","Lesotho","Liberia","Libya","Liechtenstein","Lithuania","Luxembourg","Madagascar","Malawi","Malaysia",
                    "Maldives","Mali","Malta","Mauritania","Mauritius","Mexico","Moldova","Monaco","Mongolia","Montenegro",
                    "Morocco","Mozambique","Myanmar","Namibia","Nepal","Netherlands","New Zealand","Nicaragua","Niger","Nigeria",
                    "North Korea","North Macedonia","Norway","Oman","Pakistan","Panama","Papua New Guinea","Paraguay","Peru",
                    "Philippines","Poland","Portugal","Qatar","Romania","Russia","Rwanda","Saudi Arabia","Senegal","Serbia",
                    "Sierra Leone","Singapore","Slovakia","Slovenia","Somalia","South Africa","South Korea","South Sudan","Spain",
                    "Sri Lanka","Sudan","Suriname","Sweden","Switzerland","Syria","Taiwan","Tajikistan","Tanzania","Thailand",
                    "Timor-Leste","Togo","Trinidad and Tobago","Tunisia","Turkey","Turkmenistan","Uganda","Ukraine",
                    "United Arab Emirates","United Kingdom","Uruguay","Uzbekistan","Venezuela","Vietnam","Yemen","Zambia","Zimbabwe"
                  ].map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
              )}

              <div style={{ height: 1, background: "#F1F5F9", marginBottom: 13 }} />

              {/* Payment */}
              <h2 style={{ fontSize: 12, fontWeight: 800, color: "#0A1628", marginBottom: 9 }}>Payment Method</h2>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 7, marginBottom: 12 }}>
                {METHODS.map(({ id, label, sub, BrandIcon }) => (
                  <button key={id} onClick={() => setMethod(id)} style={{
                    padding: "9px 9px 7px", borderRadius: 10, textAlign: "left",
                    border: method === id ? "2px solid #00AEEF" : "1.5px solid #E2E8F0",
                    background: method === id ? "linear-gradient(135deg,#F0FAFF,#E8F7FF)" : "#FAFAFA",
                    cursor: "pointer", transition: "all 0.15s",
                    boxShadow: method === id ? "0 2px 10px rgba(0,174,239,0.14)" : "none",
                  }}>
                    <div style={{ height: 20, display: "flex", alignItems: "center", marginBottom: 4 }}><BrandIcon /></div>
                    <div style={{ fontSize: 10.5, fontWeight: 700, color: method === id ? "#00AEEF" : "#0A1628", marginBottom: 1 }}>{label}</div>
                    <div style={{ fontSize: 9, color: "#9CA3AF" }}>{sub}</div>
                  </button>
                ))}
              </div>

              {/* SSL */}
              <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 11, padding: "7px 11px", background: "#F0FDF4", borderRadius: 9, border: "1px solid #BBF7D0" }}>
                <ShieldCheck size={12} color="#22C55E" />
                <span style={{ fontSize: 10, color: "#16A34A", fontWeight: 600 }}>256-bit SSL encrypted · Your data is safe</span>
              </div>

              {/* Place Order */}
              <button onClick={handlePlaceOrder} disabled={loading} style={{
                width: "100%", padding: "13px",
                background: loading ? "rgba(0,174,239,0.5)" : "linear-gradient(135deg,#00AEEF,#0080CC)",
                color: "#fff", border: "none", borderRadius: 12,
                fontSize: 13, fontWeight: 900, cursor: loading ? "not-allowed" : "pointer",
                display: "flex", alignItems: "center", justifyContent: "center", gap: 7,
                boxShadow: loading ? "none" : "0 6px 22px rgba(0,174,239,0.42)",
                transition: "all 0.2s",
              }}
                onMouseEnter={(e) => { if (!loading) (e.currentTarget as HTMLButtonElement).style.transform = "translateY(-1px)"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.transform = "none"; }}
              >
                {loading ? "Processing…" : <><PackageCheck size={15} /> Place Order · ${totalPrice.toLocaleString()}</>}
              </button>

              <p style={{ fontSize: 9.5, color: "#9CA3AF", textAlign: "center", marginTop: 9, lineHeight: 1.5 }}>
                By ordering you agree to our terms. We'll confirm within 1 business day.
              </p>
            </div>
          </div>
        </div>
      </div>
      <Footer />

      <style>{`
        @media (max-width: 768px) {
          .checkout-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </>
  );
}
