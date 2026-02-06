import { useState } from "react";
import { cn } from "@/lib/utils";
import { 
  Sparkles, 
  Camera, 
  Music, 
  Heart, 
  MapPin, 
  Calendar,
  Gift,
  Users,
  MessageSquare
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';

export default function SurpriseServices() {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    eventType: 'Proposal Surprise',
    message: ''
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Please tell us about your event';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      toast({
        title: "Validation Error",
        description: "Please fill in all required fields correctly.",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);

    // Simulate API call
    setTimeout(() => {
      toast({
        title: "Inquiry Submitted!",
        description: "Our event specialist will contact you within 24 hours.",
      });
      
      // Reset form
      setFormData({
        name: '',
        email: '',
        eventType: 'Proposal Surprise',
        message: ''
      });
      setErrors({});
      setIsSubmitting(false);
    }, 1000);
  };

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };
  return (
    <div className="flex flex-col min-h-screen bg-background">
      {/* Hero */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden bg-primary text-white">
        <div className="absolute inset-0 opacity-40">
          <img 
            src="https://miaoda-site-img.s3cdn.medo.dev/images/KLing_0d1f5bf9-c3e6-4678-b943-f496a294145d.jpg" 
            alt="Luxury Event Decor" 
            className="w-full h-full object-cover" 
          />
        </div>
        <div className="container relative z-10 text-center">
          <Badge className="bg-secondary text-primary font-bold px-4 py-1 mb-6">Event Service</Badge>
          <h1 className="text-5xl md:text-7xl font-bold font-serif-luxury italic mb-6">Mastering the Art of <span className="gradient-text">Surprise</span></h1>
          <p className="text-xl text-white/80 max-w-2xl mx-auto leading-relaxed">
            From intimate proposals to grand celebrations, we design and coordinate unforgettable moments that take their breath away.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 container">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-primary mb-4">Our Bespoke Services</h2>
          <p className="text-muted-foreground max-w-xl mx-auto">We handle every detail so you can focus on the emotion of the moment.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <ServiceCard 
            icon={<Heart className="h-8 w-8 text-secondary" />}
            title="Proposal Planning"
            description="Intimate settings, romantic floral walkways, and the perfect ambiance for that 'Yes'."
          />
          <ServiceCard 
            icon={<Sparkles className="h-8 w-8 text-secondary" />}
            title="Midnight Surprises"
            description="Coordinated doorstep deliveries exactly at the stroke of midnight with musicians and decor."
          />
          <ServiceCard 
            icon={<MapPin className="h-8 w-8 text-secondary" />}
            title="Event Styling"
            description="Complete floral and decor transformation for gala dinners, weddings, and private parties."
          />
          <ServiceCard 
            icon={<Camera className="h-8 w-8 text-secondary" />}
            title="Moments Captured"
            description="Professional photography and videography to document every surprised expression."
          />
          <ServiceCard 
            icon={<Music className="h-8 w-8 text-secondary" />}
            title="Live Musicians"
            description="Strings, saxophonists, or vocalists to provide the perfect soundtrack to your surprise."
          />
          <ServiceCard 
            icon={<Gift className="h-8 w-8 text-secondary" />}
            title="Bespoke Gifting"
            description="Custom-made luxury hampers featuring rare finds and personalized treasures."
          />
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24 bg-primary text-white">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-bold font-serif-luxury italic mb-8">How It Works</h2>
              <div className="space-y-8">
                <ProcessStep 
                  number="01" 
                  title="The Consultation" 
                  description="Share your vision with our event team. We listen to your story and understand the sentiment you want to convey." 
                />
                <ProcessStep 
                  number="02" 
                  title="The Design" 
                  description="Our planners create a detailed mood board and itinerary, selecting the perfect blooms, venue, and vendors." 
                />
                <ProcessStep 
                  number="03" 
                  title="The Execution" 
                  description="On the big day, our team manages everything behind the scenes, ensuring every petal is in place for the big reveal." 
                />
              </div>
            </div>
            <div className="relative">
              <div className="aspect-[4/5] rounded-2xl overflow-hidden gold-border p-2">
                <img src="https://miaoda-site-img.s3cdn.medo.dev/images/KLing_71ed4da9-9ce1-4430-b4a5-15e4fbfc8ba3.jpg" alt="Event Planning" className="h-full w-full object-cover rounded-xl" />
              </div>
              <div className="absolute -bottom-10 -left-10 bg-secondary p-8 rounded-2xl hidden md:block">
                <p className="text-primary font-bold text-4xl mb-2">99%</p>
                <p className="text-primary/70 text-sm font-medium">Surprise Success Rate</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-24 bg-white">
        <div className="container max-w-4xl">
          <div className="bg-white luxury-shadow rounded-3xl overflow-hidden border">
            <div className="grid grid-cols-1 md:grid-cols-2">
              <div className="p-12 bg-primary text-white space-y-8">
                <h3 className="text-3xl font-bold">Start Your Journey</h3>
                <p className="text-white/70">Fill out the form and a dedicated event specialist will contact you within 24 hours.</p>
                
                <div className="space-y-6">
                  <div className="flex items-center gap-4">
                    <MessageSquare className="h-5 w-5 text-secondary" />
                    <span>Expert Guidance</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <Users className="h-5 w-5 text-secondary" />
                    <span>Dedicated Team</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <Calendar className="h-5 w-5 text-secondary" />
                    <span>Flexible Dates</span>
                  </div>
                </div>
              </div>
              <div className="p-12 bg-white">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="space-y-2">
                    <label htmlFor="ev-name" className="text-sm font-medium text-foreground">
                      Your Name <span className="text-destructive">*</span>
                    </label>
                    <Input 
                      id="ev-name" 
                      placeholder="Enter your name" 
                      className={cn("h-12", errors.name && "border-destructive")}
                      value={formData.name}
                      onChange={(e) => handleChange('name', e.target.value)}
                    />
                    {errors.name && <p className="text-sm text-destructive">{errors.name}</p>}
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="ev-email" className="text-sm font-medium text-foreground">
                      Email Address <span className="text-destructive">*</span>
                    </label>
                    <Input 
                      id="ev-email" 
                      type="email" 
                      placeholder="Enter your email" 
                      className={cn("h-12", errors.email && "border-destructive")}
                      value={formData.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                    />
                    {errors.email && <p className="text-sm text-destructive">{errors.email}</p>}
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="ev-type" className="text-sm font-medium text-foreground">Event Type</label>
                    <select 
                      id="ev-type" 
                      className="w-full h-12 rounded-md border border-input bg-background px-3 text-sm outline-none focus:ring-2 focus:ring-secondary"
                      value={formData.eventType}
                      onChange={(e) => handleChange('eventType', e.target.value)}
                    >
                      <option>Proposal Surprise</option>
                      <option>Birthday Celebration</option>
                      <option>Anniversary Dinner</option>
                      <option>Corporate Gala</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="ev-msg" className="text-sm font-medium text-foreground">
                      Tell us more <span className="text-destructive">*</span>
                    </label>
                    <Textarea 
                      id="ev-msg" 
                      placeholder="Tell us about your dream surprise..." 
                      className={cn("min-h-[100px]", errors.message && "border-destructive")}
                      value={formData.message}
                      onChange={(e) => handleChange('message', e.target.value)}
                    />
                    {errors.message && <p className="text-sm text-destructive">{errors.message}</p>}
                  </div>
                  <Button 
                    type="submit"
                    variant="secondary" 
                    className="w-full h-14 font-bold text-lg rounded-full mt-4"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? 'Submitting...' : 'Inquire Now'}
                  </Button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function ServiceCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <Card className="border-none luxury-shadow hover:translate-y-[-5px] transition-all duration-300">
      <CardContent className="p-10 flex flex-col items-center text-center">
        <div className="mb-6">{icon}</div>
        <h3 className="text-xl font-bold text-primary mb-4">{title}</h3>
        <p className="text-muted-foreground text-sm leading-relaxed">{description}</p>
      </CardContent>
    </Card>
  );
}

function ProcessStep({ number, title, description }: { number: string; title: string; description: string }) {
  return (
    <div className="flex gap-6">
      <span className="text-4xl font-bold text-secondary/40 font-serif-luxury italic leading-none">{number}</span>
      <div>
        <h4 className="text-xl font-bold mb-2">{title}</h4>
        <p className="text-white/60 text-sm leading-relaxed">{description}</p>
      </div>
    </div>
  );
}

function Badge({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={cn("inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold transition-colors", className)}>
      {children}
    </span>
  );
}


function Label({ htmlFor, children }: { htmlFor: string; children: React.ReactNode }) {
  return (
    <label htmlFor={htmlFor} className="text-sm font-medium text-primary">
      {children}
    </label>
  );
}
