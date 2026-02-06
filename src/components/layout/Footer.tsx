import { Link } from 'react-router-dom';
import { Instagram, Facebook, Twitter, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground pt-16 pb-8">
      <div className="container grid grid-cols-1 md:grid-cols-4 gap-12 border-b border-border pb-12">
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <img 
              src="https://miaoda-conversation-file.s3cdn.medo.dev/user-9f5q10y1rcao/conv-9f5q2s385ibk/20260205/file-9fazfzri6lfk.jpg" 
              alt="OMG (Oh My Gudness) Logo" 
              className="h-10 w-auto object-contain"
            />
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed">
            OMG (Oh My Gudness) - Delivering luxury floral arrangements, hampers, and surprise event planning across the nation. 
            Crafting unforgettable moments since 2026.
          </p>
          <div className="flex items-center gap-4 pt-2">
            <Instagram className="h-5 w-5 cursor-pointer hover:text-secondary transition-colors" />
            <Facebook className="h-5 w-5 cursor-pointer hover:text-secondary transition-colors" />
            <Twitter className="h-5 w-5 cursor-pointer hover:text-secondary transition-colors" />
          </div>
        </div>

        <div>
          <h4 className="font-semibold mb-6 text-secondary">Quick Links</h4>
          <ul className="space-y-4 text-sm text-muted-foreground">
            <li><Link to="/products" className="hover:text-secondary transition-colors">Shop All</Link></li>
            <li><Link to="/products?category=flower-arrangements" className="hover:text-secondary transition-colors">Oh My Bloom's</Link></li>
            <li><Link to="/products?category=gift-hampers" className="hover:text-secondary transition-colors">Oh My Love's</Link></li>
            <li><Link to="/products?category=occasions" className="hover:text-secondary transition-colors">Oh My Celebration's</Link></li>
            <li><Link to="/surprise-services" className="hover:text-secondary transition-colors">Oh My Feel's</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-6 text-secondary">Customer Care</h4>
          <ul className="space-y-4 text-sm text-muted-foreground">
            <li><Link to="#" className="hover:text-secondary transition-colors">Delivery Info</Link></li>
            <li><Link to="#" className="hover:text-secondary transition-colors">Returns & Refunds</Link></li>
            <li><Link to="#" className="hover:text-secondary transition-colors">FAQ</Link></li>
            <li><Link to="#" className="hover:text-secondary transition-colors">Contact Us</Link></li>
          </ul>
        </div>

        <div className="space-y-4">
          <h4 className="font-semibold mb-6 text-secondary">Contact Us</h4>
          <div className="flex items-center gap-3 text-sm text-muted-foreground">
            <Phone className="h-4 w-4 text-secondary" />
            <span>+91 8147736396</span>
          </div>
          <div className="flex items-center gap-3 text-sm text-muted-foreground">
            <Mail className="h-4 w-4 text-secondary" />
            <span>info@ohmygudness.in</span>
          </div>
          <div className="flex items-center gap-3 text-sm text-muted-foreground">
            <MapPin className="h-4 w-4 text-secondary" />
            <span>Delivering Pan India</span>
          </div>
        </div>
      </div>
      <div className="container mt-8 text-center text-xs text-muted-foreground">
        &copy; 2026 OMG (Oh My Gudness). All rights reserved.
      </div>
    </footer>
  );
}
