"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { TestTube, Users, Zap, Gift } from "lucide-react";

export default function BetaTestingSection() {
  return (
    <section className="py-20 bg-gradient-to-b from-background to-primary/5">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-2 mb-4">
            <TestTube className="w-6 h-6 text-accent" />
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              Join Our Beta Testing Program
            </h2>
          </div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Be among the first to experience Gbewa and help shape the future of food delivery. 
            Your feedback matters!
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {/* Early Access Card */}
          <Card className="border-primary/20 hover:border-primary/40 transition-colors">
            <CardHeader className="text-center pb-4">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                <Zap className="w-6 h-6 text-primary" />
              </div>
              <CardTitle className="text-xl">Early Access</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <CardDescription className="text-base">
                Get exclusive access to new features before they&apos;re released to the public
              </CardDescription>
            </CardContent>
          </Card>

          {/* Community Card */}
          <Card className="border-accent/20 hover:border-accent/40 transition-colors">
            <CardHeader className="text-center pb-4">
              <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-3">
                <Users className="w-6 h-6 text-accent" />
              </div>
              <CardTitle className="text-xl">Beta Community</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <CardDescription className="text-base">
                Connect with other beta testers and share your experiences directly with our team
              </CardDescription>
            </CardContent>
          </Card>

          {/* Rewards Card */}
          <Card className="border-primary/20 hover:border-primary/40 transition-colors">
            <CardHeader className="text-center pb-4">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                <Gift className="w-6 h-6 text-primary" />
              </div>
              <CardTitle className="text-xl">Exclusive Rewards</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <CardDescription className="text-base">
                Earn special perks, discounts, and recognition for your valuable feedback
              </CardDescription>
            </CardContent>
          </Card>
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <Card className="max-w-2xl mx-auto border-2 border-accent/30 bg-gradient-to-r from-accent/5 to-primary/5">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold mb-4 text-foreground">
                Ready to Get Started?
              </h3>
              <p className="text-muted-foreground mb-6">
                Fill out our beta testing form and we&apos;ll send you early access when it&apos;s ready. 
                It only takes 2 minutes!
              </p>
              <Button 
                size="lg" 
                className="bg-accent hover:bg-accent/90 text-white px-8 py-3 text-lg"
                asChild
              >
                <a href="https://docs.google.com/forms/d/e/1FAIpQLSfoh7G7OA39q0XCjQhR-U85aT5N_ilINIXZwXW0g-soPOiyHw/viewform?usp=dialog" target="_blank" rel="noopener noreferrer">
                  <TestTube className="w-5 h-5 mr-2" />
                  Join Beta Testing Program
                </a>
              </Button>
              <p className="text-sm text-muted-foreground mt-4">
                No spam, just updates on your beta access status. 
                <a href="/privacy-policy" className="text-primary hover:underline ml-1">View Privacy Policy</a>
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
