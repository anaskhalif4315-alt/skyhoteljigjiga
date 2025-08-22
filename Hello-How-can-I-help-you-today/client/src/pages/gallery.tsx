import { useEffect, useState } from "react";
import { Lightbox } from "@/components/ui/lightbox";

export default function Gallery() {
  useEffect(() => {
    document.title = "Gallery - SKY HOTEL AND SUITES";
  }, []);

  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState({ src: "", alt: "" });

  const galleryImages = [
    // Hotel Exterior & Facade
    {
      src: "https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      alt: "SKY HOTEL & SUITES - Stunning modern facade with glass architecture",
      category: "Exterior"
    },
    {
      src: "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      alt: "Hotel entrance with elegant lighting and landscaping",
      category: "Exterior"
    },
    {
      src: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      alt: "Night view of hotel with illuminated architecture",
      category: "Exterior"
    },
    // Lobby & Reception
    {
      src: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      alt: "Grand lobby with modern design and elegant lighting",
      category: "Interior"
    },
    {
      src: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      alt: "Reception area with contemporary furniture and art",
      category: "Interior"
    },
    {
      src: "https://images.unsplash.com/photo-1556020685-ae41abfc9365?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      alt: "Lobby lounge area with comfortable seating",
      category: "Interior"
    },
    // Guest Rooms
    {
      src: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      alt: "Deluxe room with city view and modern amenities",
      category: "Rooms"
    },
    {
      src: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      alt: "Luxury suite bedroom with panoramic windows",
      category: "Rooms"
    },
    {
      src: "https://images.unsplash.com/photo-1590490360182-c33d57733427?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      alt: "Presidential suite living area with elegant furnishing",
      category: "Rooms"
    },
    {
      src: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      alt: "Executive suite with modern design and work area",
      category: "Rooms"
    },
    {
      src: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      alt: "Standard room with comfortable bed and city view",
      category: "Rooms"
    },
    {
      src: "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      alt: "Bathroom with luxury fixtures and marble finishes",
      category: "Rooms"
    },
    // Restaurant & Dining
    {
      src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      alt: "Main restaurant with elegant dining setup",
      category: "Dining"
    },
    {
      src: "https://images.unsplash.com/photo-1559329007-40df8d1def04?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      alt: "Private dining room for special occasions",
      category: "Dining"
    },
    {
      src: "https://images.unsplash.com/photo-1552566331-9ba0426b7020?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      alt: "Traditional Ethiopian coffee ceremony setup",
      category: "Dining"
    },
    {
      src: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      alt: "Rooftop dining area with city views",
      category: "Dining"
    },
    // Spa & Wellness
    {
      src: "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      alt: "Spa treatment room with serene ambiance",
      category: "Spa & Wellness"
    },
    {
      src: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      alt: "Relaxation pool with therapeutic features",
      category: "Spa & Wellness"
    },
    {
      src: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      alt: "Modern fitness center with premium equipment",
      category: "Fitness"
    },
    {
      src: "https://images.unsplash.com/photo-1574680178050-55c6a6a96e0a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      alt: "Yoga and meditation studio",
      category: "Fitness"
    },
    // Business & Events
    {
      src: "https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      alt: "Executive conference room with modern AV equipment",
      category: "Business"
    },
    {
      src: "https://images.unsplash.com/photo-1511578314322-379afb476865?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      alt: "Ballroom set up for special events and weddings",
      category: "Business"
    },
    {
      src: "https://images.unsplash.com/photo-1531973576160-7125cd663d86?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      alt: "Business center with workstations and meeting pods",
      category: "Business"
    },
    // Views & Ambiance
    {
      src: "https://images.unsplash.com/photo-1484154218962-a197022b5858?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      alt: "Panoramic view of Jijiga city from hotel terrace",
      category: "Views"
    },
    {
      src: "https://images.unsplash.com/photo-1568084680786-a84f91d1153c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      alt: "Sunset view from hotel balcony",
      category: "Views"
    }
  ];

  const categories = ["All", "Exterior", "Interior", "Rooms", "Dining", "Spa & Wellness", "Fitness", "Business", "Views"];
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredImages = selectedCategory === "All" 
    ? galleryImages 
    : galleryImages.filter(img => img.category === selectedCategory);

  const openLightbox = (src: string, alt: string) => {
    setSelectedImage({ src, alt });
    setLightboxOpen(true);
  };

  return (
    <div className="pt-20 min-h-screen bg-background">
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold mb-6" data-testid="gallery-title">Gallery</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto" data-testid="gallery-description">
              Discover the elegance and sophistication of SKY HOTEL & SUITES through our comprehensive visual showcase of luxury accommodations, world-class amenities, and stunning architecture.
            </p>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 rounded-full transition-all duration-300 ${
                  selectedCategory === category
                    ? "bg-primary text-primary-foreground shadow-lg"
                    : "bg-secondary text-secondary-foreground hover:bg-accent hover:text-accent-foreground"
                }`}
                data-testid={`category-filter-${category.toLowerCase().replace(/\s+/g, '-')}`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Image Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredImages.map((image, index) => (
              <div
                key={index}
                className="group relative overflow-hidden rounded-lg cursor-pointer hover-lift"
                onClick={() => openLightbox(image.src, image.alt)}
                data-testid={`gallery-image-${index}`}
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-300 flex items-center justify-center">
                  <div className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-center">
                    <div className="bg-primary/80 px-3 py-1 rounded-full text-sm font-medium mb-2">
                      {image.category}
                    </div>
                    <p className="text-sm px-4">Click to view larger</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Virtual Tour Section */}
          <div className="mt-20 bg-secondary rounded-lg p-8">
            <h2 className="text-3xl font-bold text-center mb-8" data-testid="virtual-tour-title">Experience Our Hotel</h2>
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="text-2xl font-semibold mb-4 text-primary">Take a Virtual Tour</h3>
                <p className="text-muted-foreground mb-6">
                  Explore every corner of SKY HOTEL & SUITES from the comfort of your home. Our virtual tour showcases our luxurious accommodations, world-class amenities, and stunning views of Jijiga city.
                </p>
                <div className="space-y-3 text-sm">
                  <div className="flex items-center space-x-2">
                    <span className="w-2 h-2 bg-primary rounded-full"></span>
                    <span>360-degree room views</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="w-2 h-2 bg-primary rounded-full"></span>
                    <span>Interactive floor plans</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="w-2 h-2 bg-primary rounded-full"></span>
                    <span>Amenity showcases</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="w-2 h-2 bg-primary rounded-full"></span>
                    <span>Restaurant and spa tours</span>
                  </div>
                </div>
              </div>
              <div className="bg-card rounded-lg p-6 text-center hover-lift">
                <div className="text-6xl mb-4">🏨</div>
                <h4 className="text-xl font-semibold mb-4">Virtual Tour Available</h4>
                <p className="text-muted-foreground mb-4">Experience our hotel in immersive 360° detail</p>
                <button className="bg-primary text-primary-foreground px-6 py-2 rounded-lg hover:bg-primary/90 transition-colors">
                  Start Virtual Tour
                </button>
              </div>
            </div>
          </div>

          {/* Stats Section */}
          <div className="mt-20 grid md:grid-cols-4 gap-8 text-center">
            <div className="p-6" data-testid="stat-rooms">
              <div className="text-4xl font-bold text-primary mb-2">52</div>
              <div className="text-muted-foreground">Luxury Rooms & Suites</div>
            </div>
            <div className="p-6" data-testid="stat-amenities">
              <div className="text-4xl font-bold text-primary mb-2">18</div>
              <div className="text-muted-foreground">Premium Amenities</div>
            </div>
            <div className="p-6" data-testid="stat-experience">
              <div className="text-4xl font-bold text-primary mb-2">12</div>
              <div className="text-muted-foreground">Years of Excellence</div>
            </div>
            <div className="p-6" data-testid="stat-guests">
              <div className="text-4xl font-bold text-primary mb-2">8,500+</div>
              <div className="text-muted-foreground">Satisfied Guests</div>
            </div>
          </div>
          
          {/* Photography Services */}
          <div className="mt-20">
            <h2 className="text-3xl font-bold text-center mb-12" data-testid="photography-title">Professional Photography Services</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-card rounded-lg p-6 text-center hover-lift border border-border">
                <div className="text-4xl mb-4">📸</div>
                <h3 className="text-xl font-semibold mb-4">Event Photography</h3>
                <p className="text-muted-foreground">Professional photographers available for weddings, conferences, and special events</p>
              </div>
              <div className="bg-card rounded-lg p-6 text-center hover-lift border border-border">
                <div className="text-4xl mb-4">👰</div>
                <h3 className="text-xl font-semibold mb-4">Wedding Packages</h3>
                <p className="text-muted-foreground">Complete wedding photography and videography services with luxury backdrops</p>
              </div>
              <div className="bg-card rounded-lg p-6 text-center hover-lift border border-border">
                <div className="text-4xl mb-4">🏢</div>
                <h3 className="text-xl font-semibold mb-4">Corporate Shoots</h3>
                <p className="text-muted-foreground">Executive portraits and corporate event documentation in our elegant spaces</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Lightbox
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        imageSrc={selectedImage.src}
        imageAlt={selectedImage.alt}
      />
    </div>
  );
}
