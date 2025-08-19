"use client";

import { Badge } from "@/components/ui/badge";
import { Smartphone } from "lucide-react";

export default function ComingSoonPage() {
  return (
    <section className="relative bg-gradient-to-b from-primary/10 via-background to-background min-h-screen flex items-center justify-center">
      <div className="text-center space-y-8">
        <Badge variant="secondary" className="w-fit mx-auto">
          <Smartphone className="w-4 h-4 mr-2" />
          Coming Soon
        </Badge>
        <h1 className="text-4xl md:text-6xl font-bold text-foreground leading-tight">
          <span className="text-primary">Gbewa</span> <span className="text-accent">Delivery App</span>
        </h1>
        <p className="text-lg text-muted-foreground">
          We are working hard to bring you the best delivery experience. Stay tuned!
        </p>
      </div>
    </section>
  );
}