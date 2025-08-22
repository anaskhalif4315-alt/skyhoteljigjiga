import { useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function Menu() {
  useEffect(() => {
    document.title = "Menu - SKY HOTEL AND SUITES";
  }, []);

  const menuCategories = [
    {
      title: "Ethiopian Specialties",
      items: [
        {
          name: "Doro Wot",
          description: "Traditional Ethiopian chicken stew with berbere spice and injera bread",
          price: "$25",
          featured: true
        },
        {
          name: "Kitfo",
          description: "Ethiopian-style steak tartare with mitmita spice and ayib cheese",
          price: "$28",
          featured: true
        },
        {
          name: "Vegetarian Combination",
          description: "Assorted vegetarian dishes with lentils, vegetables, and injera",
          price: "$20",
          featured: false
        },
        {
          name: "Tibs",
          description: "Sautéed beef or lamb with peppers, onions, and traditional spices",
          price: "$24",
          featured: false
        }
      ]
    },
    {
      title: "Appetizers",
      items: [
        {
          name: "Sambusa",
          description: "Crispy pastries filled with spiced lentils or meat",
          price: "$12",
          featured: true
        },
        {
          name: "Grilled Prawns",
          description: "Fresh prawns with herbs and garlic butter",
          price: "$18",
          featured: false
        },
        {
          name: "Mezze Platter",
          description: "Middle Eastern appetizer selection with hummus and tabbouleh",
          price: "$16",
          featured: false
        },
        {
          name: "Beef Carpaccio",
          description: "Thinly sliced with arugula and parmesan",
          price: "$22",
          featured: true
        }
      ]
    },
    {
      title: "International Cuisine",
      items: [
        {
          name: "Wagyu Steak",
          description: "Premium cut with seasonal vegetables and red wine jus",
          price: "$85",
          featured: true
        },
        {
          name: "Grilled Salmon",
          description: "Atlantic salmon with quinoa pilaf and lemon herb butter",
          price: "$45",
          featured: true
        },
        {
          name: "Lamb Tagine",
          description: "Slow-cooked Moroccan-style with apricots and aromatic spices",
          price: "$38",
          featured: false
        },
        {
          name: "Chicken Biryani",
          description: "Fragrant basmati rice with spiced chicken and saffron",
          price: "$26",
          featured: false
        },
        {
          name: "Pasta Arabiata",
          description: "Italian pasta with spicy tomato sauce and fresh basil",
          price: "$22",
          featured: false
        }
      ]
    },
    {
      title: "Beverages",
      items: [
        {
          name: "Ethiopian Coffee",
          description: "Traditional coffee ceremony with freshly roasted beans",
          price: "$8",
          featured: true
        },
        {
          name: "Fresh Fruit Juices",
          description: "Mango, papaya, orange, or seasonal fruit selections",
          price: "$6",
          featured: false
        },
        {
          name: "Tej (Honey Wine)",
          description: "Traditional Ethiopian fermented honey wine",
          price: "$12",
          featured: true
        },
        {
          name: "Premium Tea Selection",
          description: "Earl Grey, chamomile, green tea, or local herbal blends",
          price: "$5",
          featured: false
        }
      ]
    },
    {
      title: "Desserts",
      items: [
        {
          name: "Honey Cake",
          description: "Traditional Ethiopian honey cake with cinnamon",
          price: "$12",
          featured: true
        },
        {
          name: "Chocolate Soufflé",
          description: "Warm chocolate soufflé with vanilla bean ice cream",
          price: "$16",
          featured: false
        },
        {
          name: "Baklava",
          description: "Layers of phyllo pastry with nuts and honey syrup",
          price: "$10",
          featured: false
        },
        {
          name: "Seasonal Fruit Platter",
          description: "Fresh tropical and local fruits with honey drizzle",
          price: "$14",
          featured: false
        }
      ]
    }
  ];

  return (
    <div className="pt-20 min-h-screen bg-background">
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold mb-6" data-testid="menu-title">Culinary Excellence</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto" data-testid="menu-description">
              Discover authentic Ethiopian flavors alongside international cuisine, prepared by our expert chefs using the finest local and imported ingredients.
            </p>
          </div>

          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">
            {menuCategories.map((category, categoryIndex) => (
              <Card 
                key={categoryIndex} 
                className="bg-card text-card-foreground hover-lift border-border"
                data-testid={`menu-category-${category.title.toLowerCase()}`}
              >
                <CardContent className="p-6">
                  <h2 className="text-2xl font-bold mb-6 text-primary" data-testid={`category-title-${categoryIndex}`}>
                    {category.title}
                  </h2>
                  <div className="space-y-6">
                    {category.items.map((item, itemIndex) => (
                      <div 
                        key={itemIndex} 
                        className="group hover:bg-accent/30 p-3 rounded-lg transition-all duration-300 cursor-pointer"
                        data-testid={`menu-item-${categoryIndex}-${itemIndex}`}
                      >
                        <div className="flex justify-between items-start mb-2">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <h3 className="font-semibold group-hover:text-primary transition-colors duration-300">
                                {item.name}
                              </h3>
                              {item.featured && (
                                <Badge variant="secondary" className="text-xs">
                                  Chef's Choice
                                </Badge>
                              )}
                            </div>
                            <p className="text-sm text-muted-foreground group-hover:text-foreground transition-colors duration-300">
                              {item.description}
                            </p>
                          </div>
                          <span className="text-primary font-bold ml-4 group-hover:scale-110 transition-transform duration-300">
                            {item.price}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Dining Experiences Section */}
          <div className="mt-20">
            <h2 className="text-3xl font-bold text-center mb-12" data-testid="dining-experiences-title">Special Dining Experiences</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <Card className="bg-primary/10 border-primary/20 hover-lift">
                <CardContent className="p-8 text-center">
                  <h3 className="text-2xl font-bold mb-4 text-primary">Ethiopian Coffee Ceremony</h3>
                  <p className="text-muted-foreground mb-4">
                    Experience the traditional Ethiopian coffee ceremony with our cultural expert, including the complete roasting and brewing process.
                  </p>
                  <p className="text-3xl font-bold text-primary">$35 per person</p>
                </CardContent>
              </Card>
              
              <Card className="bg-primary/10 border-primary/20 hover-lift">
                <CardContent className="p-8 text-center">
                  <h3 className="text-2xl font-bold mb-4 text-primary">Chef's Tasting Menu</h3>
                  <p className="text-muted-foreground mb-4">
                    Seven-course journey featuring the best of Ethiopian and international cuisine with wine pairings.
                  </p>
                  <p className="text-3xl font-bold text-primary">$125 per person</p>
                </CardContent>
              </Card>
              
              <Card className="bg-primary/10 border-primary/20 hover-lift">
                <CardContent className="p-8 text-center">
                  <h3 className="text-2xl font-bold mb-4 text-primary">Private Dining</h3>
                  <p className="text-muted-foreground mb-4">
                    Exclusive private dining room with personalized menu and dedicated service for special occasions.
                  </p>
                  <p className="text-3xl font-bold text-primary">From $200</p>
                </CardContent>
              </Card>
            </div>
          </div>
          
          {/* Restaurant Hours */}
          <div className="mt-20 bg-secondary rounded-lg p-8">
            <h2 className="text-3xl font-bold text-center mb-8" data-testid="restaurant-hours-title">Restaurant Hours</h2>
            <div className="grid md:grid-cols-3 gap-8 text-center">
              <div>
                <h3 className="text-xl font-semibold mb-2 text-primary">Breakfast</h3>
                <p className="text-lg mb-1">6:00 AM - 10:30 AM</p>
                <p className="text-muted-foreground">Continental & Ethiopian</p>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2 text-primary">Lunch & Dinner</h3>
                <p className="text-lg mb-1">12:00 PM - 11:00 PM</p>
                <p className="text-muted-foreground">Full menu available</p>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2 text-primary">Room Service</h3>
                <p className="text-lg mb-1">24 Hours</p>
                <p className="text-muted-foreground">Select menu items</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
