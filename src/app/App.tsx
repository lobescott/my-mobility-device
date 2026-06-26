import { Routes, Route } from "react-router";
import { CartProvider } from "./context/CartContext";
import { CartDrawer } from "./components/CartDrawer";
import Home from "./Home";
import AboutPage from "./AboutPage";
import ContactPage from "./ContactPage";
import ProductsPage from "./ProductsPage";
import FeaturesPage from "./FeaturesPage";
import TestimonialsPage from "./TestimonialsPage";
import { AdminLogin } from "./admin/AdminLogin";
import { AdminDashboard } from "./admin/AdminDashboard";
import CheckoutPage from "./CheckoutPage";

export default function App() {
  return (
    <CartProvider>
      <div style={{ fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif", margin: 0, padding: 0 }}>
        <CartDrawer />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/why-choose-us" element={<FeaturesPage />} />
          <Route path="/customer-stories" element={<TestimonialsPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/admin" element={<AdminLogin />} />
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
        </Routes>
      </div>
    </CartProvider>
  );
}
