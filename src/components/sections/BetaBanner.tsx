"use client";

import { Button } from "@/components/ui/button";
import { AlertTriangle, TestTube } from "lucide-react";

export default function BetaBanner() {
  return (
    <div className="top-0 left-0 right-0 z-50 bg-gradient-to-r from-accent/20 via-accent/30 to-accent/20 border-b border-accent/30">
      <div className="container mx-auto px-4 py-3">
        <div className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-3 text-center">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-accent flex-shrink-0" />
            <p className="text-sm md:text-base text-foreground">
              <span className="font-semibold">Work in Progress:</span> This app and website are currently under development.
            </p>
          </div>
          <Button 
            size="sm" 
            variant="outline" 
            className="border-accent text-accent hover:bg-accent hover:text-white whitespace-nowrap"
            asChild
          >
            <a href="https://docs.google.com/forms/d/e/1FAIpQLSfoh7G7OA39q0XCjQhR-U85aT5N_ilINIXZwXW0g-soPOiyHw/viewform" target="_blank" rel="noopener noreferrer">
              <TestTube className="w-4 h-4 mr-1" />
              Join Beta
            </a>
          </Button>
        </div>
      </div>
    </div>
  );
}
