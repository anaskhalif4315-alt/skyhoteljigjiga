import { useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Wifi, Snowflake, Tv, Coffee, Sofa, Bath, Bell, Mountain, Crown, Waves, UtensilsCrossed, Plane, Users } from "lucide-react";
import { AnimatedIcon } from "@/components/ui/animated-icon";

export default function Rooms() {
  useEffect(() => {
    document.title = "Rooms & Suites - SKY HOTEL AND SUITES";
  }, []);

  const rooms = [
    {
      id: "standard",
      title: "Standard Room",
      description: "Comfortable and elegant room featuring modern amenities, perfect for solo travelers or couples seeking quality accommodation at an excellent value.",
      price: "$80",
      image: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      amenities: [
        { icon: Wifi, label: "Free WiFi" },
        { icon: Snowflake, label: "Climate Control" },
        { icon: Tv, label: "32\" Smart TV" },
        { icon: Coffee, label: "Coffee Station" }
      ],
      features: ["Queen-size bed", "Work desk", "Private bathroom", "24/7 room service"]
    },
    {
      id: "deluxe",
      title: "Deluxe Room",
      description: "Spacious and sophisticated room with panoramic city views, premium furnishings, and enhanced comfort features for the modern traveler.",
      price: "$120",
      image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      amenities: [
        { icon: Wifi, label: "High-Speed WiFi" },
        { icon: Snowflake, label: "Premium AC" },
        { icon: Tv, label: "55\" Smart TV" },
        { icon: Coffee, label: "Premium Minibar" }
      ],
      features: ["King-size bed", "Sitting area", "City view balcony", "Premium amenities"]
    },
    {
      id: "executive",
      title: "Executive Suite",
      description: "Luxurious suite featuring separate living and sleeping areas, executive work space, and premium amenities designed for business executives and VIP guests.",
      price: "$250",
      image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      amenities: [
        { icon: Sofa, label: "Separate Living" },
        { icon: Bath, label: "Luxury Bathroom" },
        { icon: Bell, label: "Concierge Service" },
        { icon: Mountain, label: "Panoramic Views" }
      ],
      features: ["Executive lounge access", "Premium bath products", "Dining area", "Business center access"]
    },
    {
      id: "family",
      title: "Family Suite",
      description: "Spacious two-bedroom suite perfect for families, featuring connecting rooms, children's amenities, and comfortable living spaces for all ages.",
      price: "$180",
      image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      amenities: [
        { icon: Users, label: "Up to 6 Guests" },
        { icon: Sofa, label: "Family Living" },
        { icon: Coffee, label: "Kitchenette" },
        { icon: Tv, label: "Multiple TVs" }
      ],
      features: ["Two bedrooms", "Children's play area", "Family dining space", "Safety features"]
    },
    {
      id: "presidential",
      title: "Presidential Suite",
      description: "The pinnacle of luxury accommodation featuring exclusive amenities, personalized service, and unmatched elegance for heads of state and distinguished guests.",
      price: "$500",
      image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      amenities: [
        { icon: Crown, label: "Presidential" },
        { icon: Bell, label: "Butler Service" },
        { icon: UtensilsCrossed, label: "Private Dining" },
        { icon: Plane, label: "VIP Transport" }
      ],
      features: ["Private entrance", "Personal chef available", "Security detail coordination", "Helicopter pad access"]
    },
    {
      id: "penthouse",
      title: "Sky Penthouse",
      description: "Our crown jewel offering the ultimate luxury experience with 360-degree city views, private terrace, and exclusive amenities across two floors.",
      price: "$750",
      image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      amenities: [
        { icon: Crown, label: "Top Floor" },
        { icon: Waves, label: "Private Pool" },
        { icon: Mountain, label: "360° Views" },
        { icon: UtensilsCrossed, label: "Chef's Kitchen" }
      ],
      features: ["Two-floor penthouse", "Private elevator", "Rooftop terrace", "Personal sommelier"]
    }
  ];

  return (
    <div className="pt-20 min-h-screen bg-background">
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold mb-6" data-testid="rooms-title">Rooms & Suites</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto" data-testid="rooms-description">
              Discover our thoughtfully designed accommodations, each crafted to provide the perfect blend of comfort and luxury.
            </p>
          </div>

          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">
            {rooms.map((room) => (
              <Card 
                key={room.id} 
                className="bg-card text-card-foreground overflow-hidden hover-lift border-border"
                data-testid={`room-card-${room.id}`}
              >
                <div className="relative">
                  <img 
                    src={room.image} 
                    alt={room.title} 
                    className="w-full h-64 object-cover"
                    data-testid={`room-image-${room.id}`}
                  />
                  <Badge className="absolute top-4 right-4 bg-primary text-primary-foreground">
                    Featured
                  </Badge>
                </div>
                <CardContent className="p-6">
                  <h3 className="text-2xl font-bold mb-3" data-testid={`room-title-${room.id}`}>
                    {room.title}
                  </h3>
                  <p className="text-muted-foreground mb-4" data-testid={`room-description-${room.id}`}>
                    {room.description}
                  </p>
                  
                  <div className="grid grid-cols-2 gap-2 mb-4">
                    {room.amenities.map((amenity, index) => (
                      <div 
                        key={index} 
                        className="flex items-center space-x-2 p-2 rounded-lg hover:bg-accent/50 transition-colors duration-300"
                        data-testid={`amenity-${room.id}-${index}`}
                      >
                        <AnimatedIcon 
                          icon={amenity.icon} 
                          size={16} 
                          hoverEffect="scale"
                        />
                        <span className="text-sm">{amenity.label}</span>
                      </div>
                    ))}
                  </div>
                  
                  <div className="mb-6">
                    <h4 className="font-semibold mb-2 text-sm text-primary">Key Features:</h4>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      {room.features?.map((feature, index) => (
                        <li key={index} className="flex items-center space-x-2">
                          <span className="w-1 h-1 bg-primary rounded-full"></span>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <span className="text-2xl font-bold text-primary" data-testid={`room-price-${room.id}`}>
                      {room.price}/night
                    </span>
                    <Button 
                      className="hover:scale-105 transition-transform duration-300"
                      data-testid={`book-button-${room.id}`}
                    >
                      Book Now
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Room Comparison Table */}
          <div className="mt-20">
            <h2 className="text-3xl font-bold text-center mb-12" data-testid="comparison-title">Room Comparison</h2>
            <div className="overflow-x-auto">
              <table className="w-full bg-card border border-border rounded-lg">
                <thead>
                  <tr className="border-b border-border">
                    <th className="p-4 text-left">Feature</th>
                    <th className="p-4 text-center">Deluxe Room</th>
                    <th className="p-4 text-center">Executive Suite</th>
                    <th className="p-4 text-center">Presidential Suite</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-border hover:bg-accent/30 transition-colors duration-300">
                    <td className="p-4 font-medium">Room Size</td>
                    <td className="p-4 text-center">35 m²</td>
                    <td className="p-4 text-center">65 m²</td>
                    <td className="p-4 text-center">120 m²</td>
                  </tr>
                  <tr className="border-b border-border hover:bg-accent/30 transition-colors duration-300">
                    <td className="p-4 font-medium">Max Guests</td>
                    <td className="p-4 text-center">2</td>
                    <td className="p-4 text-center">4</td>
                    <td className="p-4 text-center">6</td>
                  </tr>
                  <tr className="border-b border-border hover:bg-accent/30 transition-colors duration-300">
                    <td className="p-4 font-medium">Balcony</td>
                    <td className="p-4 text-center">✓</td>
                    <td className="p-4 text-center">✓</td>
                    <td className="p-4 text-center">✓ Private Terrace</td>
                  </tr>
                  <tr className="border-b border-border hover:bg-accent/30 transition-colors duration-300">
                    <td className="p-4 font-medium">Kitchen</td>
                    <td className="p-4 text-center">Mini</td>
                    <td className="p-4 text-center">Kitchenette</td>
                    <td className="p-4 text-center">Full Kitchen</td>
                  </tr>
                  <tr className="hover:bg-accent/30 transition-colors duration-300">
                    <td className="p-4 font-medium">Price Range</td>
                    <td className="p-4 text-center text-primary font-bold">$120-150</td>
                    <td className="p-4 text-center text-primary font-bold">$250-300</td>
                    <td className="p-4 text-center text-primary font-bold">$500-650</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
