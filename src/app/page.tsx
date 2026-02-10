"use client";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { 
  Smartphone, 
  Star, 
  Clock, 
  MapPin,
  Zap,
  Shield,
  Heart,
  Mail,
  Calendar
} from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-primary/10 via-background to-background">
      {/* Main Coming Soon Section */}
      <section className="relative min-h-screen flex items-center justify-center px-4 py-20">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center space-y-8">
            {/* Coming Soon Badge */}
            <Badge variant="secondary" className="w-fit mx-auto text-lg px-4 py-2">
              <Smartphone className="w-5 h-5 mr-2" />
              Coming Soon
            </Badge>

            {/* Main Heading */}
            <div className="space-y-4">
              <h1 className="text-5xl md:text-7xl font-bold text-foreground leading-tight">
                <span className="text-primary">Gbewa</span>{" "}
                <span className="text-accent">Bring It Here</span>
              </h1>
              
              <p className="text-2xl md:text-3xl text-muted-foreground font-medium">
                Food Delivery, Reimagined
              </p>
            </div>

            {/* App Description */}
            <div className="max-w-2xl mx-auto space-y-4">
              <p className="text-lg text-muted-foreground leading-relaxed">
                <strong className="text-primary">Gbewa</strong> means &quot;bring it here&quot; in Yoruba. 
                We&apos;re building the fastest and best food delivery platform in Ilorin, connecting you 
                with your favorite restaurants and bringing delicious meals directly to your doorstep.
              </p>
            </div>

            {/* Launch Information */}
            <Card className="max-w-2xl mx-auto bg-primary/5 border-primary/20">
              <CardContent className="pt-6">
                <div className="flex items-center justify-center gap-3 text-lg">
                  <Calendar className="w-6 h-6 text-primary" />
                  <span className="font-semibold text-foreground">
                    Launching by End of 2026 in Ilorin, Nigeria
                  </span>
                </div>
              </CardContent>
            </Card>

            {/* Key Features */}
            <div className="grid md:grid-cols-3 gap-6 max-w-3xl mx-auto mt-12">
              <Card>
                <CardContent className="pt-6 text-center space-y-3">
                  <div className="w-12 h-12 mx-auto bg-primary/10 rounded-full flex items-center justify-center">
                    <Zap className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-semibold text-lg">Lightning Fast</h3>
                  <p className="text-sm text-muted-foreground">
                    Get your meals delivered in minutes, not hours
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6 text-center space-y-3">
                  <div className="w-12 h-12 mx-auto bg-primary/10 rounded-full flex items-center justify-center">
                    <Star className="w-6 h-6 text-yellow-400 fill-yellow-400" />
                  </div>
                  <h3 className="font-semibold text-lg">Top Restaurants</h3>
                  <p className="text-sm text-muted-foreground">
                    Access to Ilorin&apos;s best local restaurants
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6 text-center space-y-3">
                  <div className="w-12 h-12 mx-auto bg-primary/10 rounded-full flex items-center justify-center">
                    <Shield className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-semibold text-lg">Reliable Service</h3>
                  <p className="text-sm text-muted-foreground">
                    Quality and safety guaranteed every time
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Contact Information */}
            <div className="pt-12">
              <p className="text-lg text-muted-foreground mb-4">
                Want to learn more or get involved?
              </p>
              <a 
                href="mailto:contact@amalgbewa.com"
                className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors text-xl font-semibold"
              >
                <Mail className="w-6 h-6" />
                contact@amalgbewa.com
              </a>
            </div>

            {/* Footer Note */}
            <div className="pt-8 border-t border-border max-w-2xl mx-auto mt-12">
              <p className="text-sm text-muted-foreground flex items-center justify-center gap-2">
                <Heart className="w-4 h-4 text-accent fill-accent" />
                Made with love for the people of Ilorin
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}