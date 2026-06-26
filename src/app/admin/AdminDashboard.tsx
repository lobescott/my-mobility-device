import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import {
  Plus, Trash2, LogOut, Package, Upload, X, CheckCircle,
  LayoutDashboard, ShoppingBag, Activity, Edit2, Eye,
  TrendingUp, DollarSign, Clock, ChevronDown, ChevronUp,
  Check, ArrowUpRight, Inbox, Users, MapPin, Phone, Mail,
  RefreshCw, AlertCircle,
} from "lucide-react";
import logoImg from "../../imports/Screenshot_2026-06-25_001635.png";
import { getActivities, clearActivities, type ActivityEvent } from "../utils/activity";

/* ─────────────────── Types ─────────────────── */
export interface AdminProduct {
  id: string;
  name: string;
  category: string;
  tab: string;
  price: number;
  originalPrice: number;
  badge: string;
  badgeColor: string;
  features: [string, string, string];
  img: string;
  rating: number;
  reviews: number;
}

interface OrderItem {
  id: string | number;
  name: string;
  price: number;
  originalPrice: number;
  quantity: number;
  img: string;
  category: string;
}

interface Order {
  id: string;
  ref: string;
  timestamp: number;
  customer: {
    name: string;
    email: string;
    phone: string;
    address: string;
    zip: string;
    city: string;
    country: string;
  };
  items: OrderItem[];
  total: number;
  paymentMethod: string;
  status: "pending" | "confirmed" | "delivered";
}

/* ─────────────────── Constants ─────────────────── */
const STORAGE_KEY  = "mmd_admin_products";
const ORDERS_KEY   = "mmd_orders";

const CATEGORY_OPTIONS = [
  { label: "Power Wheelchair",  tab: "wheelchairs"  },
  { label: "Manual Wheelchair", tab: "wheelchairs"  },
  { label: "Mobility Scooter",  tab: "scooters"     },
  { label: "Accessory",         tab: "accessories"  },
];

const BADGE_COLORS: Record<string, string> = {
  "Best Seller":  "#00AEEF",
  "Top Rated":    "#22C55E",
  "New Arrival":  "#8B5CF6",
  "Great Value":  "#F59E0B",
  "Popular":      "#FF6B8A",
  "Heavy Duty":   "#0A1628",
  "Featured":     "#06B6D4",
};

const STATUS_META: Record<string, { label: string; color: string; bg: string }> = {
  pending:   { label: "Pending",   color: "#D97706", bg: "#FEF3C7" },
  confirmed: { label: "Confirmed", color: "#0369A1", bg: "#E0F2FE" },
  delivered: { label: "Delivered", color: "#15803D", bg: "#DCFCE7" },
};

const EVENT_META: Record<string, { label: string; color: string }> = {
  page_view:        { label: "Page View",        color: "#00AEEF" },
  cart_add:         { label: "Cart Add",         color: "#22C55E" },
  order_placed:     { label: "Order Placed",     color: "#8B5CF6" },
  checkout_started: { label: "Checkout Started", color: "#F59E0B" },
};

/* ─────────────────── Helpers ─────────────────── */
function blankForm() {
  return { name: "", category: "Power Wheelchair", price: "", originalPrice: "", badge: "New Arrival", img: "", feature1: "", feature2: "", feature3: "" };
}

