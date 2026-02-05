import { Product } from '@/types';

export const mockProducts: Product[] = [
  {
    id: '1',
    name: 'Midnight Velvet Roses',
    slug: 'midnight-velvet-roses',
    description: 'Deep crimson roses accented with lush eucalyptus and gold-dusted foliage. A symbol of eternal elegance.',
    price: 10375.00,
    category: 'flower-arrangements',
    image: 'https://miaoda-site-img.s3cdn.medo.dev/images/KLing_8fb5dcf8-22bd-4fbd-98ba-1611bfcdcc4d.jpg',
    hoverImage: 'https://miaoda-site-img.s3cdn.medo.dev/images/KLing_71ed4da9-9ce1-4430-b4a5-15e4fbfc8ba3.jpg',
    features: ['Premium Long-stem Roses', 'Luxury Velvet Wrap', 'Hand-delivered'],
    isFeatured: true,
    stockStatus: 'in_stock'
  },
  {
    id: '2',
    name: 'Royal Orchid Symphony',
    slug: 'royal-orchid-symphony',
    description: 'A breathtaking arrangement of white phalaenopsis orchids in a handcrafted ceramic vase.',
    price: 15355.00,
    category: 'flower-arrangements',
    image: 'https://miaoda-site-img.s3cdn.medo.dev/images/KLing_e693fad0-d350-4067-888a-6f8fc1397c26.jpg',
    features: ['Exotic White Orchids', 'Ceramic Vase Included', 'Same-day Delivery'],
    isFeatured: true,
    stockStatus: 'in_stock'
  },
  {
    id: '3',
    name: 'Golden Celebration Hamper',
    slug: 'golden-celebration-hamper',
    description: 'Curated luxury including artisan chocolates, premium champagne, and a miniature seasonal bouquet.',
    price: 20750.00,
    category: 'gift-hampers',
    image: 'https://miaoda-site-img.s3cdn.medo.dev/images/KLing_de270258-e087-4e07-b20f-8e364b1eda36.jpg',
    features: ['Premium Champagne', 'Artisan Chocolates', 'Silk Ribbon Finish'],
    isFeatured: true,
    stockStatus: 'in_stock'
  },
  {
    id: '4',
    name: 'Emerald Fern Terrarium',
    slug: 'emerald-fern-terrarium',
    description: 'A self-sustaining ecosystem in a modern glass geometric vessel. Perfect for sophisticated desk spaces.',
    price: 7885.00,
    category: 'plants',
    image: 'https://miaoda-site-img.s3cdn.medo.dev/images/KLing_57486cc2-7282-4aef-bc36-bfe2603771aa.jpg',
    features: ['Low Maintenance', 'Hand-blown Glass', 'Modern Design'],
    isFeatured: false,
    stockStatus: 'in_stock'
  },
  {
    id: '5',
    name: 'Silk Peony Bloom',
    slug: 'silk-peony-bloom',
    description: 'Soft pastel peonies gathered in a classic round bouquet, tied with a cream silk ribbon.',
    price: 9130.00,
    category: 'flower-arrangements',
    image: 'https://miaoda-site-img.s3cdn.medo.dev/images/KLing_91478dab-3e76-4e57-bfb6-7cdb0ffcc12f.jpg',
    features: ['Fresh Seasonal Peonies', 'Silk Ribbon', 'Fragrance Card'],
    isFeatured: false,
    stockStatus: 'in_stock'
  },
  {
    id: '6',
    name: 'Luxury Scented Candle',
    slug: 'luxury-scented-candle',
    description: 'Hand-poured soy candle with notes of jasmine and sandalwood. A perfect add-on for any bouquet.',
    price: 3735.00,
    category: 'add-on-gifts',
    image: 'https://miaoda-site-img.s3cdn.medo.dev/images/KLing_6bbe1cd4-2103-4b1e-b55e-83ffbca65dd2.jpg',
    features: ['50 Hour Burn Time', 'Natural Soy Wax', 'Luxury Packaging'],
    isFeatured: false,
    stockStatus: 'in_stock'
  }
];
