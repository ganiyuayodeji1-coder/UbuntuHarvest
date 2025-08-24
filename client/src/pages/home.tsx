import Navigation from "@/components/navigation";
import HeroSection from "@/components/hero-section";
import UbuntuPhilosophy from "@/components/ubuntu-philosophy";
import FounderSection from "@/components/founder-section";
import FutureVision from "@/components/future-vision";
import TradeSection from "@/components/trade-section";
import CommunitySection from "@/components/community-section";
import SustainabilitySection from "@/components/sustainability-section";
import ContactSection from "@/components/contact-section";
import Footer from "@/components/footer";
import PriceInquiryModal from "@/components/price-inquiry-modal";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <main>
        <section id="home">
          <HeroSection />
          <UbuntuPhilosophy />
          <FounderSection />
          <FutureVision />
        </section>
        <section id="trade">
          <TradeSection />
        </section>
        <section id="community">
          <CommunitySection />
        </section>
        <section id="sustainability">
          <SustainabilitySection />
        </section>
        <section id="contact">
          <ContactSection />
        </section>
      </main>
      <Footer />
      <PriceInquiryModal />
    </div>
  );
}
