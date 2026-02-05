import { Link } from 'react-router-dom';
import { Flower, Instagram, Facebook, Twitter, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground pt-16 pb-8">
      <div className="container grid grid-cols-1 md:grid-cols-4 gap-12 border-b border-primary-foreground/10 pb-12">
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <Flower className="h-6 w-6 text-secondary" />
            <span className="text-xl font-bold tracking-tighter">OMG</span>
          </div>
          <p className="text-sm text-primary-foreground/70 leading-relaxed">
            Oh My Goodness - Delivering luxury floral arrangements and surprise event planning across the nation. 
            Crafting unforgettable moments since 2026.
          </p>
          <div className="flex items-center gap-4 pt-2">
            <Instagram className="h-5 w-5 cursor-pointer hover:text-secondary transition-colors" />
            <Facebook className="h-5 w-5 cursor-pointer hover:text-secondary transition-colors" />
            <Twitter className="h-5 w-5 cursor-pointer hover:text-secondary transition-colors" />
          </div>
        </div>

        <div>
          <h4 className="font-semibold mb-6">Quick Links</h4>
          <ul className="space-y-4 text-sm text-primary-foreground/70">
            <li><Link to="/products" className="hover:text-secondary">Shop All</Link></li>
            <li><Link to="/products?category=flower-arrangements" className="hover:text-secondary">Bouquets</Link></li>
            <li><Link to="/products?category=gift-hampers" className="hover:text-secondary">Hampers</Link></li>
            <li><Link to="/surprise-services" className="hover:text-secondary">Event Planning</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-6">Customer Care</h4>
          <ul className="space-y-4 text-sm text-primary-foreground/70">
            <li><Link to="#" className="hover:text-secondary">Delivery Info</Link></li>
            <li><Link to="#" className="hover:text-secondary">Returns & Refunds</Link></li>
            <li><Link to="#" className="hover:text-secondary">FAQ</Link></li>
            <li><Link to="#" className="hover:text-secondary">Contact Us</Link></li>
          </ul>
        </div>

        <div className="space-y-4">
          <h4 className="font-semibold mb-6">Contact Us</h4>
          <div className="flex items-center gap-3 text-sm text-primary-foreground/70">
            <Phone className="h-4 w-4 text-secondary" />
            <span>+1 (800) OMG-FLOWERS</span>
          </div>
          <div className="flex items-center gap-3 text-sm text-primary-foreground/70">
            <Mail className="h-4 w-4 text-secondary" />
            <span>concierge@omg-bouquets.com</span>
          </div>
          <div className="flex items-center gap-3 text-sm text-primary-foreground/70">
            <MapPin className="h-4 w-4 text-secondary" />
            <span>123 Luxury Lane, Floral District</span>
          </div>
        </div>
      </div>
      <div className="container mt-8 text-center text-xs text-primary-foreground/50">
        &copy; 2026 OMG Luxury Bouquet. All rights reserved.
      </div>
    </footer>
  );
}
