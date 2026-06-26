import { X, Minus, Plus, ShoppingCart, Trash2, ArrowRight, PackageCheck } from "lucide-react";
import { useNavigate } from "react-router";
import { useCart } from "../context/CartContext";

export function CartDrawer() {
  const { items, removeItem, updateQty, totalItems, totalPrice, drawerOpen, closeDrawer } = useCart();
  const navigate = useNavigate();

  if (!drawerOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        onClick={closeDrawer}
        style={{
          position: "fixed", inset: 0, zIndex: 900,
          background: "rgba(10,22,40,0.5)",
          backdropFilter: "blur(3px)",
          animation: "cdFadeIn 0.2s ease",
        }}
      />

      {/* Drawer panel */}
      <div style={{
        position: "fixed", top: 0, right: 0, bottom: 0,
        width: "min(420px, 100vw)", zIndex: 901,
        background: "#fff",
        boxShadow: "-10px 0 50px rgba(0,0,0,0.18)",
        display: "flex", flexDirection: "column",
        animation: "cdSlideIn 0.28s cubic-bezier(0.16,1,0.3,1)",
      }}>

        {/* Header */}
        <div style={{
          display: "flex", alignItems: "center", justifyContent: "space-between",
          padding: "18px 22px",
          borderBottom: "1px solid #F1F5F9",
          background: "#fff",
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <ShoppingCart size={19} color="#00AEEF" />
            <span style={{ fontSize: 16, fontWeight: 800, color: "#0A1628" }}>My Cart</span>
            {totalItems > 0 && (
              <span style={{
                background: "#00AEEF", color: "#fff",
                borderRadius: 100, padding: "2px 9px",
                fontSize: 11, fontWeight: 800, lineHeight: 1.6,
              }}>
                {totalItems} {totalItems === 1 ? "item" : "items"}
              </span>
            )}
          </div>
          <button
            onClick={closeDrawer}
            style={{
              width: 32, height: 32, borderRadius: "50%",
              background: "#F8FAFC", border: "none", cursor: "pointer",
              display: "flex", alignItems: "center", justifyContent: "center",
              transition: "background 0.15s",
            }}
            onMouseEnter={(e) => { (e.currentTarget).style.background = "#E2E8F0"; }}
            onMouseLeave={(e) => { (e.currentTarget).style.background = "#F8FAFC"; }}
          >
            <X size={16} color="#0A1628" />
          </button>
        </div>

        {/* Items list */}
        <div style={{ flex: 1, overflowY: "auto", padding: "14px 18px", display: "flex", flexDirection: "column", gap: 12 }}>
          {items.length === 0 ? (
            <div style={{
              display: "flex", flexDirection: "column", alignItems: "center",
              justifyContent: "center", flex: 1, gap: 14, padding: "60px 20px",
              textAlign: "center",
            }}>
              <div style={{
                width: 72, height: 72, borderRadius: "50%",
                background: "#F1F5F9",
                display: "flex", alignItems: "center", justifyContent: "center",
              }}>
                <ShoppingCart size={30} color="#CBD5E1" />
              </div>
              <div>
                <div style={{ fontSize: 16, fontWeight: 700, color: "#0A1628", marginBottom: 6 }}>Cart is empty</div>
                <div style={{ fontSize: 13, color: "#9CA3AF" }}>Add a product to get started</div>
              </div>
              <button
                onClick={() => { closeDrawer(); navigate("/products"); }}
                style={{
                  background: "linear-gradient(135deg, #00AEEF, #0080CC)",
                  color: "#fff", border: "none", borderRadius: 12,
                  padding: "12px 24px", fontSize: 14, fontWeight: 700, cursor: "pointer",
                  boxShadow: "0 4px 14px rgba(0,174,239,0.35)",
                }}
              >
                Browse Products
              </button>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item.id}
                style={{
                  display: "flex", gap: 12,
                  background: "#F8FAFC", borderRadius: 14, padding: 12,
                  border: "1px solid #F1F5F9",
                }}
              >
                <img
                  src={item.img} alt={item.name}
                  style={{ width: 68, height: 68, objectFit: "cover", borderRadius: 10, flexShrink: 0 }}
                />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 10, color: "#00AEEF", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 2 }}>
                    {item.category}
                  </div>
                  <div style={{ fontSize: 13, fontWeight: 700, color: "#0A1628", lineHeight: 1.3, marginBottom: 8 }}>
                    {item.name}
                  </div>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    {/* Qty controls */}
                    <div style={{ display: "flex", alignItems: "center" }}>
                      <button
                        onClick={() => updateQty(item.id, item.quantity - 1)}
                        style={{
                          width: 26, height: 26, borderRadius: "7px 0 0 7px",
                          border: "1.5px solid #E2E8F0", borderRight: "none",
                          background: "#fff", cursor: "pointer",
                          display: "flex", alignItems: "center", justifyContent: "center",
                        }}
                      >
                        <Minus size={10} color="#374151" />
                      </button>
                      <div style={{
                        width: 34, height: 26, border: "1.5px solid #E2E8F0",
                        display: "flex", alignItems: "center", justifyContent: "center",
                        fontSize: 12, fontWeight: 700, color: "#0A1628", background: "#fff",
                      }}>
                        {item.quantity}
                      </div>
                      <button
                        onClick={() => updateQty(item.id, item.quantity + 1)}
                        style={{
                          width: 26, height: 26, borderRadius: "0 7px 7px 0",
                          border: "1.5px solid #E2E8F0", borderLeft: "none",
                          background: "#fff", cursor: "pointer",
                          display: "flex", alignItems: "center", justifyContent: "center",
                        }}
                      >
                        <Plus size={10} color="#374151" />
                      </button>
                    </div>

                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <span style={{ fontSize: 14, fontWeight: 800, color: "#0A1628" }}>
                        ${(item.price * item.quantity).toLocaleString()}
                      </span>
                      <button
                        onClick={() => removeItem(item.id)}
                        style={{
                          background: "none", border: "none", cursor: "pointer",
                          color: "#FDA4B4", padding: 3, display: "flex", alignItems: "center",
                          transition: "color 0.15s",
                        }}
                        onMouseEnter={(e) => { (e.currentTarget).style.color = "#F43F5E"; }}
                        onMouseLeave={(e) => { (e.currentTarget).style.color = "#FDA4B4"; }}
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer summary */}
        {items.length > 0 && (
          <div style={{
            padding: "18px 22px 22px",
            borderTop: "1px solid #F1F5F9",
            background: "#fff",
          }}>
            {/* Savings row */}
            {items.some((i) => i.originalPrice > i.price) && (
              <div style={{
                background: "#F0FDF4", borderRadius: 10, padding: "8px 14px",
                display: "flex", justifyContent: "space-between",
                marginBottom: 14,
              }}>
                <span style={{ fontSize: 12, color: "#16A34A", fontWeight: 600 }}>Total savings</span>
                <span style={{ fontSize: 12, color: "#16A34A", fontWeight: 700 }}>
                  −${items.reduce((s, i) => s + (i.originalPrice - i.price) * i.quantity, 0).toLocaleString()}
                </span>
              </div>
            )}

            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 16 }}>
              <span style={{ fontSize: 14, color: "#6B7280", fontWeight: 600 }}>Subtotal</span>
              <span style={{ fontSize: 22, fontWeight: 900, color: "#0A1628" }}>
                ${totalPrice.toLocaleString()}
              </span>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <button
                onClick={() => { closeDrawer(); navigate("/checkout"); }}
                style={{
                  width: "100%", padding: "15px",
                  background: "linear-gradient(135deg, #00AEEF, #0080CC)",
                  color: "#fff", border: "none", borderRadius: 13,
                  fontSize: 15, fontWeight: 800, cursor: "pointer",
                  display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
                  boxShadow: "0 6px 20px rgba(0,174,239,0.4)",
                  transition: "transform 0.15s",
                }}
                onMouseEnter={(e) => { (e.currentTarget).style.transform = "translateY(-1px)"; }}
                onMouseLeave={(e) => { (e.currentTarget).style.transform = "none"; }}
              >
                <PackageCheck size={17} /> Proceed to Checkout
              </button>
              <button
                onClick={() => { closeDrawer(); navigate("/products"); }}
                style={{
                  width: "100%", padding: "12px",
                  background: "none", border: "1.5px solid #E2E8F0",
                  color: "#6B7280", borderRadius: 13,
                  fontSize: 13, fontWeight: 600, cursor: "pointer",
                  display: "flex", alignItems: "center", justifyContent: "center", gap: 6,
                  transition: "border-color 0.15s",
                }}
                onMouseEnter={(e) => { (e.currentTarget).style.borderColor = "#00AEEF"; (e.currentTarget).style.color = "#00AEEF"; }}
                onMouseLeave={(e) => { (e.currentTarget).style.borderColor = "#E2E8F0"; (e.currentTarget).style.color = "#6B7280"; }}
              >
                Continue Shopping <ArrowRight size={13} />
              </button>
            </div>

            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 6, marginTop: 14 }}>
              <span style={{ fontSize: 11, color: "#CBD5E1" }}>🔒</span>
              <span style={{ fontSize: 11, color: "#CBD5E1" }}>Secure checkout · Free local delivery · Easy returns</span>
            </div>
          </div>
        )}
      </div>

      <style>{`
        @keyframes cdFadeIn  { from { opacity: 0 } to { opacity: 1 } }
        @keyframes cdSlideIn { from { transform: translateX(100%) } to { transform: translateX(0) } }
      `}</style>
    </>
  );
}
