import { formatINR } from "@/lib/currency";
import { useState, useMemo } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Filter, Star, ChevronRight, SlidersHorizontal } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { mockProducts } from '@/data/mockProducts';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from '@/components/ui/dropdown-menu';
import { Badge } from '@/components/ui/badge';

const categories = [
  { name: 'All', slug: 'all' },
  { name: "Oh My Bloom's", slug: 'flower-arrangements' },
  { name: "Oh My Love's", slug: 'gift-hampers' },
  { name: "Oh My Signature's", slug: 'signature-collection' },
  { name: "Oh My Celebration's", slug: 'occasions' },
  { name: "Oh My Customisation's", slug: 'custom-orders' },
];

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams();
  const currentCategory = searchParams.get('category') || 'all';
  const [sortBy, setSortBy] = useState('featured');

  const filteredProducts = useMemo(() => {
    let result = [...mockProducts];
    if (currentCategory !== 'all') {
      result = result.filter(p => p.category === currentCategory);
    }
    
    if (sortBy === 'price-low') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-high') {
      result.sort((a, b) => b.price - a.price);
    }
    
    return result;
  }, [currentCategory, sortBy]);

  const categoryName = categories.find(c => c.slug === currentCategory)?.name || 'All Products';

  // Category banner configurations
  const categoryBanners: Record<string, { image: string; title: string; description: string }> = {
    'flower-arrangements': {
      image: 'https://miaoda-site-img.s3cdn.medo.dev/images/KLing_39a052aa-4054-4588-bf17-098a96cfcd2b.jpg',
      title: "Oh My Bloom's",
      description: 'Exquisite floral arrangements crafted by master florists, bringing nature\'s beauty to your special moments.'
    },
    'gift-hampers': {
      image: 'https://miaoda-site-img.s3cdn.medo.dev/images/KLing_032564d4-e9a3-41be-b09c-95d6ef79e302.jpg',
      title: "Oh My Love's",
      description: 'Curated luxury hampers filled with premium selections, perfect for expressing your heartfelt sentiments.'
    },
    'signature-collection': {
      image: 'https://miaoda-site-img.s3cdn.medo.dev/images/KLing_6d766290-f70a-4d60-98fe-4aeb18ce0016.jpg',
      title: "Oh My Signature's",
      description: 'Our exclusive signature collection featuring unique designs and rare blooms for the most discerning tastes.'
    },
    'occasions': {
      image: 'https://miaoda-site-img.s3cdn.medo.dev/images/KLing_aa54fb7e-093c-4976-a8af-1fb7321d319e.jpg',
      title: "Oh My Celebration's",
      description: 'Celebrate life\'s precious moments with our specially designed arrangements for every occasion.'
    },
    'custom-orders': {
      image: 'https://miaoda-site-img.s3cdn.medo.dev/images/KLing_26925607-4fb5-4fb4-a799-290bffb93e88.jpg',
      title: "Oh My Customisation's",
      description: 'Bespoke floral designs tailored to your vision, creating one-of-a-kind arrangements just for you.'
    }
  };

  const currentBanner = categoryBanners[currentCategory];

  return (
    <div className="min-h-screen bg-white">
      {/* Header with Category Banner */}
      {currentBanner ? (
        <div className="relative h-[60vh] flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0">
            <img 
              src={currentBanner.image} 
              alt={currentBanner.title} 
              className="w-full h-full object-cover" 
            />
            <div className="absolute inset-0 bg-white/20" />
          </div>
          <div className="container relative z-10 text-center">
            <div className="flex items-center justify-center gap-2 text-primary/80 text-base font-medium uppercase tracking-[0.2em] mb-6">
              <Link to="/" className="hover:text-secondary transition-colors">Home</Link>
              <ChevronRight className="h-4 w-4" />
              <span>Shop</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white mb-6 drop-shadow-lg">
              {currentBanner.title}
            </h1>
            <p className="text-xl text-white/95 max-w-2xl mx-auto leading-relaxed drop-shadow-md">
              {currentBanner.description}
            </p>
          </div>
        </div>
      ) : (
        <div className="bg-primary py-24 text-white relative overflow-hidden">
          <div className="container relative z-10 text-center space-y-6">
            <div className="flex items-center justify-center gap-2 text-secondary/90 text-base font-medium uppercase tracking-[0.2em]">
              <Link to="/" className="hover:text-secondary transition-colors">Home</Link>
              <ChevronRight className="h-4 w-4" />
              <span>Shop</span>
            </div>
            <h1 className="text-6xl md:text-7xl font-bold tracking-tight">{categoryName}</h1>
            <p className="text-xl text-white/80 max-w-2xl mx-auto leading-relaxed">
              Discover our curated selection of premium floral designs and gifts, crafted with passion and precision.
            </p>
          </div>
        </div>
      )}

      <div className="container py-16">
        {/* Toolbar */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-8">
          <div className="flex flex-wrap gap-3 justify-center">
            {categories.map((cat) => (
              <Button
                key={cat.slug}
                variant={currentCategory === cat.slug ? "default" : "outline"}
                className={currentCategory === cat.slug ? "bg-secondary text-primary" : "border-primary/10 hover:border-secondary"}
                onClick={() => setSearchParams({ category: cat.slug })}
              >
                {cat.name}
              </Button>
            ))}
          </div>

          <div className="flex items-center gap-6">
            <span className="text-base text-muted-foreground whitespace-nowrap font-medium">
              {filteredProducts.length} items found
            </span>
            <div className="h-5 w-[1px] bg-border hidden md:block" />
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="gap-2 h-11 px-6">
                  <SlidersHorizontal className="h-5 w-5" />
                  Sort By: {sortBy.charAt(0).toUpperCase() + sortBy.slice(1).replace('-', ' ')}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuItem onClick={() => setSortBy('featured')} className="text-base py-3">Featured</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setSortBy('price-low')} className="text-base py-3">Price: Low to High</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setSortBy('price-high')} className="text-base py-3">Price: High to Low</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10">
          {filteredProducts.map((product, index) => (
            <div key={product.id} className="animate-slide-up" style={{ animationDelay: `${(index % 12) * 0.05}s` }}>
              <ProductCard product={product} />
            </div>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="py-32 text-center">
            <h3 className="text-3xl font-bold text-primary mb-4">No products found</h3>
            <p className="text-xl text-muted-foreground">Try selecting a different category or resetting filters.</p>
            <Button 
              variant="secondary" className="mt-6" 
              onClick={() => setSearchParams({ category: 'all' })}
            >
              Show All Products
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}

function ProductCard({ product }: { product: any }) {
  return (
    <div className="group relative bg-white border border-transparent hover:border-secondary/20 luxury-shadow hover-lift rounded-xl overflow-hidden flex flex-col h-full transition-all">
      <Link to={`/product/${product.slug}`} className="relative block aspect-[4/5] overflow-hidden">
        <img 
          src={product.image} 
          alt={product.name} 
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" 
        />
        <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity" />
        {product.stockStatus === 'out_of_stock' && (
          <div className="absolute inset-0 bg-white/60 backdrop-blur-[2px] flex items-center justify-center">
            <Badge variant="destructive" className="px-5 py-2 text-base">Sold Out</Badge>
          </div>
        )}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 translate-y-16 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 w-[85%]">
           <Button className="w-full h-12 bg-primary text-white hover:bg-secondary hover:text-primary font-semibold text-base">
             Quick View
           </Button>
        </div>
      </Link>
      <div className="p-6 flex flex-col flex-1">
        <div className="mb-3">
          <Badge variant="secondary" className="bg-secondary/10 text-secondary border-none text-xs uppercase tracking-wider font-bold px-3 py-1">
            {product.category.replace('-', ' ')}
          </Badge>
        </div>
        <Link to={`/product/${product.slug}`} className="hover:text-secondary transition-colors mb-3">
          <h3 className="text-xl font-bold text-primary line-clamp-1">{product.name}</h3>
        </Link>
        <div className="flex items-center gap-1 text-yellow-500 mb-5">
          {[1,2,3,4,5].map(i => <Star key={i} className="h-4 w-4 fill-current" />)}
          <span className="text-xs text-muted-foreground font-bold ml-1">(42 Reviews)</span>
        </div>
        <div className="mt-auto flex items-center justify-between">
          <span className="text-2xl font-bold text-primary">{formatINR(product.price)}</span>
          <span className="text-sm text-muted-foreground italic">Free Delivery</span>
        </div>
      </div>
    </div>
  );
}
