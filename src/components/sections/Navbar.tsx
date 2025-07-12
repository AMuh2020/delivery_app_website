"use client";

import { useState } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Menu, X, Phone, Download } from "lucide-react";

export default function Navbar() {
  // State to control mobile menu visibility
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Navigation items - you can easily modify these
  const navigationItems = [
    { name: "Home", href: "#home" },
    { name: "Features", href: "#features" },
    { name: "Restaurants", href: "#restaurants" },
    { name: "Beta Testing", href: "#beta" },
    { name: "About", href: "#about" },
    { name: "Contact", href: "#contact" },
  ];

  // Toggle mobile menu function
  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <nav className="fixed top-12 left-0 right-0 z-40 bg-background/95 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo Section - Left side */}
          <div className="flex items-center space-x-2">
            {/* 
              REPLACE THIS WITH YOUR OFFICIAL LOGO
              Place your logo file in: public/images/logo.png
              Recommended size: 120x40px for navbar
            */}
            <div className="relative">
              <Image 
                src="/images/GbeWa.png" 
                alt="Gbewa Logo" 
                width={120}
                height={120}
                className="h-8 w-auto"
                priority
                // You can uncomment this if you want a fallback
                // onError={() => setShowFallback(true)}
              />
              {/* If logo fails to load, you can implement a fallback state */}
            </div>
            
            {/* Optional tagline badge */}
            {/* <Badge variant="secondary" className="hidden md:inline-flex text-xs">
              Fast Delivery
            </Badge> */}
          </div>

          {/* Desktop Navigation - Center */}
          <div className="hidden md:flex items-center space-x-8">
            {navigationItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-foreground hover:text-primary transition-colors duration-200 font-medium"
              >
                {item.name}
              </a>
            ))}
          </div>

          {/* Desktop CTA Buttons - Right side */}
          <div className="hidden md:flex items-center space-x-4">
            {/* Restaurant Portal Link */}
            <Button 
              variant="ghost" 
              size="sm" 
              className="text-foreground hover:text-primary"
              onClick={() => window.open('/restaurant', '_blank')}
            >
              Restaurant Portal
            </Button>
            
            {/* Contact phone button */}
            {/* <Button variant="outline" size="sm" className="border-primary/20 text-primary hover:bg-primary/10">
              <Phone className="w-4 h-4 mr-2" />
              Call Now
            </Button> */}
            
            {/* Download app button */}
            <Button size="sm" className="bg-primary hover:bg-primary/90">
              <Download className="w-4 h-4 mr-2" />
              Download App
            </Button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleMobileMenu}
              aria-label="Toggle mobile menu"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation Menu - Slides down when open */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t border-border">
            <div className="py-4 space-y-4">
              {/* Mobile navigation links */}
              {navigationItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="block px-4 py-2 text-foreground hover:text-primary hover:bg-primary/5 transition-colors duration-200 font-medium"
                  onClick={() => setIsMobileMenuOpen(false)} // Close menu when link is clicked
                >
                  {item.name}
                </a>
              ))}
              
              {/* Mobile CTA buttons */}
              <div className="px-4 space-y-2">
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="w-full border-primary/20 text-primary hover:bg-primary/10"
                >
                  <Phone className="w-4 h-4 mr-2" />
                  Call Now
                </Button>
                
                <Button 
                  size="sm" 
                  className="w-full bg-primary hover:bg-primary/90"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Download App
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
