"use client";

import { Badge } from "@/components/ui/badge";
import { Smartphone, Star, Clock, MapPin } from "lucide-react";
import Image from "next/image";

export default function HeroSection() {
  return (
    // Main hero section with gradient background and padding for fixed navbar and beta banner
    <section className="relative bg-gradient-to-b from-primary/10 via-background to-background min-h-screen flex items-center pt-28">
      <div className="container mx-auto px-4 py-16">
        {/* Two-column layout: text content on left, phone mockup on right */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Column - Main text content and CTAs */}
          <div className="space-y-8">
            <div className="space-y-4">
              {/* Top badge with star rating - you can modify the text */}
              <Badge variant="secondary" className="w-fit">
                <Star className="w-4 h-4 mr-2 fill-yellow-400 text-yellow-400" />
                #1 Food Delivery App
              </Badge>
              
              {/* 
                OPTION 1: Large logo for hero section (uncomment if you want to use)
                Place your logo file in: public/images/logo-hero.png
                Recommended size: 300x100px for hero
              */}
              {/*
              <div className="mb-4">
                <Image 
                  src="/images/logo-hero.png" 
                  alt="Gbewa Logo" 
                  width={300}
                  height={100}
                  className="h-20 w-auto"
                  priority
                />
              </div>
              */}
              
              {/* Main headline - uses brand colors defined in globals.css */}
              <h1 className="text-4xl md:text-6xl font-bold text-foreground leading-tight">
                {/* Brand name in primary color (#1565c0) */}
                <span className="text-primary">Gbewa</span>{" "}
                {/* Tagline in accent color (#de3802) */}
                <span className="text-accent">Bring It Here</span>
              </h1>
              
              {/* Subheading text - you can modify this description */}
              <p className="text-xl text-muted-foreground max-w-lg">
                Experience the fastest food delivery in your city. Fresh meals from your favorite restaurants delivered to your doorstep in minutes.
              </p>
            </div>

            {/* App Store Download Badges - Replace these divs with official badges */}
            <div className="flex flex-col sm:flex-row gap-4 align-middle">
              {/* 
                Replace this div with official Apple App Store badge
                Download from: https://developer.apple.com/app-store/marketing/guidelines/
                Use the "Download on the App Store" badge
              */}
              <Image
                src="/images/badges/Download_on_the_App_Store_Badge_US-UK_RGB_blk_092917.svg" // Replace with your badge image
                alt="Download on the App Store"
                width={160}
                height={56}
                className=" h-auto object-contain cursor-pointer hover:opacity-90 transition-opacity"
                onClick={() => window.open('/coming-soon', '_blank')}
              />
              
              {/* 
                Replace this div with official Google Play badge
                Download from: https://play.google.com/intl/en_us/badges/
                Use the "Get it on Google Play" badge
              */}
              <Image
                src="/images/badges/GetItOnGooglePlay_Badge_Web_color_English.png" // Replace with your badge image
                alt="Get it on Google Play"
                width={173}
                height={56}
                className=" object-contain cursor-pointer hover:opacity-90 transition-opacity"
                onClick={() => window.open('https://docs.google.com/forms/d/e/1FAIpQLSfoh7G7OA39q0XCjQhR-U85aT5N_ilINIXZwXW0g-soPOiyHw/viewform', '_blank')}
              />
            </div>

            {/* Feature highlights - small icons with text */}
            <div className="flex items-center gap-8 text-sm text-muted-foreground">
              {/* Delivery time feature */}
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                <span>30 min delivery</span>
              </div>
              {/* Order tracking feature */}
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                <span>Track your order</span>
              </div>
            </div>
          </div>

          {/* Right Column - Phone mockup showing app screenshots */}
          <div className="relative">
            {/* Phone container with gradient border */}
            <div className="relative mx-auto w-80 h-[600px] bg-gradient-to-br from-primary to-accent rounded-3xl p-1 shadow-2xl">
              {/* Phone screen content */}
              <div className="w-full h-full bg-black rounded-3xl overflow-hidden relative">
                {/* 
                  App Screenshot Container
                  Place your app screenshots in: public/images/screenshots/
                  Recommended: Use iPhone mockup screenshots (1170x2532px or similar aspect ratio)
                  Multiple screenshots will cycle through automatically
                */}
                <div className="w-full h-full relative">
                  {/* Screenshot 1 - Replace with your actual app screenshot */}
                  <Image
                    src="/images/screenshots/app-home-screen.png" // Replace with your home screen screenshot
                    alt="Gbewa App Home Screen"
                    fill
                    className="object-cover object-center rounded-3xl"
                    style={{ objectPosition: 'center top' }}
                    priority
                  />
                  
                  {/* Optional: Overlay with app branding (remove if not needed) */}
                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10">
                    <div className="bg-white/90 backdrop-blur-sm rounded-full px-3 py-1">
                      <span className="text-sm font-semibold text-gray-800">Gbewa</span>
                    </div>
                    <Badge className="bg-accent text-white shadow-lg">Live</Badge>
                  </div>
                </div>

                {/* 
                  Alternative: Multiple screenshots carousel (uncomment to use)
                  This creates a sliding effect between multiple screenshots
                */}
                {/*
                <div className="w-full h-full relative overflow-hidden">
                  <div className="flex transition-transform duration-3000 ease-in-out animate-slide">
                    <div className="w-full h-full flex-shrink-0 relative">
                      <Image
                        src="/images/screenshots/app-home-screen.png"
                        alt="Home Screen"
                        fill
                        className="object-cover object-center"
                      />
                    </div>
                    <div className="w-full h-full flex-shrink-0 relative">
                      <Image
                        src="/images/screenshots/app-menu-screen.png"
                        alt="Menu Screen"
                        fill
                        className="object-cover object-center"
                      />
                    </div>
                    <div className="w-full h-full flex-shrink-0 relative">
                      <Image
                        src="/images/screenshots/app-order-screen.png"
                        alt="Order Screen"
                        fill
                        className="object-cover object-center"
                      />
                    </div>
                  </div>
                </div>
                */}

                {/* 
                  Fallback: If no screenshots available, show placeholder
                  Remove this section once you add your screenshots
                */}
                {/* <div className="absolute inset-0 bg-gradient-to-b from-primary/20 to-accent/20 flex items-center justify-center">
                  <div className="text-center text-white p-6">
                    <Smartphone className="w-16 h-16 mx-auto mb-4 opacity-50" />
                    <p className="text-sm opacity-75">
                      Add your app screenshots to<br />
                      <code className="text-xs">/public/images/screenshots/</code>
                    </p>
                  </div>
                </div> */}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