function timeAgo(ts: number) {
  const s = Math.floor((Date.now() - ts) / 1000);
  if (s < 60)   return `${s}s ago`;
  if (s < 3600)  return `${Math.floor(s / 60)}m ago`;
  if (s < 86400) return `${Math.floor(s / 3600)}h ago`;
  return new Date(ts).toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

function fmtDate(ts: number) {
  return new Date(ts).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", hour: "2-digit", minute: "2-digit" });
}

/* ─────────────────── Shared UI ─────────────────── */
const inp: React.CSSProperties = {
  width: "100%", padding: "10px 12px", border: "1.5px solid #E2E8F0",
  borderRadius: 8, fontSize: 13, color: "#0A1628", outline: "none",
  boxSizing: "border-box", fontFamily: "inherit", background: "#fff",
};

function Label({ children }: { children: React.ReactNode }) {
  return <label style={{ display: "block", fontSize: 11, fontWeight: 700, color: "#374151", marginBottom: 5, textTransform: "uppercase", letterSpacing: "0.05em" }}>{children}</label>;
}

function StatusChip({ status }: { status: string }) {
  const m = STATUS_META[status] ?? { label: status, color: "#6B7280", bg: "#F1F5F9" };
  return (
    <span style={{ background: m.bg, color: m.color, borderRadius: 100, padding: "3px 10px", fontSize: 11, fontWeight: 700, whiteSpace: "nowrap" }}>
      {m.label}
    </span>
  );
}

/* ─────────────────── Sidebar ─────────────────── */
const NAV = [
  { id: "overview",  label: "Overview",  Icon: LayoutDashboard },
  { id: "products",  label: "Products",  Icon: Package         },
  { id: "orders",    label: "Orders",    Icon: ShoppingBag     },
  { id: "activity",  label: "Activity",  Icon: Activity        },
];

function Sidebar({ active, onChange, pendingOrders, onLogout }: {
  active: string; onChange: (t: string) => void; pendingOrders: number; onLogout: () => void;
}) {
  return (
    <aside style={{
      width: 220, position: "fixed", top: 0, left: 0, bottom: 0,
      background: "linear-gradient(180deg, #071020 0%, #0A1628 100%)",
      display: "flex", flexDirection: "column",
      borderRight: "1px solid rgba(255,255,255,0.06)", zIndex: 100,
    }}>
      {/* Brand */}
      <div style={{ padding: "18px 16px 14px", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 38, height: 38, borderRadius: 10, overflow: "hidden", background: "#00AEEF", flexShrink: 0 }}>
            <img src={logoImg} alt="Logo" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          </div>
          <div>
            <div style={{ fontSize: 13, fontWeight: 800, color: "#fff" }}>MMD Admin</div>
            <div style={{ fontSize: 10, color: "#00AEEF", fontWeight: 600, letterSpacing: "0.06em" }}>CONTROL PANEL</div>
          </div>
        </div>
      </div>

      {/* Nav links */}
      <nav style={{ flex: 1, padding: "12px 10px", display: "flex", flexDirection: "column", gap: 3 }}>
        {NAV.map(({ id, label, Icon }) => {
          const isActive = active === id;
          return (
            <button key={id} onClick={() => onChange(id)} style={{
              display: "flex", alignItems: "center", gap: 10, width: "100%",
              padding: "10px 12px", borderRadius: 10, textAlign: "left", cursor: "pointer",
              background: isActive ? "rgba(0,174,239,0.16)" : "transparent",
              border: isActive ? "1px solid rgba(0,174,239,0.28)" : "1px solid transparent",
              color: isActive ? "#7DD3F5" : "rgba(255,255,255,0.52)",
              fontSize: 13, fontWeight: isActive ? 700 : 500,
              transition: "all 0.15s",
            }}
              onMouseEnter={(e) => { if (!isActive) (e.currentTarget as HTMLButtonElement).style.background = "rgba(255,255,255,0.05)"; }}
              onMouseLeave={(e) => { if (!isActive) (e.currentTarget as HTMLButtonElement).style.background = "transparent"; }}
            >
              <Icon size={16} />
              <span style={{ flex: 1 }}>{label}</span>
              {id === "orders" && pendingOrders > 0 && (
                <span style={{ background: "#EF4444", color: "#fff", borderRadius: 100, padding: "1px 7px", fontSize: 10, fontWeight: 800 }}>
                  {pendingOrders}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Footer links */}
      <div style={{ padding: "10px 10px 20px", borderTop: "1px solid rgba(255,255,255,0.06)", display: "flex", flexDirection: "column", gap: 2 }}>
        <a href="/" target="_blank" rel="noreferrer" style={{ display: "flex", alignItems: "center", gap: 8, padding: "9px 12px", color: "rgba(255,255,255,0.38)", textDecoration: "none", fontSize: 12, borderRadius: 8, transition: "color 0.15s" }}
          onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = "#7DD3F5"; }}
          onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = "rgba(255,255,255,0.38)"; }}>
          <Eye size={13} /> View Live Site
        </a>
        <button onClick={onLogout} style={{ display: "flex", alignItems: "center", gap: 8, width: "100%", padding: "9px 12px", color: "rgba(255,255,255,0.38)", background: "none", border: "none", cursor: "pointer", fontSize: 12, borderRadius: 8, textAlign: "left", transition: "color 0.15s" }}
          onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.color = "#FCA5A5"; }}
          onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.color = "rgba(255,255,255,0.38)"; }}>
          <LogOut size={13} /> Sign Out
        </button>
      </div>
    </aside>
  );
}

