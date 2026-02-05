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

export default function SurpriseServices() {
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
          <Badge className="bg-secondary text-primary font-bold px-4 py-1 mb-6">Concierge Service</Badge>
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
                  description="Share your vision with our concierge team. We listen to your story and understand the sentiment you want to convey." 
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
      <section className="py-24 bg-accent/20">
        <div className="container max-w-4xl">
          <div className="bg-white luxury-shadow rounded-3xl overflow-hidden border">
            <div className="grid grid-cols-1 md:grid-cols-2">
              <div className="p-12 bg-primary text-white space-y-8">
                <h3 className="text-3xl font-bold font-serif-luxury italic">Start Your Journey</h3>
                <p className="text-white/70">Fill out the form and a dedicated event concierge will contact you within 24 hours.</p>
                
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
              <div className="p-12 space-y-6">
                <div className="grid grid-cols-1 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="ev-name">Your Name</Label>
                    <Input id="ev-name" placeholder="Enter your name" className="h-12" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="ev-email">Email Address</Label>
                    <Input id="ev-email" type="email" placeholder="Enter your email" className="h-12" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="ev-type">Event Type</Label>
                    <select id="ev-type" className="w-full h-12 rounded-md border border-input bg-background px-3 text-sm outline-none focus:ring-1 focus:ring-secondary">
                      <option>Proposal Surprise</option>
                      <option>Birthday Celebration</option>
                      <option>Anniversary Dinner</option>
                      <option>Corporate Gala</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="ev-msg">Tell us more</Label>
                    <Textarea id="ev-msg" placeholder="Tell us about your dream surprise..." className="min-h-[100px]" />
                  </div>
                  <Button variant="secondary" className="w-full h-14 font-bold text-lg rounded-full mt-4">
                    Inquire Now
                  </Button>
                </div>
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
