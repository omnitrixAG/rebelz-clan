import Header from "./components/Header";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import ProductGrid from "./components/ProductGrid";
import Lookbook from "./components/Lookbook";
import Waitlist from "./components/Waitlist";
import Footer from "./components/Footer";
import useMotion from "./useMotion";

export default function App() {
  useMotion();
  return (
    <>
      <Header />
      <Hero />
      <Marquee />
      <ProductGrid />
      <Lookbook />
      <Waitlist />
      <Footer />
    </>
  );
}
