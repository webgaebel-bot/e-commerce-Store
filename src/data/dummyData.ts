// Realistic dummy products for demo/development
export const dummyCategories = [
  {
    id: "cat-1",
    name: "Electronics",
    slug: "electronics",
    description: "Latest gadgets and tech accessories",
    image_url: "https://images.unsplash.com/photo-1498049860654-af1a5c5668ba?w=600&q=80"
  },
  {
    id: "cat-2",
    name: "Fashion",
    slug: "fashion",
    description: "Trendy clothing and accessories",
    image_url: "https://images.unsplash.com/photo-1445205170230-053b83016050?w=600&q=80"
  },
  {
    id: "cat-3",
    name: "Home & Living",
    slug: "home-living",
    description: "Modern home decor and furniture",
    image_url: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=600&q=80"
  },
  {
    id: "cat-4",
    name: "Sports",
    slug: "sports",
    description: "Fitness gear and outdoor equipment",
    image_url: "https://images.unsplash.com/photo-1517649763962-0c623066013b?w=600&q=80"
  }
];

export const dummyProducts = [
  // Electronics
  {
    id: "prod-1",
    name: "Wireless Noise-Canceling Headphones Pro",
    slug: "wireless-headphones-pro",
    description: "Premium over-ear headphones with 40-hour battery life, active noise cancellation, and studio-quality sound. Perfect for work, travel, or immersive listening.",
    price: 299.99,
    compare_at_price: 349.99,
    category_id: "cat-1",
    inventory_count: 45,
    featured: true,
    images: [
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=80",
      "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=600&q=80"
    ],
    categories: { name: "Electronics" }
  },
  {
    id: "prod-2",
    name: "Smart Watch Series 5 - Midnight Aluminum",
    slug: "smart-watch-series-5",
    description: "Advanced fitness tracking, heart rate monitoring, GPS, and seamless smartphone integration. Water-resistant up to 50 meters.",
    price: 399.00,
    compare_at_price: null,
    category_id: "cat-1",
    inventory_count: 28,
    featured: true,
    images: [
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80",
      "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=600&q=80"
    ],
    categories: { name: "Electronics" }
  },
  {
    id: "prod-3",
    name: "Portable Bluetooth Speaker Mini",
    slug: "bluetooth-speaker-mini",
    description: "Compact yet powerful 360° sound. 12-hour battery, waterproof design, and built-in microphone for calls.",
    price: 79.99,
    compare_at_price: 99.99,
    category_id: "cat-1",
    inventory_count: 120,
    featured: false,
    images: [
      "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600&q=80"
    ],
    categories: { name: "Electronics" }
  },
  {
    id: "prod-4",
    name: "4K Ultra HD Webcam for Streaming",
    slug: "4k-webcam-streaming",
    description: "Professional-grade webcam with 4K resolution, auto-focus, and noise-reducing microphones. Perfect for content creators.",
    price: 149.99,
    compare_at_price: null,
    category_id: "cat-1",
    inventory_count: 67,
    featured: false,
    images: [
      "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=600&q=80"
    ],
    categories: { name: "Electronics" }
  },
  {
    id: "prod-5",
    name: "Mechanical Gaming Keyboard RGB",
    slug: "mechanical-gaming-keyboard",
    description: "Cherry MX switches, customizable RGB backlighting, aircraft-grade aluminum frame. Programmable macros and anti-ghosting.",
    price: 129.99,
    compare_at_price: 159.99,
    category_id: "cat-1",
    inventory_count: 34,
    featured: true,
    images: [
      "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=600&q=80"
    ],
    categories: { name: "Electronics" }
  },
  // Fashion
  {
    id: "prod-6",
    name: "Classic Leather Backpack - Tan",
    slug: "classic-leather-backpack",
    description: "Handcrafted genuine leather backpack with laptop compartment, multiple pockets, and adjustable straps. Ages beautifully.",
    price: 189.99,
    compare_at_price: 229.99,
    category_id: "cat-2",
    inventory_count: 23,
    featured: true,
    images: [
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&q=80",
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&q=80"
    ],
    categories: { name: "Fashion" }
  },
  {
    id: "prod-7",
    name: "Minimalist Stainless Steel Watch",
    slug: "minimalist-steel-watch",
    description: "Japanese quartz movement, sapphire crystal, 5ATM water resistance. Interchangeable leather and mesh bands included.",
    price: 249.00,
    compare_at_price: null,
    category_id: "cat-2",
    inventory_count: 41,
    featured: true,
    images: [
      "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=600&q=80"
    ],
    categories: { name: "Fashion" }
  },
  {
    id: "prod-8",
    name: "Premium Sunglasses - Polarized",
    slug: "premium-sunglasses",
    description: "UV400 protection, polarized lenses, lightweight acetate frames. Includes hard case and cleaning cloth.",
    price: 159.99,
    compare_at_price: 199.99,
    category_id: "cat-2",
    inventory_count: 56,
    featured: false,
    images: [
      "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600&q=80"
    ],
    categories: { name: "Fashion" }
  },
  {
    id: "prod-9",
    name: "Designer Canvas Tote Bag",
    slug: "designer-canvas-tote",
    description: "Heavy-duty canvas with leather handles and brass hardware. Perfect for work, shopping, or weekend getaways.",
    price: 89.99,
    compare_at_price: null,
    category_id: "cat-2",
    inventory_count: 78,
    featured: false,
    images: [
      "https://images.unsplash.com/photo-1559563458-527698bf5295?w=600&q=80"
    ],
    categories: { name: "Fashion" }
  },
  // Home & Living
  {
    id: "prod-10",
    name: "Ceramic Coffee Pour-Over Set",
    slug: "ceramic-pour-over-set",
    description: "Handmade ceramic dripper with wood sleeve and glass carafe. Makes 2-4 cups of perfect pour-over coffee.",
    price: 68.00,
    compare_at_price: 85.00,
    category_id: "cat-3",
    inventory_count: 34,
    featured: true,
    images: [
      "https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=600&q=80"
    ],
    categories: { name: "Home & Living" }
  },
  {
    id: "prod-11",
    name: "Smart LED Desk Lamp with Wireless Charger",
    slug: "smart-led-desk-lamp",
    description: "5 color temperatures, touch controls, built-in Qi wireless charging pad. Eye-care technology with no flicker.",
    price: 119.99,
    compare_at_price: null,
    category_id: "cat-3",
    inventory_count: 52,
    featured: true,
    images: [
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600&q=80"
    ],
    categories: { name: "Home & Living" }
  },
  {
    id: "prod-12",
    name: "Scandinavian Velvet Accent Chair",
    slug: "velvet-accent-chair",
    description: "Mid-century modern design with premium velvet upholstery. Solid wood legs, ergonomic seat. Available in 6 colors.",
    price: 449.99,
    compare_at_price: 599.99,
    category_id: "cat-3",
    inventory_count: 12,
    featured: true,
    images: [
      "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=600&q=80",
      "https://images.unsplash.com/photo-1580480055273-228ff5388ef8?w=600&q=80"
    ],
    categories: { name: "Home & Living" }
  },
  {
    id: "prod-13",
    name: "Aromatherapy Essential Oil Diffuser",
    slug: "essential-oil-diffuser",
    description: "300ml capacity, 8-hour runtime, 7 LED colors, auto shut-off. Includes 3 premium essential oils.",
    price: 45.99,
    compare_at_price: null,
    category_id: "cat-3",
    inventory_count: 89,
    featured: false,
    images: [
      "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=600&q=80"
    ],
    categories: { name: "Home & Living" }
  },
  {
    id: "prod-14",
    name: "Bamboo Bath Caddy Tray",
    slug: "bamboo-bath-caddy",
    description: "Extendable bamboo tray with wine glass holder, book stand, and device slot. Water-resistant finish.",
    price: 39.99,
    compare_at_price: 49.99,
    category_id: "cat-3",
    inventory_count: 145,
    featured: false,
    images: [
      "https://images.unsplash.com/photo-1631679706909-1844bbd07221?w=600&q=80"
    ],
    categories: { name: "Home & Living" }
  },
  // Sports
  {
    id: "prod-15",
    name: "Yoga Mat Premium - 6mm Thick",
    slug: "premium-yoga-mat",
    description: "Eco-friendly TPE material, non-slip texture, alignment guides. Includes carrying strap. 72\" x 24\".",
    price: 54.99,
    compare_at_price: null,
    category_id: "cat-4",
    inventory_count: 203,
    featured: true,
    images: [
      "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=600&q=80"
    ],
    categories: { name: "Sports" }
  },
  {
    id: "prod-16",
    name: "Adjustable Dumbbell Set 5-25 lbs",
    slug: "adjustable-dumbbell-set",
    description: "Space-saving adjustable dumbbells with quick-change weight system. Replaces 5 sets of weights.",
    price: 299.99,
    compare_at_price: 399.99,
    category_id: "cat-4",
    inventory_count: 18,
    featured: true,
    images: [
      "https://images.unsplash.com/photo-1638536532686-d610adfc8e5c?w=600&q=80"
    ],
    categories: { name: "Sports" }
  },
  {
    id: "prod-17",
    name: "Insulated Stainless Steel Water Bottle",
    slug: "insulated-water-bottle",
    description: "32oz capacity, keeps drinks cold 24hrs or hot 12hrs. BPA-free, leak-proof, with sports cap.",
    price: 34.99,
    compare_at_price: null,
    category_id: "cat-4",
    inventory_count: 167,
    featured: false,
    images: [
      "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=600&q=80"
    ],
    categories: { name: "Sports" }
  },
  {
    id: "prod-18",
    name: "Resistance Bands Set - 5 Levels",
    slug: "resistance-bands-set",
    description: "Latex bands from light to extra heavy, includes handles, ankle straps, door anchor. Full-body workout guide included.",
    price: 29.99,
    compare_at_price: 44.99,
    category_id: "cat-4",
    inventory_count: 234,
    featured: false,
    images: [
      "https://images.unsplash.com/photo-1598289431512-b97b0917affc?w=600&q=80"
    ],
    categories: { name: "Sports" }
  },
  {
    id: "prod-19",
    name: "Foam Roller for Muscle Recovery",
    slug: "foam-roller-recovery",
    description: "High-density EVA foam with grid texture for deep tissue massage. 13\" x 5.5\", supports up to 500lbs.",
    price: 24.99,
    compare_at_price: null,
    category_id: "cat-4",
    inventory_count: 156,
    featured: false,
    images: [
      "https://images.unsplash.com/photo-1600881333168-2ef49b341f30?w=600&q=80"
    ],
    categories: { name: "Sports" }
  },
  {
    id: "prod-20",
    name: "Running Belt with Phone Holder",
    slug: "running-belt-phone",
    description: "Slim, bounce-free design with expandable pocket. Fits all phones, keys, cards. Reflective strips for safety.",
    price: 19.99,
    compare_at_price: 27.99,
    category_id: "cat-4",
    inventory_count: 312,
    featured: false,
    images: [
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&q=80"
    ],
    categories: { name: "Sports" }
  }
];

// Helper to get featured products
export const getFeaturedProducts = () => dummyProducts.filter(p => p.featured);

// Helper to get products by category
export const getProductsByCategory = (categoryId: string) => 
  dummyProducts.filter(p => p.category_id === categoryId);
