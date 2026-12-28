import { Collections } from "@/components/Collections";
import { FabricSection } from "@/components/FabricSection";
import { FinalCTA } from "@/components/FinalCTA";
import { Footer } from "@/components/Footer";
import { Gallery } from "@/components/Gallery";
import { Hero } from "@/components/Hero";
import { resolveProductImages } from "@/lib/productImages";
import { Nav } from "@/components/Nav";
import { Shop } from "@/components/Shop";
import { Story } from "@/components/Story";
import { FloatingChat } from "@/components/FloatingChat";
import { WhatsAppSprite } from "@/components/WhatsApp";
import { Why } from "@/components/Why";

export default function Home() {
  return (
    <>
      <a href="#shop" className="skip">Skip to products</a>
      <Nav />
      <main>
        <Hero />
        <Collections />
        <FabricSection />
        <Shop images={resolveProductImages()} />
        <Story />
        <Why />
        <Gallery />
        <FinalCTA />
      </main>
      <Footer />
      <FloatingChat />
      <WhatsAppSprite />
    </>
  );
}
