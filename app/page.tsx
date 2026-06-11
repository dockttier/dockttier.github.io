import { GlobalBackground } from "@/components/background/GlobalBackground";
import { Navbar } from "@/components/sections/Navbar";
import { Hero } from "@/components/sections/Hero";
import { Developer } from "@/components/sections/Developer";
import { Demo } from "@/components/sections/Demo";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    <>
      <GlobalBackground />
      <Navbar />
      <main className="relative">
        <Hero />
        <Developer />
        <Demo />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
