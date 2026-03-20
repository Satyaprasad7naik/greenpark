import Contact from "@/components/sections/Contact";
import Footer from "@/components/layout/Footer";
import Navigation from "@/components/layout/Navigation";
import Hero from "@/components/sections/Hero";
import Metrics from "@/components/sections/Metrics";
import Offerings from "@/components/sections/Offerings";
import Philosophy from "@/components/sections/Philosophy";
import Showcase from "@/components/sections/Showcase";
import Story from "@/components/sections/Story";
import Testimonials from "@/components/sections/Testimonials";

export default function Home() {
  return (
    <>
      <Navigation />
      <main>
        <Hero />
        <Story />
        <Philosophy />
        <Offerings />
        <Showcase />
        <Metrics />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
