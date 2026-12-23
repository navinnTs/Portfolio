import Image from "next/image";
import Navbar from "@/app/components/Navbar"
import HeroSection from "./components/HeroSection";
import About from "./components/About";
import Services from "./components/Services";
import Portfolio from "./components/Portfolio";

export default function Home() {
  return (
    <main className="bg-[#FEFEFE]">
     <Navbar/>
     <HeroSection/>
     <About/>
     <Services/>
     <Portfolio/>
    </main>
  );
}
