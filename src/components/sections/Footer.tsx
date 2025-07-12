"use client";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Image from "next/image";
import Link from "next/link";
import { 
  MapPin, 
  Phone, 
  Mail, 
  Facebook, 
  Twitter, 
  Instagram, 
  Heart
} from "lucide-react";

export default function Footer() {
  return (
    // Footer with dark background
    <footer className="bg-foreground text-background">
      <div className="container mx-auto px-4 py-16">
        {/* Main footer content - 4 column grid on large screens */}
        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-8">
          
          {/* Column 1 - Company information and social links */}
          <div className="space-y-4">
            {/* Company logo - you can replace with official logo */}
            <div className="flex items-center space-x-2">
              {/* 
                OPTION 1: Use your official logo image
                Place your logo file in: public/images/logo-white.png
                Recommended size: 150x50px for footer
              */}
              <Image 
                src="/images/GbeWa.png"
                alt="Gbewa Logo"
                width={150}
                height={50}
                className="h-10 w-auto"
                // You can uncomment this if you want to show text fallback
                // onError={() => setShowTextLogo(true)}
              />
              
              {/* 
                OPTION 2: Keep text logo (comment out Image above if using this)
                <h3 className="text-2xl font-bold text-white">
                  <span className="text-primary">Gbewa</span>
                </h3>
              */}
            </div>
            
            {/* Company description */}
            <p className="text-gray-300 leading-relaxed">
              Bringing delicious food from your favorite restaurants directly to your doorstep. 
              Fast, reliable, and always fresh.
            </p>
            
            {/* Social media links - you can replace with actual links */}
            <div className="flex space-x-4">
              <Button size="sm" variant="outline" className="border-gray-600 text-gray-300 hover:bg-gray-700"
              onClick={() => window.open('https://www.facebook.com/profile.php?id=61577225527938', '_blank')}
              >
                <Facebook className="w-4 h-4" />
              </Button>
              {/* <Button size="sm" variant="outline" className="border-gray-600 text-gray-300 hover:bg-gray-700">
                <Twitter className="w-4 h-4" />
              </Button> */}
              <Button size="sm" variant="outline" className="border-gray-600 text-gray-300 hover:bg-gray-700"
              onClick={() => window.open('https://www.instagram.com/gbewa_/', '_blank')}
              >
                <Instagram className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Column 2 - Quick navigation links */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-white">Quick Links</h4>
            {/* Navigation links - you can modify these URLs */}
            <ul className="space-y-2 text-gray-300">
              <li><a href="#about" className="hover:text-primary transition-colors">About Us</a></li>
              <li><a href="#features" className="hover:text-primary transition-colors">How It Works</a></li>
              <li><a href="#restaurants" className="hover:text-primary transition-colors">Partner Restaurants</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Become a Driver</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Careers</a></li>
            </ul>
          </div>

          {/* Column 3 - Support and legal links */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-white">Support</h4>
            {/* Support links - you can modify these URLs */}
            <ul className="space-y-2 text-gray-300">
              <li><a href="#" className="hover:text-primary transition-colors">Help Center</a></li>
              <li><a href="#contact" className="hover:text-primary transition-colors">Contact Us</a></li>
              <li><Link href="/privacy-policy" className="hover:text-primary transition-colors">Privacy Policy</Link></li>
              <li><a href="#" className="hover:text-primary transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Refund Policy</a></li>
            </ul>
          </div>

          {/* Column 4 - Contact information */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-white">Contact Info</h4>
            {/* Contact details - you can modify these */}
            <div className="space-y-3 text-gray-300">
              {/* Physical address */}
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 mt-0.5 text-primary" />
                <div>
                  <p>123 Food Street</p>
                  <p>Ilorin, Nigeria</p>
                </div>
              </div>
              
              {/* Phone number */}
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-primary" />
                <p>+234 123 456 7890</p>
              </div>
              
              {/* Email address */}
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-primary" />
                <p>hello@gbewa.com</p>
              </div>
            </div>
          </div>
        </div>

        {/* Download section with app store badges */}
        <div className="mt-12 pt-8 border-t border-gray-700">
          <div className="text-center space-y-6">
            <div className="space-y-2">
              <h4 className="text-xl font-semibold text-white">Download Gbewa Today</h4>
              <p className="text-gray-300">Available on iOS and Android</p>
            </div>
            
            {/* App store badges - replace with official badges */}
            <div className="flex justify-center gap-4">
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

            {/* App statistics badges */}
            <div className="flex justify-center gap-4 flex-wrap">
              <Badge variant="outline" className="border-gray-600 text-gray-300">
                ⭐ 4.8 Rating
              </Badge>
              <Badge variant="outline" className="border-gray-600 text-gray-300">
                📱 1M+ Downloads
              </Badge>
              <Badge variant="outline" className="border-gray-600 text-gray-300">
                🍕 500+ Restaurants
              </Badge>
            </div>
          </div>
        </div>

        {/* Bottom bar with copyright and branding */}
        <div className="mt-12 pt-8 border-t border-gray-700">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            {/* Copyright notice */}
            <p className="text-gray-300 text-sm">
              © 2024 Gbewa. All rights reserved.
            </p>
            
            {/* "Made with love" branding */}
            <div className="flex items-center gap-2 text-gray-300 text-sm">
              <span>Made with</span>
              <Heart className="w-4 h-4 text-accent fill-current" />
              <span>in Nigeria</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
