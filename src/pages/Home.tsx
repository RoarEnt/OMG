import { Link } from 'react-router-dom';
import { ArrowRight, Star, Truck, Calendar, Clock, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { mockProducts } from '@/data/mockProducts';
import { cn } from '@/lib/utils';
import { formatINR } from '@/lib/currency';

export default function Home() {
  const featuredProducts = mockProducts.filter(p => p.isFeatured);

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[85vh] w-full overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://miaoda-site-img.s3cdn.medo.dev/images/KLing_1820e6cd-672c-474f-a014-772dcd375172.jpg"
            alt="Luxury Flower Arrangement"
            className="h-full w-full object-cover transition-transform duration-10000 hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/80 via-primary/40 to-transparent" />
        </div>
        
        <div className="container relative flex h-full items-center">
          <div className="max-w-2xl space-y-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-secondary/30 bg-secondary/10 px-4 py-1.5 text-sm font-medium text-secondary">
              <Sparkles className="h-4 w-4" />
              <span>Premium Floral Concierge</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white leading-[1.1]">
              Elevating the Art of <span className="gradient-text">Giving</span>
            </h1>
            <p className="text-xl text-white/80 max-w-lg leading-relaxed">
              Exquisite bouquets, curated hampers, and bespoke surprise services for life's most precious moments.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/products">
                <Button size="lg" variant="secondary" className="h-14 px-8 text-lg">
                  Shop Collection
                </Button>
              </Link>
              <Link to="/surprise-services">
                <Button size="lg" variant="outline" className="h-14 px-8 text-lg text-secondary border-secondary/30 hover:bg-secondary/10">
                  Plan a Surprise
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Services Stats */}
      <section className="bg-primary py-12 border-y border-secondary/20">
        <div className="container grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-white">
          <div className="space-y-2">
            <Truck className="h-8 w-8 mx-auto text-secondary" />
            <h3 className="font-semibold">Same-Day Delivery</h3>
            <p className="text-xs text-white/60">Available in Select Cities</p>
          </div>
          <div className="space-y-2">
            <Calendar className="h-8 w-8 mx-auto text-secondary" />
            <h3 className="font-semibold">Scheduled Slots</h3>
            <p className="text-xs text-white/60">Choose Your Perfect Time</p>
          </div>
          <div className="space-y-2">
            <Sparkles className="h-8 w-8 mx-auto text-secondary" />
            <h3 className="font-semibold">Nationwide Shipping</h3>
            <p className="text-xs text-white/60">Freshness Guaranteed</p>
          </div>
          <div className="space-y-2">
            <Clock className="h-8 w-8 mx-auto text-secondary" />
            <h3 className="font-semibold">24/7 Concierge</h3>
            <p className="text-xs text-white/60">Expert Floral Support</p>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-24 bg-background">
        <div className="container">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-primary mb-2">Explore Our Collections</h2>
              <p className="text-muted-foreground">Handcrafted for every sentiment</p>
            </div>
            <Link to="/products" className="text-secondary font-semibold flex items-center gap-2 hover:underline">
              View All <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <CategoryCard 
              title="Signature Bouquets" 
              image="https://miaoda-site-img.s3cdn.medo.dev/images/KLing_8fb5dcf8-22bd-4fbd-98ba-1611bfcdcc4d.jpg" 
              link="/products?category=flower-arrangements" 
            />
            <CategoryCard 
              title="Luxury Hampers" 
              image="https://miaoda-site-img.s3cdn.medo.dev/images/KLing_3556e18d-69b0-4c22-93c1-29efba584217.jpg" 
              link="/products?category=gift-hampers" 
              className="md:row-span-2 h-full"
            />
            <CategoryCard 
              title="Special Occasions" 
              image="https://miaoda-site-img.s3cdn.medo.dev/images/KLing_6bbe1cd4-2103-4b1e-b55e-83ffbca65dd2.jpg" 
              link="/products?category=occasions" 
            />
            <CategoryCard 
              title="Surprise Add-ons" 
              image="https://miaoda-site-img.s3cdn.medo.dev/images/KLing_6bbe1cd4-2103-4b1e-b55e-83ffbca65dd2.jpg" 
              link="/products?category=add-on-gifts" 
              className="md:col-start-1"
            />
            <CategoryCard 
              title="Event Services" 
              image="https://miaoda-site-img.s3cdn.medo.dev/images/KLing_03fde315-7935-4968-98e6-d7b417bd3057.jpg" 
              link="/surprise-services" 
              className="md:col-start-3"
            />
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24 bg-accent/30">
        <div className="container text-center mb-16">
          <h2 className="text-4xl font-bold tracking-tight text-primary mb-4 italic font-serif-luxury">Featured Arrangements</h2>
          <div className="h-1 w-24 bg-secondary mx-auto mb-8" />
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Our master florists' pick of the season. Each arrangement is a unique masterpiece.
          </p>
        </div>

        <div className="container grid grid-cols-1 md:grid-cols-3 gap-10">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-primary text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-1/3 h-full opacity-10 pointer-events-none">
          <FlowerPattern />
        </div>
        <div className="container text-center relative z-10">
          <h2 className="text-4xl font-bold mb-8">Planning a Special Moment?</h2>
          <p className="text-xl text-white/70 mb-10 max-w-2xl mx-auto">
            Let our event specialists handle the details. From proposal surprises to gala floral decor, we make it unforgettable.
          </p>
          <Link to="/surprise-services">
            <Button size="lg" variant="secondary" className="px-10 h-16 text-lg font-bold">
              Speak to a Consultant
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}

