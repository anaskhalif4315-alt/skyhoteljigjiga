import { useEffect } from "react";
import Hero from "@/components/sections/hero";
import Amenities from "@/components/sections/amenities";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Star, Eye, Award, MapPin, Clock, Users } from "lucide-react";
import { AnimatedIcon } from "@/components/ui/animated-icon";

export default function Home() {
  useEffect(() => {
    document.title = "SKY HOTEL AND SUITES - Luxury Accommodation in Jijiga";
  }, []);

  const features = [
    {
      icon: Star,
      title: "5-Star Service",
      description: "Experience world-class hospitality with our dedicated staff"
    },
    {
      icon: Eye,
      title: "City Views",
      description: "Breathtaking panoramic views of Jijiga city from our rooms"
    },
    {
      icon: Award,
      title: "Award Winning",
      description: "Recognized for excellence in hospitality and service"
    }
  ];

  return (
    <div className="pt-20">
      <Hero />
      
      {/* Features Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6" data-testid="features-title">Why Choose SKY HOTEL</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto" data-testid="features-description">
              Discover what makes us the premier choice for luxury accommodation in Jijiga.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {features.map((feature, index) => (
              <Card key={index} className="hover-lift bg-card border-border" data-testid={`feature-${index}`}>
                <CardContent className="p-8 text-center">
                  <div className="mb-6">
                    <AnimatedIcon icon={feature.icon} size={48} hoverEffect="float" />
                  </div>
                  <h3 className="text-xl font-semibold mb-4">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6" data-testid="about-title">
                Welcome to SKY HOTEL & SUITES
              </h2>
              <p className="text-lg text-muted-foreground mb-6" data-testid="about-description">
                Located in the heart of Jijiga City, SKY HOTEL & SUITES represents the pinnacle of luxury hospitality in the region. Our commitment to excellence has made us the preferred choice for discerning travelers seeking comfort, elegance, and exceptional service.
              </p>
              <p className="text-lg text-muted-foreground mb-8">
                Since our establishment, we have been dedicated to providing an unparalleled experience that combines modern amenities with traditional Ethiopian hospitality. Every detail has been carefully crafted to ensure your stay exceeds expectations.
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary mb-2">10+</div>
                  <div className="text-muted-foreground">Years of Excellence</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary mb-2">50+</div>
                  <div className="text-muted-foreground">Luxury Rooms</div>
                </div>
              </div>
            </div>
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600" 
                alt="SKY HOTEL Exterior" 
                className="rounded-lg shadow-2xl hover-lift"
              />
            </div>
          </div>
        </div>
      </section>

      <Amenities />

      {/* Location & Access Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6" data-testid="location-title">Prime Location in Jijiga</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto" data-testid="location-description">
              Strategically positioned near the Mayor Office, SKY HOTEL offers convenient access to business centers, shopping areas, and cultural attractions.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="bg-card border-border hover-lift text-center">
              <CardContent className="p-8">
                <div className="bg-primary p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                  <AnimatedIcon icon={Eye} size={32} className="text-primary-foreground" hoverEffect="bounce" />
                </div>
                <h3 className="text-xl font-semibold mb-4">City Center Access</h3>
                <p className="text-muted-foreground">Walking distance to government offices, banks, and major business districts</p>
              </CardContent>
            </Card>
            
            <Card className="bg-card border-border hover-lift text-center">
              <CardContent className="p-8">
                <div className="bg-primary p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                  <AnimatedIcon icon={Star} size={32} className="text-primary-foreground" hoverEffect="bounce" />
                </div>
                <h3 className="text-xl font-semibold mb-4">Cultural Sites</h3>
                <p className="text-muted-foreground">Easy access to local markets, mosques, and traditional Ethiopian cultural centers</p>
              </CardContent>
            </Card>
            
            <Card className="bg-card border-border hover-lift text-center">
              <CardContent className="p-8">
                <div className="bg-primary p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                  <AnimatedIcon icon={Award} size={32} className="text-primary-foreground" hoverEffect="bounce" />
                </div>
                <h3 className="text-xl font-semibold mb-4">Transport Hub</h3>
                <p className="text-muted-foreground">Close to transportation networks with easy airport and highway access</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary/10 to-primary/5">
        <div className="container mx-auto px-4 text-center">
          <h3 className="text-3xl md:text-4xl font-bold mb-6" data-testid="cta-title">Ready to Experience Luxury?</h3>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Book your stay today and discover why SKY HOTEL & SUITES is Jijiga's premier destination for luxury accommodation.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/rooms">
              <Button size="lg" className="px-8" data-testid="cta-rooms-button">
                View Our Rooms
              </Button>
            </Link>
            <Link href="/contact">
              <Button variant="outline" size="lg" className="px-8" data-testid="cta-contact-button">
                Contact Us
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
