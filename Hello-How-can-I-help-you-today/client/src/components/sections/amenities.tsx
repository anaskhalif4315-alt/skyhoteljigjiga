import { Wifi, Car, Dumbbell, Coffee, Utensils, Waves } from "lucide-react";
import { AnimatedIcon } from "@/components/ui/animated-icon";

const amenities = [
  {
    icon: Wifi,
    title: "Free WiFi",
    description: "High-speed internet throughout the hotel"
  },
  {
    icon: Waves,
    title: "Pool & Spa",
    description: "Luxury spa and infinity pool with city views"
  },
  {
    icon: Dumbbell,
    title: "Fitness Center",
    description: "State-of-the-art gym equipment"
  },
  {
    icon: Car,
    title: "Valet Parking",
    description: "Complimentary valet parking service"
  },
  {
    icon: Coffee,
    title: "24/7 Room Service",
    description: "Round-the-clock dining and refreshments"
  },
  {
    icon: Utensils,
    title: "Fine Dining",
    description: "World-class restaurant with expert chefs"
  }
];

export default function Amenities() {
  return (
    <section className="py-20 bg-secondary">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6" data-testid="amenities-title">Premium Amenities</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto" data-testid="amenities-description">
            Discover our world-class facilities designed to enhance your stay.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {amenities.map((amenity, index) => (
            <div 
              key={index}
              className="text-center hover-lift p-6 rounded-lg bg-card hover:bg-accent/50 transition-all duration-300"
              data-testid={`amenity-${amenity.title.toLowerCase().replace(/\s+/g, '-')}`}
            >
              <div className="bg-primary p-6 rounded-full w-20 h-20 mx-auto mb-4 flex items-center justify-center">
                <AnimatedIcon 
                  icon={amenity.icon} 
                  size={32} 
                  className="text-primary-foreground" 
                  hoverEffect="bounce"
                />
              </div>
              <h3 className="text-xl font-semibold mb-2">{amenity.title}</h3>
              <p className="text-muted-foreground">{amenity.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
