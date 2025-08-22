import { Link } from "wouter";
import { Facebook, Instagram, Phone, Mail, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-secondary border-t border-border py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-2xl font-bold text-primary mb-4">SKY HOTEL</h3>
            <p className="text-muted-foreground mb-4">
              Experience luxury redefined in the heart of Jijiga City.
            </p>
            <div className="flex space-x-4">
              <a 
                href="#" 
                className="text-muted-foreground hover:text-primary transition-colors duration-300 icon-hover"
                data-testid="footer-facebook-link"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a 
                href="#" 
                className="text-muted-foreground hover:text-primary transition-colors duration-300 icon-hover"
                data-testid="footer-instagram-link"
              >
                <Instagram className="h-5 w-5" />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-muted-foreground">
              <li><Link href="/" className="hover:text-primary transition-colors duration-300" data-testid="footer-link-home">Home</Link></li>
              <li><Link href="/rooms" className="hover:text-primary transition-colors duration-300" data-testid="footer-link-rooms">Rooms</Link></li>
              <li><Link href="/restaurant" className="hover:text-primary transition-colors duration-300" data-testid="footer-link-restaurant">Restaurant</Link></li>
              <li><Link href="/contact" className="hover:text-primary transition-colors duration-300" data-testid="footer-link-contact">Contact</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-muted-foreground">
              <li>24/7 Room Service</li>
              <li>Airport Transfer</li>
              <li>Spa & Wellness</li>
              <li>Business Center</li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact Info</h4>
            <ul className="space-y-2 text-muted-foreground">
              <li className="flex items-center space-x-2">
                <Mail className="h-4 w-4" />
                <a href="mailto:skyhotel@gmail.com" className="hover:text-primary transition-colors" data-testid="footer-email">
                  skyhotel@gmail.com
                </a>
              </li>
              <li className="flex items-center space-x-2">
                <Phone className="h-4 w-4" />
                <a href="tel:0953666633" className="hover:text-primary transition-colors" data-testid="footer-phone">
                  095 366 6633
                </a>
              </li>
              <li className="flex items-start space-x-2">
                <MapPin className="h-4 w-4 mt-1" />
                <span data-testid="footer-address">
                  8QWV+WH6, Jijiga<br />
                  Jijiga City Administration - Mayor Office
                </span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-border mt-8 pt-8 text-center text-muted-foreground">
          <p>&copy; 2024 SKY HOTEL AND SUITES. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
