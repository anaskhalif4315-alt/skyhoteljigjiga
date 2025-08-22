import { useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Utensils, Wine, Eye, Clock, Users, Star } from "lucide-react";
import { AnimatedIcon } from "@/components/ui/animated-icon";

export default function Restaurant() {
  useEffect(() => {
    document.title = "Restaurant - SKY HOTEL AND SUITES";
  }, []);

  const features = [
    {
      icon: Utensils,
      title: "Fine Dining",
      description: "Exquisite cuisine prepared by award-winning chefs using the finest ingredients sourced globally."
    },
    {
      icon: Wine,
      title: "Wine Selection",
      description: "Carefully curated wine collection from renowned vineyards around the world, paired perfectly with our menu."
    },
    {
      icon: Eye,
      title: "Panoramic Views",
      description: "Dine while enjoying breathtaking views of Jijiga city skyline from our elegant dining room."
    },
    {
      icon: Clock,
      title: "24/7 Service",
      description: "Round-the-clock dining service with our full menu available at any hour of the day."
    },
    {
      icon: Users,
      title: "Private Events",
      description: "Exclusive private dining rooms for business meetings, celebrations, and special occasions."
    },
    {
      icon: Star,
      title: "Michelin Quality",
      description: "Experience Michelin-star quality cuisine in the heart of Jijiga with our internationally trained chefs."
    }
  ];

  const chefSpecials = [
    {
      name: "Signature Tasting Menu",
      description: "Seven-course culinary journey featuring the best of Ethiopian and international cuisine with wine pairings",
      price: "$150",
      duration: "3 hours"
    },
    {
      name: "Ethiopian Cultural Experience",
      description: "Traditional coffee ceremony followed by authentic Ethiopian feast with injera and traditional music",
      price: "$85",
      duration: "2.5 hours"
    },
    {
      name: "Sunset Dining Package",
      description: "Three-course dinner with premium wine selection, served on our rooftop terrace with panoramic city views",
      price: "$120",
      duration: "2 hours"
    },
    {
      name: "Business Lunch Express",
      description: "Executive three-course lunch served in our private dining room, perfect for business meetings",
      price: "$65",
      duration: "1.5 hours"
    }
  ];
  
  const cuisineTypes = [
    {
      name: "Ethiopian Cuisine",
      description: "Authentic traditional dishes prepared with locally sourced spices and time-honored recipes",
      specialties: ["Doro Wot", "Kitfo", "Injera", "Traditional Coffee"]
    },
    {
      name: "Mediterranean",
      description: "Fresh ingredients and healthy cooking methods inspired by coastal Mediterranean traditions",
      specialties: ["Grilled Seafood", "Olive Oil Dishes", "Fresh Salads", "Herb-Crusted Meats"]
    },
    {
      name: "International Fusion",
      description: "Creative combinations of global flavors with modern presentation and cooking techniques",
      specialties: ["Asian-Fusion", "Continental Classics", "Modern Steaks", "Innovative Desserts"]
    },
    {
      name: "Vegetarian & Vegan",
      description: "Carefully crafted plant-based dishes that don't compromise on flavor or presentation",
      specialties: ["Lentil Specialties", "Fresh Vegetables", "Vegan Desserts", "Protein Alternatives"]
    }
  ];

  return (
    <div className="pt-20 min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative py-32 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1414235077428-338989a2e8c0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080')"
          }}
        >
          <div className="absolute inset-0 bg-black/60"></div>
        </div>
        
        <div className="relative z-10 container mx-auto px-4 text-center text-white">
          <h1 className="text-5xl md:text-6xl font-bold mb-6" data-testid="restaurant-hero-title">
            Fine Dining Experience
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto" data-testid="restaurant-hero-description">
            Experience the fusion of traditional Ethiopian flavors with international cuisine, crafted by our world-class culinary team in an elegant setting overlooking Jijiga city.
          </p>
          <Button 
            size="lg" 
            className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-4"
            data-testid="restaurant-reservation-button"
          >
            Make Reservation
          </Button>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6" data-testid="restaurant-features-title">
              Restaurant Features
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto" data-testid="restaurant-features-description">
              Discover what makes our restaurant a destination for culinary enthusiasts.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="bg-card border-border hover-lift" data-testid={`restaurant-feature-${index}`}>
                <CardContent className="p-8 text-center">
                  <div className="mb-6">
                    <div className="bg-primary p-4 rounded-full w-16 h-16 mx-auto flex items-center justify-center">
                      <AnimatedIcon 
                        icon={feature.icon} 
                        size={32} 
                        className="text-primary-foreground"
                        hoverEffect="bounce"
                      />
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold mb-4">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Chef's Specials */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6" data-testid="chef-specials-title">
              Chef's Specials
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto" data-testid="chef-specials-description">
              Exclusive culinary experiences crafted by our executive chef.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 xl:grid-cols-4 gap-6">
            {chefSpecials.map((special, index) => (
              <Card 
                key={index} 
                className="bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20 hover-lift"
                data-testid={`chef-special-${index}`}
              >
                <CardContent className="p-8">
                  <h3 className="text-2xl font-bold mb-4 text-primary">{special.name}</h3>
                  <p className="text-muted-foreground mb-4">{special.description}</p>
                  <div className="text-sm text-muted-foreground mb-6">
                    <span className="bg-secondary px-2 py-1 rounded">Duration: {special.duration}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-3xl font-bold text-primary">{special.price}</span>
                    <Button variant="outline" className="hover:bg-primary hover:text-primary-foreground">
                      Reserve Now
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Dining Times */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6" data-testid="dining-times-title">Dining Hours</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <Card className="bg-card border-border text-center hover-lift" data-testid="breakfast-hours">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold mb-4 text-primary">Breakfast</h3>
                <p className="text-lg mb-2">6:00 AM - 10:30 AM</p>
                <p className="text-muted-foreground">Continental & À la carte</p>
              </CardContent>
            </Card>

            <Card className="bg-card border-border text-center hover-lift" data-testid="lunch-hours">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold mb-4 text-primary">Lunch</h3>
                <p className="text-lg mb-2">12:00 PM - 3:00 PM</p>
                <p className="text-muted-foreground">Business & Casual dining</p>
              </CardContent>
            </Card>

            <Card className="bg-card border-border text-center hover-lift" data-testid="dinner-hours">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold mb-4 text-primary">Dinner</h3>
                <p className="text-lg mb-2">6:00 PM - 11:00 PM</p>
                <p className="text-muted-foreground">Fine dining experience</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