/* ─────────────────── Overview Tab ─────────────────── */
function OverviewTab({ products, orders, activities }: { products: AdminProduct[]; orders: Order[]; activities: ActivityEvent[] }) {
  const totalRevenue  = orders.reduce((s, o) => s + o.total, 0);
  const pendingCount  = orders.filter((o) => o.status === "pending").length;
  const pageViews     = activities.filter((a) => a.event === "page_view").length;

  const stats = [
    { label: "Products",     value: products.length,              Icon: Package,     color: "#00AEEF", sub: "Live on site"          },
    { label: "Total Orders", value: orders.length,                Icon: ShoppingBag, color: "#8B5CF6", sub: `${pendingCount} pending` },
    { label: "Revenue",      value: `$${totalRevenue.toLocaleString()}`, Icon: DollarSign, color: "#22C55E", sub: "All time"            },
    { label: "Page Views",   value: pageViews,                    Icon: TrendingUp,  color: "#F59E0B", sub: "Tracked sessions"       },
  ];

  return (
    <div>
      {/* Stat cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginBottom: 24 }}>
        {stats.map(({ label, value, Icon, color, sub }) => (
          <div key={label} style={{ background: "#fff", borderRadius: 16, padding: "20px 22px", border: "1px solid #F1F5F9", boxShadow: "0 1px 6px rgba(0,0,0,0.04)" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
              <span style={{ fontSize: 11, fontWeight: 700, color: "#9CA3AF", textTransform: "uppercase", letterSpacing: "0.07em" }}>{label}</span>
              <div style={{ width: 36, height: 36, borderRadius: 10, background: `${color}18`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Icon size={17} color={color} />
              </div>
            </div>
            <div style={{ fontSize: 30, fontWeight: 900, color: "#0A1628", lineHeight: 1, marginBottom: 5 }}>{value}</div>
            <div style={{ fontSize: 11, color: "#9CA3AF" }}>{sub}</div>
          </div>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1.5fr 1fr", gap: 16 }}>
        {/* Recent orders */}
        <div style={{ background: "#fff", borderRadius: 16, padding: "20px 22px", border: "1px solid #F1F5F9", boxShadow: "0 1px 6px rgba(0,0,0,0.04)" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
            <h3 style={{ fontSize: 14, fontWeight: 800, color: "#0A1628" }}>Recent Orders</h3>
            <span style={{ fontSize: 11, color: "#9CA3AF" }}>{orders.length} total</span>
          </div>
          {orders.length === 0 ? (
            <div style={{ textAlign: "center", padding: "28px 0", color: "#CBD5E1" }}>
              <Inbox size={32} style={{ marginBottom: 8 }} />
              <p style={{ fontSize: 13, margin: 0 }}>No orders yet</p>
            </div>
          ) : orders.slice(0, 6).map((o) => (
            <div key={o.id} style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 0", borderBottom: "1px solid #F8FAFC" }}>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 13, fontWeight: 700, color: "#0A1628", marginBottom: 2 }}>{o.customer.name || "Guest"}</div>
                <div style={{ fontSize: 11, color: "#9CA3AF" }}>{o.ref} · {timeAgo(o.timestamp)}</div>
              </div>
              <div style={{ fontSize: 13, fontWeight: 800, color: "#0A1628", marginRight: 10 }}>${o.total.toLocaleString()}</div>
              <StatusChip status={o.status} />
            </div>
          ))}
        </div>

        {/* Activity feed */}
        <div style={{ background: "#fff", borderRadius: 16, padding: "20px 22px", border: "1px solid #F1F5F9", boxShadow: "0 1px 6px rgba(0,0,0,0.04)" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
            <h3 style={{ fontSize: 14, fontWeight: 800, color: "#0A1628" }}>Activity Feed</h3>
            <span style={{ fontSize: 11, color: "#9CA3AF" }}>{activities.length} events</span>
          </div>
          {activities.length === 0 ? (
            <div style={{ textAlign: "center", padding: "28px 0", color: "#CBD5E1" }}>
              <Activity size={28} style={{ marginBottom: 8 }} />
              <p style={{ fontSize: 13, margin: 0 }}>No activity yet</p>
            </div>
          ) : activities.slice(0, 10).map((a) => {
            const m = EVENT_META[a.event] ?? { label: a.event, color: "#6B7280" };
            return (
              <div key={a.id} style={{ display: "flex", gap: 10, padding: "7px 0", borderBottom: "1px solid #F8FAFC", alignItems: "flex-start" }}>
                <div style={{ width: 8, height: 8, borderRadius: "50%", background: m.color, marginTop: 5, flexShrink: 0 }} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 11, fontWeight: 600, color: "#374151", marginBottom: 1 }}>{a.detail}</div>
                  <div style={{ fontSize: 10, color: "#9CA3AF" }}>{m.label} · {timeAgo(a.timestamp)}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* ─────────────────── Products Tab ─────────────────── */
function ProductsTab({ products, saveProducts }: { products: AdminProduct[]; saveProducts: (p: AdminProduct[]) => void }) {
  const [showForm, setShowForm]   = useState(false);
  const [editId,   setEditId]     = useState<string | null>(null);
  const [form,     setForm]       = useState(blankForm());
  const [saved,    setSaved]      = useState(false);
  const [deleteId, setDeleteId]   = useState<string | null>(null);

  const openAdd = () => { setForm(blankForm()); setEditId(null); setShowForm(true); setSaved(false); };

  const openEdit = (p: AdminProduct) => {
    setForm({
      name: p.name, category: p.category,
      price: String(p.price), originalPrice: String(p.originalPrice),
      badge: p.badge, img: p.img,
      feature1: p.features[0], feature2: p.features[1], feature3: p.features[2],
    });
    setEditId(p.id);
    setShowForm(true);
    setSaved(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cat = CATEGORY_OPTIONS.find((c) => c.label === form.category) ?? CATEGORY_OPTIONS[0];
    const base = {
      name: form.name.trim(), category: cat.label, tab: cat.tab,
      price: Number(form.price),
      originalPrice: Number(form.originalPrice) || Number(form.price),
      badge: form.badge, badgeColor: BADGE_COLORS[form.badge] ?? "#00AEEF",
      features: [
        form.feature1.trim() || "Quality product",
        form.feature2.trim() || "Professional grade",
        form.feature3.trim() || "Satisfaction guaranteed",
      ] as [string, string, string],
      img: form.img.trim(), rating: 5.0, reviews: 0,
    };

    if (editId) {
      saveProducts(products.map((p) => p.id === editId ? { ...p, ...base } : p));
    } else {
      saveProducts([...products, { id: `admin_${Date.now()}`, ...base }]);
    }
    setForm(blankForm()); setShowForm(false); setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const handleDelete = (id: string) => {
    saveProducts(products.filter((p) => p.id !== id));
    setDeleteId(null);
  };

  return (
    <div>
      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
        <div>
          <h2 style={{ fontSize: 18, fontWeight: 900, color: "#0A1628", marginBottom: 3 }}>Products</h2>
          <p style={{ fontSize: 13, color: "#6B7280" }}>{products.length} product{products.length !== 1 ? "s" : ""} live on the website</p>
        </div>
        <button onClick={openAdd} style={{ display: "flex", alignItems: "center", gap: 7, background: "linear-gradient(135deg,#00AEEF,#0080CC)", color: "#fff", border: "none", borderRadius: 11, padding: "11px 20px", fontSize: 13, fontWeight: 700, cursor: "pointer", boxShadow: "0 4px 14px rgba(0,174,239,0.4)" }}>
          <Plus size={16} /> Add Product
        </button>
      </div>

      {/* Toast */}
      {saved && (
        <div style={{ display: "flex", alignItems: "center", gap: 10, background: "#F0FDF4", border: "1px solid #86EFAC", borderRadius: 10, padding: "11px 16px", marginBottom: 18 }}>
          <CheckCircle size={17} color="#22C55E" />
          <span style={{ fontSize: 13, color: "#166534", fontWeight: 600 }}>
            Product {editId ? "updated" : "added"} — live on the website!
          </span>
        </div>
      )}

      {/* Form */}
      {showForm && (
        <div style={{ background: "#fff", borderRadius: 18, border: "1px solid #E2E8F0", boxShadow: "0 4px 24px rgba(0,0,0,0.08)", padding: "28px 24px", marginBottom: 24 }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
              {editId ? <Edit2 size={17} color="#00AEEF" /> : <Upload size={17} color="#00AEEF" />}
              <h3 style={{ fontSize: 16, fontWeight: 800, color: "#0A1628" }}>{editId ? "Edit Product" : "New Product"}</h3>
            </div>
            <button onClick={() => setShowForm(false)} style={{ background: "none", border: "none", cursor: "pointer", color: "#9CA3AF" }}><X size={19} /></button>
          </div>

          <form onSubmit={handleSubmit}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 14 }}>
              <div style={{ gridColumn: "1 / -1" }}>
                <Label>Product Name *</Label>
                <input required style={inp} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="e.g. ProMobile X500 Power Chair"
                  onFocus={(e) => { e.target.style.borderColor = "#00AEEF"; }} onBlur={(e) => { e.target.style.borderColor = "#E2E8F0"; }} />
              </div>
              <div>
                <Label>Category *</Label>
                <select required style={{ ...inp, background: "#fff", cursor: "pointer" }} value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}
                  onFocus={(e) => { e.target.style.borderColor = "#00AEEF"; }} onBlur={(e) => { e.target.style.borderColor = "#E2E8F0"; }}>
                  {CATEGORY_OPTIONS.map((c) => <option key={c.label} value={c.label}>{c.label}</option>)}
                </select>
              </div>
              <div>
                <Label>Badge</Label>
                <select style={{ ...inp, background: "#fff", cursor: "pointer" }} value={form.badge} onChange={(e) => setForm({ ...form, badge: e.target.value })}
                  onFocus={(e) => { e.target.style.borderColor = "#00AEEF"; }} onBlur={(e) => { e.target.style.borderColor = "#E2E8F0"; }}>
                  {Object.keys(BADGE_COLORS).map((b) => <option key={b} value={b}>{b}</option>)}
                </select>
              </div>
              <div>
                <Label>Sale Price ($) *</Label>
                <input required type="number" min="0" style={inp} value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} placeholder="999"
                  onFocus={(e) => { e.target.style.borderColor = "#00AEEF"; }} onBlur={(e) => { e.target.style.borderColor = "#E2E8F0"; }} />
              </div>
              <div>
                <Label>Original Price ($)</Label>
                <input type="number" min="0" style={inp} value={form.originalPrice} onChange={(e) => setForm({ ...form, originalPrice: e.target.value })} placeholder="1299"
                  onFocus={(e) => { e.target.style.borderColor = "#00AEEF"; }} onBlur={(e) => { e.target.style.borderColor = "#E2E8F0"; }} />
              </div>
              <div style={{ gridColumn: "1 / -1" }}>
                <Label>Product Image URL</Label>
                <input type="url" style={inp} value={form.img} onChange={(e) => setForm({ ...form, img: e.target.value })} placeholder="https://..."
                  onFocus={(e) => { e.target.style.borderColor = "#00AEEF"; }} onBlur={(e) => { e.target.style.borderColor = "#E2E8F0"; }} />
              </div>
              <div style={{ gridColumn: "1 / -1" }}>
                <Label>Key Features (up to 3)</Label>
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  {(["feature1", "feature2", "feature3"] as const).map((k, i) => (
                    <input key={k} style={inp} value={form[k]} onChange={(e) => setForm({ ...form, [k]: e.target.value })} placeholder={`Feature ${i + 1}`}
                      onFocus={(e) => { e.target.style.borderColor = "#00AEEF"; }} onBlur={(e) => { e.target.style.borderColor = "#E2E8F0"; }} />
                  ))}
                </div>
              </div>
            </div>
            <div style={{ display: "flex", gap: 10, justifyContent: "flex-end" }}>
              <button type="button" onClick={() => setShowForm(false)} style={{ background: "#F8FAFC", border: "1.5px solid #E2E8F0", color: "#374151", borderRadius: 10, padding: "10px 20px", fontSize: 13, fontWeight: 600, cursor: "pointer" }}>
                Cancel
              </button>
              <button type="submit" style={{ display: "flex", alignItems: "center", gap: 7, background: "linear-gradient(135deg,#00AEEF,#0080CC)", color: "#fff", border: "none", borderRadius: 10, padding: "10px 22px", fontSize: 13, fontWeight: 700, cursor: "pointer", boxShadow: "0 4px 14px rgba(0,174,239,0.35)" }}>
                {editId ? <><Check size={15} /> Save Changes</> : <><Upload size={15} /> Publish Product</>}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Product list */}
      {products.length === 0 ? (
        <div style={{ background: "#fff", borderRadius: 18, border: "2px dashed #E2E8F0", padding: "56px 24px", textAlign: "center" }}>
          <Package size={44} color="#CBD5E1" style={{ marginBottom: 14 }} />
          <p style={{ fontSize: 17, fontWeight: 700, color: "#94A3B8", marginBottom: 6 }}>No products yet</p>
          <p style={{ fontSize: 13, color: "#CBD5E1" }}>Click "Add Product" to publish your first product.</p>
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {products.map((p) => (
            <div key={p.id} style={{ background: "#fff", borderRadius: 14, border: "1px solid #F1F5F9", boxShadow: "0 1px 4px rgba(0,0,0,0.04)", padding: "16px 20px", display: "flex", alignItems: "center", gap: 16 }}>
              <div style={{ width: 68, height: 52, borderRadius: 10, overflow: "hidden", background: "#F1F5F9", flexShrink: 0 }}>
                {p.img ? <img src={p.img} alt={p.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                  : <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}><Package size={20} color="#CBD5E1" /></div>}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 3, flexWrap: "wrap" }}>
                  <span style={{ fontSize: 14, fontWeight: 800, color: "#0A1628" }}>{p.name}</span>
                  <span style={{ background: p.badgeColor, color: "#fff", borderRadius: 100, padding: "2px 9px", fontSize: 10, fontWeight: 700 }}>{p.badge}</span>
                </div>
                <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
                  <span style={{ fontSize: 12, color: "#6B7280" }}>{p.category}</span>
                  <span style={{ fontSize: 12, color: "#00AEEF", fontWeight: 700 }}>
                    ${p.price.toLocaleString()}
                    {p.originalPrice > p.price && <span style={{ color: "#9CA3AF", fontWeight: 400, textDecoration: "line-through", marginLeft: 6 }}>${p.originalPrice.toLocaleString()}</span>}
                  </span>
                </div>
              </div>
              {/* Edit / Delete */}
              <div style={{ display: "flex", gap: 8, flexShrink: 0 }}>
                <button onClick={() => openEdit(p)} style={{ display: "flex", alignItems: "center", gap: 5, background: "#E8F7FF", border: "1px solid #BAE6FD", color: "#0369A1", borderRadius: 8, padding: "7px 12px", fontSize: 12, fontWeight: 700, cursor: "pointer" }}>
                  <Edit2 size={13} /> Edit
                </button>
                {deleteId === p.id ? (
                  <div style={{ display: "flex", gap: 6 }}>
                    <button onClick={() => handleDelete(p.id)} style={{ background: "#FEF2F2", border: "1px solid #FECACA", color: "#DC2626", borderRadius: 8, padding: "7px 12px", fontSize: 12, fontWeight: 700, cursor: "pointer" }}>Confirm</button>
                    <button onClick={() => setDeleteId(null)} style={{ background: "#F8FAFC", border: "1px solid #E2E8F0", color: "#6B7280", borderRadius: 8, padding: "7px 10px", fontSize: 12, cursor: "pointer" }}>Cancel</button>
                  </div>
                ) : (
                  <button onClick={() => setDeleteId(p.id)} style={{ background: "none", border: "1px solid #F1F5F9", color: "#9CA3AF", borderRadius: 8, padding: "7px 10px", cursor: "pointer", display: "flex", alignItems: "center", transition: "all 0.15s" }}
                    onMouseEnter={(e) => { const b = e.currentTarget as HTMLButtonElement; b.style.background = "#FEF2F2"; b.style.color = "#DC2626"; b.style.borderColor = "#FECACA"; }}
                    onMouseLeave={(e) => { const b = e.currentTarget as HTMLButtonElement; b.style.background = "none"; b.style.color = "#9CA3AF"; b.style.borderColor = "#F1F5F9"; }}>
                    <Trash2 size={15} />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* ─────────────────── Orders Tab ─────────────────── */
function OrdersTab({ orders, saveOrders }: { orders: Order[]; saveOrders: (o: Order[]) => void }) {
  const [filter,   setFilter]   = useState<"all" | "pending" | "confirmed" | "delivered">("all");
  const [expanded, setExpanded] = useState<string | null>(null);

  const filtered = filter === "all" ? orders : orders.filter((o) => o.status === filter);

  const updateStatus = (id: string, status: Order["status"]) => {
    saveOrders(orders.map((o) => o.id === id ? { ...o, status } : o));
  };

  const counts = {
    all: orders.length,
    pending:   orders.filter((o) => o.status === "pending").length,
    confirmed: orders.filter((o) => o.status === "confirmed").length,
    delivered: orders.filter((o) => o.status === "delivered").length,
  };

  return (
    <div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
        <div>
          <h2 style={{ fontSize: 18, fontWeight: 900, color: "#0A1628", marginBottom: 3 }}>Orders</h2>
          <p style={{ fontSize: 13, color: "#6B7280" }}>{orders.length} total order{orders.length !== 1 ? "s" : ""}</p>
        </div>
        {/* Filter pills */}
        <div style={{ display: "flex", gap: 6 }}>
          {(["all", "pending", "confirmed", "delivered"] as const).map((f) => (
            <button key={f} onClick={() => setFilter(f)} style={{
              padding: "7px 14px", borderRadius: 100, fontSize: 12, fontWeight: 700, cursor: "pointer",
              background: filter === f ? "#0A1628" : "#fff",
              color: filter === f ? "#fff" : "#6B7280",
              border: filter === f ? "1px solid #0A1628" : "1px solid #E2E8F0",
              transition: "all 0.15s",
            }}>
              {f.charAt(0).toUpperCase() + f.slice(1)} {counts[f] > 0 && <span style={{ opacity: 0.7 }}>({counts[f]})</span>}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div style={{ background: "#fff", borderRadius: 18, border: "2px dashed #E2E8F0", padding: "56px 24px", textAlign: "center" }}>
          <Inbox size={44} color="#CBD5E1" style={{ marginBottom: 14 }} />
          <p style={{ fontSize: 17, fontWeight: 700, color: "#94A3B8", marginBottom: 6 }}>No {filter === "all" ? "" : filter} orders</p>
          <p style={{ fontSize: 13, color: "#CBD5E1" }}>{filter === "all" ? "Orders will appear here when customers check out." : `No orders with "${filter}" status.`}</p>
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {filtered.map((o) => (
            <div key={o.id} style={{ background: "#fff", borderRadius: 14, border: "1px solid #F1F5F9", boxShadow: "0 1px 4px rgba(0,0,0,0.04)", overflow: "hidden" }}>
              {/* Order header row */}
              <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "16px 20px", cursor: "pointer" }} onClick={() => setExpanded(expanded === o.id ? null : o.id)}>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 4 }}>
                    <span style={{ fontSize: 14, fontWeight: 800, color: "#0A1628" }}>{o.customer.name || "Guest"}</span>
                    <span style={{ fontSize: 11, color: "#9CA3AF", background: "#F8FAFC", padding: "2px 8px", borderRadius: 6, border: "1px solid #E2E8F0" }}>{o.ref}</span>
                    <StatusChip status={o.status} />
                  </div>
                  <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
                    <span style={{ fontSize: 12, color: "#6B7280", display: "flex", alignItems: "center", gap: 4 }}><Clock size={11} /> {fmtDate(o.timestamp)}</span>
                    <span style={{ fontSize: 12, color: "#6B7280" }}>{o.items.reduce((s, i) => s + i.quantity, 0)} item{o.items.reduce((s, i) => s + i.quantity, 0) !== 1 ? "s" : ""}</span>
                    <span style={{ fontSize: 12, color: "#6B7280" }}>{o.paymentMethod}</span>
                  </div>
                </div>
                <div style={{ fontSize: 18, fontWeight: 900, color: "#0A1628", marginRight: 8 }}>${o.total.toLocaleString()}</div>
                {expanded === o.id ? <ChevronUp size={18} color="#9CA3AF" /> : <ChevronDown size={18} color="#9CA3AF" />}
              </div>

              {/* Expanded detail */}
              {expanded === o.id && (
                <div style={{ borderTop: "1px solid #F1F5F9", padding: "16px 20px", background: "#FAFCFF" }}>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
                    {/* Customer info */}
                    <div style={{ background: "#fff", borderRadius: 12, padding: "14px 16px", border: "1px solid #E8F0FE" }}>
                      <div style={{ fontSize: 11, fontWeight: 800, color: "#6B7280", textTransform: "uppercase", letterSpacing: "0.07em", marginBottom: 10 }}>Customer Details</div>
                      <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                        <div style={{ display: "flex", gap: 8, fontSize: 12, color: "#374151" }}><Users size={13} color="#00AEEF" style={{ flexShrink: 0, marginTop: 1 }} />{o.customer.name || "—"}</div>
                        <div style={{ display: "flex", gap: 8, fontSize: 12, color: "#374151" }}><Mail size={13} color="#00AEEF" style={{ flexShrink: 0, marginTop: 1 }} />{o.customer.email || "—"}</div>
                        <div style={{ display: "flex", gap: 8, fontSize: 12, color: "#374151" }}><Phone size={13} color="#00AEEF" style={{ flexShrink: 0, marginTop: 1 }} />{o.customer.phone || "—"}</div>
                        <div style={{ display: "flex", gap: 8, fontSize: 12, color: "#374151" }}><MapPin size={13} color="#00AEEF" style={{ flexShrink: 0, marginTop: 1 }} />{[o.customer.address, o.customer.city, o.customer.zip, o.customer.country].filter(Boolean).join(", ") || "—"}</div>
                      </div>
                    </div>
                    {/* Items */}
                    <div style={{ background: "#fff", borderRadius: 12, padding: "14px 16px", border: "1px solid #E8F0FE" }}>
                      <div style={{ fontSize: 11, fontWeight: 800, color: "#6B7280", textTransform: "uppercase", letterSpacing: "0.07em", marginBottom: 10 }}>Items Ordered</div>
                      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                        {o.items.map((item) => (
                          <div key={String(item.id)} style={{ display: "flex", gap: 10, alignItems: "center" }}>
                            <div style={{ width: 36, height: 36, borderRadius: 8, overflow: "hidden", background: "#F1F5F9", flexShrink: 0 }}>
                              {item.img ? <img src={item.img} alt={item.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} /> : <Package size={14} color="#CBD5E1" />}
                            </div>
                            <div style={{ flex: 1, minWidth: 0 }}>
                              <div style={{ fontSize: 12, fontWeight: 700, color: "#0A1628", marginBottom: 1 }}>{item.name}</div>
                              <div style={{ fontSize: 11, color: "#9CA3AF" }}>x{item.quantity} · ${(item.price * item.quantity).toLocaleString()}</div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                  {/* Status update */}
                  <div style={{ display: "flex", alignItems: "center", gap: 10, justifyContent: "flex-end" }}>
                    <span style={{ fontSize: 12, color: "#6B7280", fontWeight: 600 }}>Update Status:</span>
                    {(["pending", "confirmed", "delivered"] as const).filter((s) => s !== o.status).map((s) => {
                      const m = STATUS_META[s];
                      return (
                        <button key={s} onClick={() => updateStatus(o.id, s)} style={{ background: m.bg, color: m.color, border: `1px solid ${m.color}44`, borderRadius: 8, padding: "7px 14px", fontSize: 12, fontWeight: 700, cursor: "pointer" }}>
                          Mark {m.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* ─────────────────── Activity Tab ─────────────────── */
function ActivityTab({ activities, onClear }: { activities: ActivityEvent[]; onClear: () => void }) {
  const [filter, setFilter] = useState("all");
  const [confirm, setConfirm] = useState(false);

  const types = ["all", "page_view", "order_placed", "cart_add", "checkout_started"];
  const filtered = filter === "all" ? activities : activities.filter((a) => a.event === filter);

  return (
    <div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
        <div>
          <h2 style={{ fontSize: 18, fontWeight: 900, color: "#0A1628", marginBottom: 3 }}>Activity Log</h2>
          <p style={{ fontSize: 13, color: "#6B7280" }}>{activities.length} tracked event{activities.length !== 1 ? "s" : ""}</p>
        </div>
        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          {confirm ? (
            <>
              <span style={{ fontSize: 12, color: "#6B7280" }}>Clear all activity?</span>
              <button onClick={() => { onClear(); setConfirm(false); }} style={{ background: "#FEF2F2", border: "1px solid #FECACA", color: "#DC2626", borderRadius: 8, padding: "7px 14px", fontSize: 12, fontWeight: 700, cursor: "pointer" }}>Yes, Clear</button>
              <button onClick={() => setConfirm(false)} style={{ background: "#F8FAFC", border: "1px solid #E2E8F0", color: "#6B7280", borderRadius: 8, padding: "7px 12px", fontSize: 12, cursor: "pointer" }}>Cancel</button>
            </>
          ) : (
            <button onClick={() => setConfirm(true)} style={{ display: "flex", alignItems: "center", gap: 6, background: "#fff", border: "1.5px solid #E2E8F0", color: "#6B7280", borderRadius: 9, padding: "8px 14px", fontSize: 12, fontWeight: 600, cursor: "pointer" }}>
              <RefreshCw size={13} /> Clear Log
            </button>
          )}
        </div>
      </div>

      {/* Filter pills */}
      <div style={{ display: "flex", gap: 6, marginBottom: 16, flexWrap: "wrap" }}>
        {types.map((t) => {
          const m = EVENT_META[t];
          return (
            <button key={t} onClick={() => setFilter(t)} style={{
              padding: "6px 13px", borderRadius: 100, fontSize: 11, fontWeight: 700, cursor: "pointer",
              background: filter === t ? "#0A1628" : "#fff",
              color: filter === t ? "#fff" : (m?.color ?? "#6B7280"),
              border: `1px solid ${filter === t ? "#0A1628" : "#E2E8F0"}`,
              transition: "all 0.15s",
            }}>
              {t === "all" ? "All Events" : (m?.label ?? t)}
            </button>
          );
        })}
      </div>

      {filtered.length === 0 ? (
        <div style={{ background: "#fff", borderRadius: 18, border: "2px dashed #E2E8F0", padding: "56px 24px", textAlign: "center" }}>
          <AlertCircle size={44} color="#CBD5E1" style={{ marginBottom: 14 }} />
          <p style={{ fontSize: 17, fontWeight: 700, color: "#94A3B8", marginBottom: 6 }}>No activity recorded</p>
          <p style={{ fontSize: 13, color: "#CBD5E1" }}>Activity will appear as visitors browse the website.</p>
        </div>
      ) : (
        <div style={{ background: "#fff", borderRadius: 16, border: "1px solid #F1F5F9", overflow: "hidden" }}>
          {filtered.map((a, i) => {
            const m = EVENT_META[a.event] ?? { label: a.event, color: "#6B7280" };
            return (
              <div key={a.id} style={{ display: "flex", gap: 14, padding: "12px 20px", borderBottom: i < filtered.length - 1 ? "1px solid #F8FAFC" : "none", alignItems: "center" }}>
                <div style={{ width: 34, height: 34, borderRadius: 9, background: `${m.color}14`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <div style={{ width: 8, height: 8, borderRadius: "50%", background: m.color }} />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 13, fontWeight: 600, color: "#0A1628", marginBottom: 2 }}>{a.detail}</div>
                  {a.meta && <div style={{ fontSize: 11, color: "#9CA3AF" }}>{a.meta}</div>}
                </div>
                <div style={{ textAlign: "right", flexShrink: 0 }}>
                  <div style={{ fontSize: 11, fontWeight: 700, color: m.color, marginBottom: 2 }}>{m.label}</div>
                  <div style={{ fontSize: 10, color: "#9CA3AF" }}>{timeAgo(a.timestamp)}</div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

/* ─────────────────── Main Dashboard ─────────────────── */
export function AdminDashboard() {
  const navigate = useNavigate();

  const [activeTab,  setActiveTab]  = useState("overview");
  const [products,   setProducts]   = useState<AdminProduct[]>([]);
  const [orders,     setOrders]     = useState<Order[]>([]);
  const [activities, setActivities] = useState<ActivityEvent[]>([]);

  useEffect(() => {
    if (!sessionStorage.getItem("mmd_admin_auth")) { navigate("/admin"); return; }
    try { const s = localStorage.getItem(STORAGE_KEY); if (s) setProducts(JSON.parse(s)); } catch {}
    try { const s = localStorage.getItem(ORDERS_KEY);  if (s) setOrders(JSON.parse(s));   } catch {}
    setActivities(getActivities());
  }, [navigate]);

  const saveProducts = (updated: AdminProduct[]) => {
    setProducts(updated);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  };

  const saveOrders = (updated: Order[]) => {
    setOrders(updated);
    localStorage.setItem(ORDERS_KEY, JSON.stringify(updated));
  };

  const handleClearActivity = () => {
    clearActivities();
    setActivities([]);
  };

  const handleLogout = () => {
    sessionStorage.removeItem("mmd_admin_auth");
    navigate("/admin");
  };

  const pendingOrders = orders.filter((o) => o.status === "pending").length;

  const TAB_TITLES: Record<string, string> = {
    overview: "Overview", products: "Products", orders: "Orders", activity: "Activity Log",
  };

  return (
    <div style={{ minHeight: "100vh", background: "#F1F5F9", fontFamily: "'Inter', sans-serif", display: "flex" }}>
      <Sidebar active={activeTab} onChange={setActiveTab} pendingOrders={pendingOrders} onLogout={handleLogout} />

      {/* Main area */}
      <div style={{ marginLeft: 220, flex: 1, display: "flex", flexDirection: "column", minHeight: "100vh" }}>
        {/* Top bar */}
        <div style={{ background: "#fff", borderBottom: "1px solid #F1F5F9", padding: "0 28px", height: 58, display: "flex", alignItems: "center", justifyContent: "space-between", position: "sticky", top: 0, zIndex: 40 }}>
          <div>
            <span style={{ fontSize: 11, color: "#9CA3AF", fontWeight: 600 }}>My Mobility Device™ · </span>
            <span style={{ fontSize: 13, fontWeight: 800, color: "#0A1628" }}>{TAB_TITLES[activeTab]}</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            {pendingOrders > 0 && (
              <div style={{ display: "flex", alignItems: "center", gap: 6, background: "#FEF3C7", border: "1px solid #FDE68A", borderRadius: 8, padding: "5px 12px", cursor: "pointer" }} onClick={() => setActiveTab("orders")}>
                <AlertCircle size={13} color="#D97706" />
                <span style={{ fontSize: 12, fontWeight: 700, color: "#D97706" }}>{pendingOrders} pending order{pendingOrders !== 1 ? "s" : ""}</span>
              </div>
            )}
            <div style={{ width: 34, height: 34, borderRadius: "50%", background: "linear-gradient(135deg,#00AEEF,#0080CC)", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 13, fontWeight: 800 }}>
              A
            </div>
          </div>
        </div>

        {/* Tab content */}
        <div style={{ flex: 1, padding: "28px 28px 48px" }}>
          {activeTab === "overview" && <OverviewTab products={products} orders={orders} activities={activities} />}
          {activeTab === "products" && <ProductsTab products={products} saveProducts={saveProducts} />}
          {activeTab === "orders"   && <OrdersTab   orders={orders}     saveOrders={saveOrders}     />}
          {activeTab === "activity" && <ActivityTab activities={activities} onClear={handleClearActivity} />}
        </div>
      </div>
    </div>
  );
}
