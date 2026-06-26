import { Navbar } from "./components/Navbar";
import { Testimonials } from "./components/Testimonials";
import { Footer } from "./components/Footer";

export default function TestimonialsPage() {
  return (
    <>
      <Navbar />
      <div style={{ paddingTop: 96, background: "#0A1628", minHeight: "100vh" }}>
        <Testimonials />
      </div>
      <Footer />
    </>
  );
}
