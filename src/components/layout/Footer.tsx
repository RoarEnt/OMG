import { Link } from 'react-router-dom';
import { Instagram, Facebook, Youtube, Mail, Phone, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';

export default function Footer() {
  const { toast } = useToast();
  const [email, setEmail] = useState('');

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      toast({
        title: "Subscribed!",
        description: "Thank you for subscribing to our newsletter.",
      });
      setEmail('');
    }
  };
  return (
    <footer className="bg-primary text-primary-foreground pt-16 pb-8">
      {/* Newsletter Section */}
      <div className="container mb-16">
        <div className="bg-secondary/10 rounded-2xl p-12 text-center border border-secondary/20">
          <h3 className="text-3xl font-bold mb-4">Stay in Bloom</h3>
          <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
            Subscribe to our newsletter for exclusive offers, floral tips, and early access to new collections.
          </p>
          <form onSubmit={handleNewsletterSubmit} className="flex gap-4 max-w-md mx-auto">
            <Input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="h-12 bg-white text-foreground"
              required
            />
            <Button type="submit" variant="secondary" className="h-12 px-8">
              Subscribe
            </Button>
          </form>
        </div>
      </div>

      <div className="container grid grid-cols-1 md:grid-cols-4 gap-12 border-b border-border pb-12">
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <img 
              src="https://miaoda-conversation-file.s3cdn.medo.dev/user-9f5q10y1rcao/conv-9f5q2s385ibk/20260206/file-9g120cd0i5fk.png" 
              alt="OMG (Oh My Gudness) Logo" 
              className="h-14 w-auto object-contain"
            />
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed">
            OMG (Oh My Gudness) - Delivering luxury floral arrangements, hampers, and surprise event planning in Bangalore, Karnataka. 
            Crafting unforgettable moments since 2026.
          </p>
          <div className="flex items-center gap-4 pt-2">
            <Instagram className="h-5 w-5 cursor-pointer hover:text-secondary transition-colors" />
            <Facebook className="h-5 w-5 cursor-pointer hover:text-secondary transition-colors" />
            <Youtube className="h-5 w-5 cursor-pointer hover:text-secondary transition-colors" />
          </div>
        </div>

        <div>
          <h4 className="font-semibold mb-6 text-secondary">Quick Links</h4>
          <ul className="space-y-4 text-sm text-muted-foreground">
            <li><Link to="/products" className="hover:text-secondary transition-colors">Shop Collection's</Link></li>
            <li><Link to="/products?category=flower-arrangements" className="hover:text-secondary transition-colors">Oh My Bloom's</Link></li>
            <li><Link to="/products?category=gift-hampers" className="hover:text-secondary transition-colors">Oh My Love's</Link></li>
            <li><Link to="/products?category=signature-collection" className="hover:text-secondary transition-colors">Oh My Signature's</Link></li>
            <li><Link to="/products?category=occasions" className="hover:text-secondary transition-colors">Oh My Celebration's</Link></li>
            <li><Link to="/surprise-services" className="hover:text-secondary transition-colors">Surprise Events</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-6 text-secondary">Customer Care</h4>
          <ul className="space-y-4 text-sm text-muted-foreground">
            <li><Link to="/delivery-info" className="hover:text-secondary transition-colors">Delivery Info</Link></li>
            <li><Link to="/faq" className="hover:text-secondary transition-colors">FAQ</Link></li>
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
            <span>Bangalore, Karnataka</span>
          </div>
        </div>
      </div>
      <div className="container mt-8 text-center text-xs text-muted-foreground">
        &copy; 2026 OMG (Oh My Gudness). All rights reserved.
      </div>
    </footer>
  );
}
