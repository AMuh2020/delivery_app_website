import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Clock, 
  MapPin, 
  CreditCard, 
  Users, 
  Shield, 
  Star,
  Utensils,
  Truck
} from "lucide-react";

const features = [
  {
    icon: Clock,
    title: "Lightning Fast Delivery",
    description: "Get your food delivered in within an hour, hot and fresh.",
    color: "text-primary"
  },
  {
    icon: MapPin,
    title: "Real-Time Tracking",
    description: "Track your order from the kitchen to your doorstep in real-time.",
    color: "text-accent"
  },
  {
    icon: CreditCard,
    title: "Secure Payments",
    description: "Multiple payment options with bank-level security via Paystack.",
    color: "text-primary"
  },
  {
    icon: Users,
    title: "24/7 Customer Support",
    description: "Our friendly support team is available round the clock to help you.",
    color: "text-accent"
  },
  {
    icon: Shield,
    title: "Quality Assurance",
    description: "Every restaurant is verified and meals are quality-checked before delivery.",
    color: "text-primary"
  },
  {
    icon: Star,
    title: "Premium Experience",
    description: "Enjoy a premium food delivery experience with our curated restaurant selection.",
    color: "text-accent"
  },
  {
    icon: Utensils,
    title: "Diverse Cuisines",
    description: "From local favorites to international cuisines, we have something for everyone.",
    color: "text-primary"
  },
  {
    icon: Truck,
    title: "Free Delivery",
    description: "Coming Soon: Enjoy free delivery on all orders above a certain amount.",
    color: "text-accent"
  }
];

export default function FeaturesSection() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-4">
            Why Choose Gbewa?
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Features That Make Us Different
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            We&apos;ve built the most reliable and user-friendly food delivery platform 
            to ensure you get the best experience every time.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <Card key={index} className="border-2 hover:border-primary/20 transition-all duration-300 hover:shadow-lg">
              <CardHeader className="pb-4">
                <div className={`w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4`}>
                  <feature.icon className={`w-6 h-6 ${feature.color}`} />
                </div>
                <CardTitle className="text-lg">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* <div className="mt-16 text-center">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="space-y-2">
              <div className="text-4xl font-bold text-primary">10+</div>
              <p className="text-muted-foreground">Happy Customers</p>
            </div>
            <div className="space-y-2">
              <div className="text-4xl font-bold text-accent">500+</div>
              <p className="text-muted-foreground">Partner Restaurants</p>
            </div>
            <div className="space-y-2">
              <div className="text-4xl font-bold text-primary">1M+</div>
              <p className="text-muted-foreground">Orders Delivered</p>
            </div>
          </div>
        </div> */}
      </div>
    </section>
  );
}
