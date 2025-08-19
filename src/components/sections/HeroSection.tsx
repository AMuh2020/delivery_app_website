"use client";

import { Card } from "@/components/ui/card";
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
                onClick={() => window.open('https://apps.apple.com/app/id1234567890', '_blank')}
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

          {/* Right Column - Phone mockup showing app interface */}
          <div className="relative">
            {/* Phone container with gradient border */}
            <div className="relative mx-auto w-80 h-96 bg-gradient-to-br from-primary to-accent rounded-3xl p-1 shadow-2xl">
              {/* Phone screen content */}
              <div className="w-full h-full bg-white rounded-3xl overflow-hidden">
                <div className="p-6 space-y-4">
                  {/* App header */}
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold text-gray-800">Gbewa</h3>
                    {/* Live status indicator */}
                    <Badge className="bg-accent text-white">Live</Badge>
                  </div>
                  
                  {/* Sample order card 1 - Delivered order */}
                  <Card className="p-4 space-y-3">
                    <div className="flex items-center gap-3">
                      {/* Restaurant icon */}
                      <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                        <Smartphone className="w-6 h-6 text-primary" />
                      </div>
                      {/* Order details */}
                      <div>
                        <h4 className="font-semibold text-gray-800">Pizza Palace</h4>
                        <p className="text-sm text-gray-600">Margherita Pizza</p>
                      </div>
                    </div>
                    {/* Price and status */}
                    <div className="flex items-center justify-between">
                      <span className="text-lg font-bold text-primary">$12.99</span>
                      <Badge variant="secondary" className="bg-green-100 text-green-700">
                        Delivered
                      </Badge>
                    </div>
                  </Card>

                  {/* Sample order card 2 - In progress order */}
                  <Card className="p-4 space-y-3">
                    <div className="flex items-center gap-3">
                      {/* Restaurant icon with accent color */}
                      <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center">
                        <Smartphone className="w-6 h-6 text-accent" />
                      </div>
                      {/* Order details */}
                      <div>
                        <h4 className="font-semibold text-gray-800">Burger House</h4>
                        <p className="text-sm text-gray-600">Classic Burger</p>
                      </div>
                    </div>
                    {/* Price and status */}
                    <div className="flex items-center justify-between">
                      <span className="text-lg font-bold text-primary">$8.99</span>
                      <Badge className="bg-primary text-white">
                        En Route
                      </Badge>
                    </div>
                  </Card>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
