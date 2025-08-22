import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-fixed"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080')"
        }}
      >
        <div className="absolute inset-0 bg-black/70"></div>
      </div>
      
      <div className="relative z-10 text-center max-w-4xl mx-auto px-4 animate-slide-up">
        <h1 className="text-5xl md:text-7xl font-bold mb-6 text-white" data-testid="hero-title">
          SKY HOTEL <span className="text-primary">&</span> SUITES
        </h1>
        <p className="text-xl md:text-2xl mb-8 text-gray-300 max-w-2xl mx-auto" data-testid="hero-description">
          Experience luxury redefined in the heart of Jijiga City. Where modern elegance meets unparalleled comfort.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/contact">
            <Button 
              size="lg" 
              className="bg-primary text-primary-foreground px-8 py-4 hover:bg-primary/90 transform hover:scale-105 transition-all duration-300"
              data-testid="hero-book-button"
            >
              Book Your Stay
            </Button>
          </Link>
          <Link href="/rooms">
            <Button 
              variant="outline" 
              size="lg"
              className="border-2 border-white text-white px-8 py-4 hover:bg-white hover:text-black transition-all duration-300"
              data-testid="hero-explore-button"
            >
              Explore Rooms
            </Button>
          </Link>
        </div>
      </div>

      {/* Floating Icon */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-float">
        <ChevronDown className="text-2xl text-primary" />
      </div>
    </section>
  );
}
