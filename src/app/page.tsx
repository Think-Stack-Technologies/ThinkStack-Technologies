import { Navbar } from "@/components/Navbar";
import { Hero } from "@/sections/Hero";
import { FeaturedProjects } from "@/sections/FeaturedProjects";
import { ClientLogos } from "@/sections/ClientLogos";
import { Process } from "@/sections/Process";
import { Pricing } from "@/sections/Pricing";
import { Reviews } from "@/sections/Reviews";
import { Services } from "@/sections/Services";
import { Technologies } from "@/sections/Technologies";
import { About } from "@/sections/About";
import { Team } from "@/sections/Team";
import { FAQ } from "@/sections/FAQ";
import { Contact } from "@/sections/Contact";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <ClientLogos />
      <FeaturedProjects />
      <Pricing />
      <Process />
      <Reviews />
      <Services />
      <Technologies />
      <About />
      <Team />
      <FAQ />
      <Contact />
      <Footer />
    </main>
  );
}
