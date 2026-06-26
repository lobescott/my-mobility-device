import { Navbar } from "./components/Navbar";
import { Features } from "./components/Features";
import { Footer } from "./components/Footer";

export default function FeaturesPage() {
  return (
    <>
      <Navbar />
      <div style={{ paddingTop: 96, background: "#F8FAFC", minHeight: "100vh" }}>
        <Features />
      </div>
      <Footer />
    </>
  );
}
