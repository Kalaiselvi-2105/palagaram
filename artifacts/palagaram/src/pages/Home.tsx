import { Navbar } from "@/components/sections/Navbar";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { MenuShowcase } from "@/components/sections/MenuShowcase";
import { Specials } from "@/components/sections/Specials";
import { LiveKitchen } from "@/components/sections/LiveKitchen";
import { WhyPalagaram } from "@/components/sections/WhyPalagaram";
import { Testimonials } from "@/components/sections/Testimonials";
import { Reservation } from "@/components/sections/Reservation";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <About />
        <MenuShowcase />
        <Specials />
        <LiveKitchen />
        <WhyPalagaram />
        <Testimonials />
        <Reservation />
      </main>
      <Footer />
    </div>
  );
}
