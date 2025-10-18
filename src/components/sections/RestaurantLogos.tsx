"use client";

import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Utensils, Star } from "lucide-react";

const restaurants = [
  // { name: "Pizza Palace", cuisine: "Italian", rating: 4.8 },
  // { name: "Burger House", cuisine: "American", rating: 4.7 },
  // { name: "Sushi Master", cuisine: "Japanese", rating: 4.9 },
  // { name: "Taco Bell", cuisine: "Mexican", rating: 4.6 },
  // { name: "Curry Corner", cuisine: "Indian", rating: 4.8 },
  // { name: "Pasta Villa", cuisine: "Italian", rating: 4.7 },
  // { name: "BBQ King", cuisine: "American", rating: 4.9 },
  // { name: "Noodle House", cuisine: "Asian", rating: 4.6 },
  // { name: "Sandwich Co", cuisine: "Deli", rating: 4.8 },
  // { name: "Chicken Spot", cuisine: "Fast Food", rating: 4.7 },
  // { name: "Salad Bar", cuisine: "Healthy", rating: 4.9 },
  // { name: "Donut Shop", cuisine: "Dessert", rating: 4.6 }
  { name: "Kilimanjaro", cuisine: "African", rating: 4.8 },
  { name: "The Chops Central", cuisine: "Small Chops", rating: 4.7 },
  { name: "AMALWorks", cuisine: "Continental", rating: 4.9 },
];

export default function RestaurantLogos() {
  return (
    <section className="py-20 bg-background overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-4">
            Our Partners
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Trusted by Top Restaurants
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            From local favorites to popular chains, we partner with the best restaurants 
            to bring you incredible food experiences.
          </p>
        </div>

        {/* First Row - Moving Right */}
        <div className="relative">
          <div className="flex animate-scroll-right space-x-6 mb-8">
            {[...restaurants, ...restaurants].map((restaurant, index) => (
              <Card key={index} className="flex-shrink-0 w-64 hover:shadow-lg transition-shadow duration-300">
                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center">
                      <Utensils className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm font-medium">{restaurant.rating}</span>
                    </div>
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">{restaurant.name}</h3>
                  <Badge variant="outline" className="text-xs">
                    {restaurant.cuisine}
                  </Badge>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Second Row - Moving Left */}
        <div className="relative">
          <div className="flex animate-scroll-left space-x-6">
            {[...restaurants.slice(6), ...restaurants.slice(6)].map((restaurant, index) => (
              <Card key={index} className="flex-shrink-0 w-64 hover:shadow-lg transition-shadow duration-300">
                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-accent to-primary rounded-full flex items-center justify-center">
                      <Utensils className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm font-medium">{restaurant.rating}</span>
                    </div>
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">{restaurant.name}</h3>
                  <Badge variant="outline" className="text-xs">
                    {restaurant.cuisine}
                  </Badge>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
