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
  { name: 'Flowers', slug: 'flower-arrangements' },
  { name: 'Hampers', slug: 'gift-hampers' },
  { name: 'Occasions', slug: 'occasions' },
  { name: 'Custom Orders', slug: 'custom-orders' },
  { name: 'Add-ons', slug: 'add-on-gifts' },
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

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-primary py-20 text-white relative overflow-hidden">
        <div className="container relative z-10 text-center">
          <div className="flex items-center justify-center gap-2 text-secondary/80 text-sm font-medium mb-4 uppercase tracking-[0.2em]">
            <Link to="/">Home</Link>
            <ChevronRight className="h-3 w-3" />
            <span>Shop</span>
          </div>
          <h1 className="text-5xl font-bold font-serif-luxury italic mb-4">{categoryName}</h1>
          <p className="text-white/60 max-w-xl mx-auto">
            Discover our curated selection of premium floral designs and gifts, crafted with passion and precision.
          </p>
        </div>
      </div>

      <div className="container py-12">
        {/* Toolbar */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-10 gap-6">
          <div className="flex flex-wrap gap-2 justify-center">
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

          <div className="flex items-center gap-4">
            <span className="text-sm text-muted-foreground whitespace-nowrap">
              {filteredProducts.length} items found
            </span>
            <div className="h-4 w-[1px] bg-border hidden md:block" />
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="gap-2">
                  <SlidersHorizontal className="h-4 w-4" />
                  Sort By: {sortBy.charAt(0).toUpperCase() + sortBy.slice(1).replace('-', ' ')}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => setSortBy('featured')}>Featured</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setSortBy('price-low')}>Price: Low to High</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setSortBy('price-high')}>Price: High to Low</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="py-20 text-center">
            <h3 className="text-xl font-bold text-primary mb-2">No products found</h3>
            <p className="text-muted-foreground">Try selecting a different category or resetting filters.</p>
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
    <div className="group relative bg-white border border-transparent hover:border-secondary/20 luxury-shadow rounded-lg overflow-hidden flex flex-col h-full transition-all">
      <Link to={`/product/${product.slug}`} className="relative block aspect-[4/5] overflow-hidden">
        <img 
          src={product.image} 
          alt={product.name} 
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" 
        />
        <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity" />
        {product.stockStatus === 'out_of_stock' && (
          <div className="absolute inset-0 bg-white/60 backdrop-blur-[2px] flex items-center justify-center">
            <Badge variant="destructive" className="px-4 py-1 text-sm">Sold Out</Badge>
          </div>
        )}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 translate-y-12 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 w-[85%]">
           <Button className="w-full bg-primary text-white hover:bg-secondary hover:text-primary font-bold">
             Quick View
           </Button>
        </div>
      </Link>
      <div className="p-5 flex flex-col flex-1">
        <div className="mb-2">
          <Badge variant="secondary" className="bg-secondary/10 text-secondary border-none text-[10px] uppercase tracking-wider font-bold">
            {product.category.replace('-', ' ')}
          </Badge>
        </div>
        <Link to={`/product/${product.slug}`} className="hover:text-secondary transition-colors mb-2">
          <h3 className="text-lg font-bold text-primary line-clamp-1">{product.name}</h3>
        </Link>
        <div className="flex items-center gap-1 text-yellow-500 mb-4">
          {[1,2,3,4,5].map(i => <Star key={i} className="h-3 w-3 fill-current" />)}
          <span className="text-[10px] text-muted-foreground font-bold ml-1">(42 Reviews)</span>
        </div>
        <div className="mt-auto flex items-center justify-between">
          <span className="text-xl font-bold text-primary">{formatINR(product.price)}</span>
          <span className="text-xs text-muted-foreground italic">Free Delivery</span>
        </div>
      </div>
    </div>
  );
}
