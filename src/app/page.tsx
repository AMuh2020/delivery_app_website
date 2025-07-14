import Navbar from "@/components/sections/Navbar";
import BetaBanner from "@/components/sections/BetaBanner";
import HeroSection from "@/components/sections/HeroSection";
import FeaturesSection from "@/components/sections/FeaturesSection";
import RestaurantLogos from "@/components/sections/RestaurantLogos";
import BetaTestingSection from "@/components/sections/BetaTestingSection";
import AboutSection from "@/components/sections/AboutSection";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <div className="fixed top-0 left-0 right-0 z-50">
        {/* Beta warning banner at the very top */}
        <BetaBanner />
        
        {/* Navigation header - fixed at top */}
        <Navbar />
      </div>
      
      
      {/* Main content sections with IDs for navigation */}
      <section id="home">
        <HeroSection />
      </section>
      
      <section id="features">
        <FeaturesSection />
      </section>
      
      <section id="restaurants">
        <RestaurantLogos />
      </section>
      
      <section id="beta">
        <BetaTestingSection />
      </section>
      
      <section id="about">
        <AboutSection />
      </section>
      
      <section id="contact">
        <Footer />
      </section>
    </div>
  );
}