function CategoryCard({ title, image, link, className }: { title: string; image: string; link: string; className?: string }) {
  return (
    <Link to={link} className={cn("group relative overflow-hidden rounded-lg aspect-[4/3]", className)}>
      <img 
        src={image} 
        alt={title} 
        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" 
      />
      <div className="absolute inset-0 bg-black/30 transition-colors group-hover:bg-black/50" />
      <div className="absolute bottom-6 left-6 text-white">
        <h3 className="text-2xl font-bold">{title}</h3>
        <p className="text-sm text-white/80 flex items-center gap-1 mt-1 opacity-0 group-hover:opacity-100 transition-opacity">
          Explore <ArrowRight className="h-3 w-3" />
        </p>
      </div>
    </Link>
  );
}

function ProductCard({ product }: { product: any }) {
  return (
    <div className="group relative bg-white luxury-shadow rounded-lg overflow-hidden flex flex-col h-full">
      <Link to={`/product/${product.slug}`} className="relative block aspect-square overflow-hidden">
        <img 
          src={product.image} 
          alt={product.name} 
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" 
        />
        {product.isFeatured && (
          <div className="absolute top-4 right-4 bg-secondary text-white px-3 py-1 text-xs font-bold uppercase tracking-widest rounded-full">
            Featured
          </div>
        )}
      </Link>
      <div className="p-6 flex flex-col flex-1">
        <div className="flex justify-between items-start mb-2">
          <Link to={`/product/${product.slug}`} className="hover:text-secondary transition-colors">
            <h3 className="text-xl font-bold text-primary">{product.name}</h3>
          </Link>
          <div className="flex items-center text-yellow-500">
            <Star className="h-4 w-4 fill-current" />
            <span className="text-sm font-bold ml-1 text-muted-foreground">4.9</span>
          </div>
        </div>
        <p className="text-sm text-muted-foreground line-clamp-2 mb-6 flex-1">
          {product.description}
        </p>
        <div className="flex items-center justify-between mt-auto">
          <span className="text-2xl font-bold text-primary">{formatINR(product.price)}</span>
          <Button variant="outline" className="border-secondary text-secondary hover:bg-secondary hover:text-white rounded-full px-6">
            View Details
          </Button>
        </div>
      </div>
    </div>
  );
}

function FlowerPattern() {
  return (
    <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="w-full h-full fill-current">
      <path d="M44.7,-76.4C58.1,-69.2,69.2,-58.1,76.4,-44.7C83.7,-31.3,87,-15.7,86.6,-0.2C86.3,15.2,82.2,30.4,74.1,43.5C65.9,56.6,53.7,67.6,39.9,74.5C26,81.4,10.5,84.1,-4.7,82.2C-19.9,80.4,-34.8,74.1,-47.9,65.1C-61.1,56.1,-72.5,44.5,-79.1,30.8C-85.7,17.1,-87.5,1.2,-84.9,-13.7C-82.3,-28.7,-75.4,-42.8,-64.7,-52.3C-53.9,-61.8,-39.3,-66.7,-25.9,-73.9C-12.5,-81.1,-0.3,-90.6,12.7,-88.4C25.7,-86.2,31.3,-83.6,44.7,-76.4Z" transform="translate(100 100)" />
    </svg>
  );
}
