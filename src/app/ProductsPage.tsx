import { Navbar } from "./components/Navbar";
import { Products } from "./components/Products";
import { Footer } from "./components/Footer";

export default function ProductsPage() {
  return (
    <>
      <Navbar />
      <div style={{ paddingTop: 96, background: "#F8FAFC", minHeight: "100vh" }}>
        <Products />
      </div>
      <Footer />
    </>
  );
}
