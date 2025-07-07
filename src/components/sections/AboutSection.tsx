"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Heart, 
  Users, 
  Globe, 
  Award
} from "lucide-react";

import Image from "next/image"

export default function AboutSection() {
  return (
    // About section with light background
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        {/* Two-column layout for content and CTA */}
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Column - About content and feature cards */}
          <div className="space-y-8">
            <div className="space-y-4">
              {/* Section identifier badge */}
              <Badge variant="secondary" className="w-fit">
                Our Story
              </Badge>
              
              {/* Section heading with brand name highlighted */}
              <h2 className="text-3xl md:text-4xl font-bold text-foreground">
                About <span className="text-primary">Gbewa</span>
              </h2>
              
              {/* Brand story - first paragraph explaining the name */}
              <p className="text-lg text-muted-foreground leading-relaxed">
                <strong className="text-primary">Gbewa</strong> means &quot;bring it here&quot; in Yoruba, 
                perfectly capturing our mission to bring delicious food from your favorite restaurants 
                directly to your doorstep. We believe that great food should be accessible to everyone, 
                anytime, anywhere.
              </p>
              
              {/* Brand story - second paragraph about the company */}
              <p className="text-lg text-muted-foreground leading-relaxed">
                Founded with the vision to revolutionize food delivery, we&apos;ve built a platform 
                that connects food lovers with the best restaurants in their city. Our commitment to 
                speed, quality, and customer satisfaction has made us the preferred choice for 
                thousands of satisfied customers.
              </p>
            </div>

            {/* 2x2 grid of feature cards */}
            <div className="grid grid-cols-2 gap-4">
              
              {/* Feature card 1 - Quality focus */}
              <Card className="border-primary/20">
                <CardContent className="p-6 text-center">
                  <Heart className="w-8 h-8 text-accent mx-auto mb-4" />
                  <h3 className="font-semibold text-foreground mb-2">Made with Love</h3>
                  <p className="text-sm text-muted-foreground">
                    Every order is prepared with care and delivered with love
                  </p>
                </CardContent>
              </Card>

              {/* Feature card 2 - Community focus */}
              <Card className="border-accent/20">
                <CardContent className="p-6 text-center">
                  <Users className="w-8 h-8 text-primary mx-auto mb-4" />
                  <h3 className="font-semibold text-foreground mb-2">Community First</h3>
                  <p className="text-sm text-muted-foreground">
                    Supporting local restaurants and building stronger communities
                  </p>
                </CardContent>
              </Card>

              {/* Feature card 3 - Expansion focus */}
              <Card className="border-accent/20">
                <CardContent className="p-6 text-center">
                  <Globe className="w-8 h-8 text-primary mx-auto mb-4" />
                  <h3 className="font-semibold text-foreground mb-2">Global Reach</h3>
                  <p className="text-sm text-muted-foreground">
                    Expanding to serve food lovers in cities worldwide
                  </p>
                </CardContent>
              </Card>

              {/* Feature card 4 - Recognition focus */}
              <Card className="border-primary/20">
                <CardContent className="p-6 text-center">
                  <Award className="w-8 h-8 text-accent mx-auto mb-4" />
                  <h3 className="font-semibold text-foreground mb-2">Award Winning</h3>
                  <p className="text-sm text-muted-foreground">
                    Recognized for excellence in food delivery service
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Right Column - Call to Action with app download */}
          <div className="space-y-8">
            {/* Main CTA card with gradient background */}
            <Card className="bg-gradient-to-br from-primary to-accent text-white border-0">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold mb-4">Ready to Experience Gbewa?</h3>
                <p className="text-white/90 mb-6 leading-relaxed">
                  Join thousands of satisfied customers who trust Gbewa for their food delivery needs. 
                  Download our app today and get your first order with free delivery!
                </p>
                
                {/* App store badges container */}
                <div className="align-middle flex gap-4 flex-col sm:flex-row justify-center">
                  {/* 
                    Replace these divs with official app store badges
                    Apple: https://developer.apple.com/app-store/marketing/guidelines/
                    Google: https://play.google.com/intl/en_us/badges/
                  */}
                  
                  {/* iOS App Store Badge Placeholder */}
                  <Image
                    src="/images/badges/Download_on_the_App_Store_Badge_US-UK_RGB_blk_092917.svg" // Replace with your badge image
                    alt="Download on the App Store"
                    width={160}
                    height={56}
                    className=" h-auto object-contain cursor-pointer hover:opacity-90 transition-opacity"
                    onClick={() => window.open('https://apps.apple.com/app/id1234567890', '_blank')}
                  />
                  
                  {/* Google Play Badge Placeholder */}
                  <Image
                    src="/images/badges/GetItOnGooglePlay_Badge_Web_color_English.png" // Replace with your badge image
                    alt="Get it on Google Play"
                    width={173}
                    height={56}
                    className="h-auto object-contain cursor-pointer hover:opacity-90 transition-opacity"
                    onClick={() => window.open('https://play.google.com/store/apps/details?id=com.example.gbewa', '_blank')}
                  />
                </div>

                {/* Special offer banner */}
                <div className="mt-6 pt-6 border-t border-white/20">
                  <p className="text-sm text-white/80 text-center">
                    🎉 <strong>Special Offer:</strong> Get 50% off your first order with code WELCOME50
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Cities availability section */}
            <div className="text-center space-y-4">
              <h4 className="font-semibold text-foreground">Available in 20+ Cities</h4>
              {/* List of cities - you can modify this array */}
              <div className="flex flex-wrap justify-center gap-2">
                {[
                  "Lagos", "Abuja", "Ibadan", "Kano", "Port Harcourt", 
                  "Benin", "Kaduna", "Ilorin", "Aba", "Enugu"
                ].map((city) => (
                  <Badge key={city} variant="outline" className="text-xs">
                    {city}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
