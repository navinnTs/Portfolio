import Image from "next/image";
import Navbar from "@/app/components/Navbar"
import HeroSection from "./components/HeroSection";
import About from "./components/About";
import Services from "./components/Services";
import Portfolio from "./components/Portfolio";
import Testimonial from "./components/Testimonials";
import Contact from "./components/Contact";

export default function Home() {
  return (
    <main className="overflow-x-clip bg-[#FEFEFE] flex flex-col  gap-10">
      <Navbar />
      <HeroSection />
      <About />
      <Services />
      <Portfolio />
      <Testimonial />
      <Contact />
    </main>
  );
}
