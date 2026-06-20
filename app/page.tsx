import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ClientLogos from "./components/ClientLogos";
import About from "./components/About";
import Services from "./components/Services";
import Portfolio from "./components/Portfolio";
import CTABanner from "./components/CTABanner";
import StatsTestimonials from "./components/StatsTestimonials";
import Blog from "./components/Blog";
import CTABanner2 from "./components/CTABanner2";
import FAQ from "./components/FAQ";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <ClientLogos />
      <About />
      <Services />
      <Portfolio />
      <CTABanner />
      <StatsTestimonials />
      <Blog />
      <CTABanner2 />
      <FAQ />
      <Contact />
      <Footer />
    </main>
  );
}
