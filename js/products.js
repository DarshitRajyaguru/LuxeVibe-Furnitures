const PRODUCTS = [
  {
    id: '1',
    name: 'Velvet Emerald Sofa',
    description: 'A luxurious velvet sofa with deep emerald tones and gold-finished legs. Perfect for a modern living room.',
    price: 1299.99,
    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&q=80&w=1200',
    category: 'Living Room',
    rating: 4.8,
    reviews: 124,
    features: ['Premium Velvet', 'Gold Legs', 'High-Density Foam']
  },
  {
    id: '2',
    name: 'Minimalist Oak Table',
    description: 'Solid oak dining table with a minimalist design. Seats up to 6 people comfortably.',
    price: 849.99,
    image: 'https://images.unsplash.com/photo-1530018607912-eff2df114f11?auto=format&fit=crop&q=80&w=1200',
    category: 'Dining',
    rating: 4.9,
    reviews: 89,
    features: ['Solid Oak', 'Eco-Friendly Finish', 'Seats 6']
  },
  {
    id: '3',
    name: 'Teal Accent Chair',
    description: 'A stylish accent chair in a vibrant teal color. Ergonomically designed for maximum comfort.',
    price: 349.99,
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&q=80&w=1200',
    category: 'Living Room',
    rating: 4.7,
    reviews: 56,
    features: ['Ergonomic Design', 'Teal Fabric', 'Solid Wood Frame']
  },
  {
    id: '4',
    name: 'Modern Floor Lamp',
    description: 'Sleek black floor lamp with adjustable brightness. Adds a touch of sophistication to any room.',
    price: 149.99,
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&q=80&w=1200',
    category: 'Lighting',
    rating: 4.6,
    reviews: 42,
    features: ['Adjustable Brightness', 'Matte Black Finish', 'Energy Efficient']
  },
  {
    id: '5',
    name: 'Marble Coffee Table',
    description: 'Elegant coffee table with a white marble top and a black metal frame.',
    price: 599.99,
    image: 'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&q=80&w=1200',
    category: 'Living Room',
    rating: 4.9,
    reviews: 78,
    features: ['Real Marble', 'Metal Frame', 'Scratch Resistant']
  },
  {
    id: '6',
    name: 'Industrial Bookshelf',
    description: 'A robust industrial-style bookshelf made from reclaimed wood and steel.',
    price: 449.99,
    image: 'https://images.unsplash.com/photo-1594620302200-9a762244a156?auto=format&fit=crop&q=80&w=1200',
    category: 'Office',
    rating: 4.8,
    reviews: 65,
    features: ['Reclaimed Wood', 'Steel Frame', 'Heavy Duty']
  },
  {
    id: '7',
    name: 'Scandinavian Bed Frame',
    description: 'Minimalist wooden bed frame with a clean Scandinavian aesthetic.',
    price: 999.99,
    image: 'https://images.unsplash.com/photo-1505693419173-42b9258a0146?auto=format&fit=crop&q=80&w=1200',
    category: 'Bedroom',
    rating: 4.9,
    reviews: 112,
    features: ['Solid Pine', 'Easy Assembly', 'Minimalist Design']
  },
  {
    id: '8',
    name: 'Leather Executive Chair',
    description: 'Premium leather chair designed for long hours of comfort in your home office.',
    price: 549.99,
    image: 'https://images.unsplash.com/photo-1580480055273-228ff5388ef8?auto=format&fit=crop&q=80&w=1200',
    category: 'Office',
    rating: 4.7,
    reviews: 45,
    features: ['Genuine Leather', 'Ergonomic Support', 'Adjustable Height']
  },
  {
    id: '9',
    name: 'Ceramic Table Lamp',
    description: 'Handcrafted ceramic lamp with a linen shade. Provides soft, ambient lighting.',
    price: 129.99,
    image: 'https://images.unsplash.com/photo-1534073828943-f801091bb18c?auto=format&fit=crop&q=80&w=1200',
    category: 'Lighting',
    rating: 4.5,
    reviews: 38,
    features: ['Handcrafted Ceramic', 'Linen Shade', 'Warm Glow']
  },
  {
    id: '10',
    name: 'Velvet Ottoman',
    description: 'A versatile velvet ottoman that doubles as a footrest or extra seating.',
    price: 199.99,
    image: 'https://images.unsplash.com/photo-1592078615290-033ee584e267?auto=format&fit=crop&q=80&w=1200',
    category: 'Living Room',
    rating: 4.6,
    reviews: 29,
    features: ['Soft Velvet', 'Compact Size', 'Sturdy Base']
  },
  {
    id: '11',
    name: 'Glass Dining Table',
    description: 'Modern tempered glass table with a sculptural chrome base.',
    price: 749.99,
    image: 'https://images.unsplash.com/photo-1577140917170-285929fb55b7?auto=format&fit=crop&q=80&w=1200',
    category: 'Dining',
    rating: 4.8,
    reviews: 54,
    features: ['Tempered Glass', 'Chrome Base', 'Seats 4']
  },
  {
    id: '12',
    name: 'Walnut Nightstand',
    description: 'Elegant walnut nightstand with two spacious drawers for bedside essentials.',
    price: 299.99,
    image: 'https://images.unsplash.com/photo-1532372320572-cda25653a26d?auto=format&fit=crop&q=80&w=1200',
    category: 'Bedroom',
    rating: 4.7,
    reviews: 41,
    features: ['Solid Walnut', 'Smooth Gliding Drawers', 'Tapered Legs']
  }
];
