import Navbar from "@/components/sections/Navbar";
import HeroSection from "@/components/sections/HeroSection";
import FeaturesSection from "@/components/sections/FeaturesSection";
import RestaurantLogos from "@/components/sections/RestaurantLogos";
import AboutSection from "@/components/sections/AboutSection";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation header - fixed at top */}
      <Navbar />
      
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
      
      <section id="about">
        <AboutSection />
      </section>
      
      <section id="contact">
        <Footer />
      </section>
    </div>
  );
}