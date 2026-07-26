import { Product } from '../types';

export const products: Product[] = [
  {
    id: 'prod-1',
    name: 'Elowen Oak Lounge Chair',
    category: 'Sofa',
    categorySlug: 'sofa',
    monthlyRent: 24,
    originalRent: 38,
    deposit: 45,
    discountBadge: '36% OFF',
    rating: 4.9,
    reviewCount: 42,
    isAvailable: true,
    material: 'Oak Wood',
    color: 'Cream',
    brand: 'NordicStudio',
    isPopular: true,
    isNew: false,
    featured: true,
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1519947486511-46149fa0a254?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Designed with Scandinavian principles of durability and warmth, the Elowen chair features hand-carved solid oak armrests and tactile bouclé upholstery that brings organic comfort to any room.',
    dimensions: '82cm W × 78cm D × 75cm H',
    features: [
      'Sustainably harvested FSC-certified solid oak wood frame',
      'Stain-resistant premium bouclé cushion covers (removable)',
      'High-resilience ergonomic foam seating core',
      'Non-scratch rubber pads pre-fitted under legs'
    ],
    stylingTips: 'Pair with an oversized paper lantern and a wool throw blanket for a cozy Scandinavian reading nook.',
    rentalPlans: [
      { months: 24, monthlyRate: 20, discountPercentage: 45, label: '24 Months' },
      { months: 12, monthlyRate: 24, discountPercentage: 36, label: '12 Months', isBestValue: true },
      { months: 6, monthlyRate: 32, discountPercentage: 15, label: '6 Months' },
      { months: 3, monthlyRate: 42, discountPercentage: 0, label: '3 Months' }
    ],
    reviews: [
      {
        id: 'rev-1',
        author: 'Astrid Lindgren',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
        rating: 5,
        date: '2 weeks ago',
        comment: 'Unbelievably comfortable and looks even better in real life! Delivery and setup took less than 15 minutes.',
        verifiedRental: true
      },
      {
        id: 'rev-2',
        author: 'Marcus Vance',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
        rating: 5,
        date: '1 month ago',
        comment: 'Rented this for my new apartment. The bouclé fabric is rich and very easy to keep clean.',
        verifiedRental: true
      }
    ]
  },
  {
    id: 'prod-2',
    name: 'Nesta Forest Velvet 3-Seater Sofa',
    category: 'Sofa',
    categorySlug: 'sofa',
    monthlyRent: 58,
    originalRent: 85,
    discountBadge: '32% OFF',
    deposit: 90,
    rating: 4.8,
    reviewCount: 68,
    isAvailable: true,
    material: 'Velvet',
    color: 'Forest Green',
    brand: 'UrbanLiving',
    isPopular: true,
    isNew: false,
    featured: true,
    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'A statement 3-seater sofa draped in plush forest green velvet with tapered walnut legs. Features deep seat cushions perfect for relaxation and social gatherings.',
    dimensions: '210cm W × 92cm D × 84cm H',
    features: [
      'Luxe spill-repellent short-pile velvet upholstery',
      'Kiln-dried hardwood frame reinforced with corner blocks',
      'Pocket spring and high-density foam suspension',
      'Includes two matching bolster accent pillows'
    ],
    stylingTips: 'Complements brass floor lamps and off-white jute area rugs.',
    rentalPlans: [
      { months: 24, monthlyRate: 48, discountPercentage: 43, label: '24 Months' },
      { months: 12, monthlyRate: 58, discountPercentage: 32, label: '12 Months', isBestValue: true },
      { months: 6, monthlyRate: 72, discountPercentage: 15, label: '6 Months' },
      { months: 3, monthlyRate: 88, discountPercentage: 0, label: '3 Months' }
    ],
    reviews: [
      {
        id: 'rev-3',
        author: 'Elena Rostova',
        avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80',
        rating: 5,
        date: '3 weeks ago',
        comment: 'The green color is gorgeous! Very soft velvet and deep enough for cozy movie nights.',
        verifiedRental: true
      }
    ]
  },
  {
    id: 'prod-3',
    name: 'Sjöven Solid Oak Platform Bed Frame',
    category: 'Bed',
    categorySlug: 'bed',
    monthlyRent: 38,
    originalRent: 55,
    deposit: 60,
    discountBadge: '30% OFF',
    rating: 4.9,
    reviewCount: 35,
    isAvailable: true,
    material: 'Oak Wood',
    color: 'Natural Wood',
    brand: 'NordicStudio',
    isPopular: true,
    isNew: true,
    featured: true,
    image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Minimalist low-profile platform bed crafted from solid white oak. Features integrated slatted mattress base for optimal breathability and floating silhouette.',
    dimensions: '168cm W × 212cm L × 90cm Headboard H (Queen)',
    features: [
      'No box spring required — solid pine slats included',
      'Rounded safety corners to prevent knee bumps',
      'Finished with natural zero-VOC matte wax',
      'Tool-free fast assembly system'
    ],
    rentalPlans: [
      { months: 24, monthlyRate: 32, discountPercentage: 40, label: '24 Months' },
      { months: 12, monthlyRate: 38, discountPercentage: 30, label: '12 Months', isBestValue: true },
      { months: 6, monthlyRate: 48, discountPercentage: 12, label: '6 Months' },
      { months: 3, monthlyRate: 58, discountPercentage: 0, label: '3 Months' }
    ],
    reviews: [
      {
        id: 'rev-4',
        author: 'Liam Chen',
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
        rating: 5,
        date: '1 month ago',
        comment: 'Extremely sturdy! Absolutely silent with no creaking. Smells like fresh oak wood.',
        verifiedRental: true
      }
    ]
  },
  {
    id: 'prod-4',
    name: 'Elowen Oak 6-Seater Dining Table',
    category: 'Dining',
    categorySlug: 'dining',
    monthlyRent: 45,
    originalRent: 65,
    deposit: 70,
    discountBadge: '30% OFF',
    rating: 4.9,
    reviewCount: 54,
    isAvailable: true,
    material: 'Oak Wood',
    color: 'Natural Wood',
    brand: 'ScandiCraft',
    isPopular: true,
    isNew: false,
    featured: true,
    image: 'https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1530018607912-eff2daa1bac4?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1577140917170-285929fb55b7?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'An elegant solid oak dining table with soft tapered legs. Seats 6 comfortable or up to 8 guests. Perfect centerpiece for family dinners and dinner parties.',
    dimensions: '180cm L × 90cm W × 75cm H',
    features: [
      'Constructed from 100% natural European white oak',
      'Water-resistant matte clear lacquer protective coat',
      'Spacious leg clearance for dining armchairs',
      'Includes free professional delivery and assembly'
    ],
    rentalPlans: [
      { months: 24, monthlyRate: 38, discountPercentage: 40, label: '24 Months' },
      { months: 12, monthlyRate: 45, discountPercentage: 30, label: '12 Months', isBestValue: true },
      { months: 6, monthlyRate: 58, discountPercentage: 10, label: '6 Months' },
      { months: 3, monthlyRate: 68, discountPercentage: 0, label: '3 Months' }
    ],
    reviews: [
      {
        id: 'rev-5',
        author: 'Sven Nygård',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=200&q=80',
        rating: 5,
        date: '5 days ago',
        comment: 'Solid, spacious, and gorgeous finish. The rental setup was completely hassle-free.',
        verifiedRental: true
      }
    ]
  },
  {
    id: 'prod-5',
    name: 'Arbeta Mesh Ergonomic Task Chair',
    category: 'Office Chair',
    categorySlug: 'office-chair',
    monthlyRent: 22,
    originalRent: 35,
    deposit: 30,
    discountBadge: '37% OFF',
    rating: 4.8,
    reviewCount: 89,
    isAvailable: true,
    material: 'Mesh',
    color: 'Charcoal',
    brand: 'IKEA Select',
    isPopular: true,
    isNew: false,
    featured: false,
    image: 'https://images.unsplash.com/photo-1580481072645-022f9a6d1270?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1580481072645-022f9a6d1270?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1505797149-43b0069ec26b?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Breathe easy during long workdays. High-density Korean breathable mesh backrest with 4D lumbar support, 3D armrests, and synchro-tilt lock mechanism.',
    dimensions: '65cm W × 65cm D × 115-125cm H',
    features: [
      'Dynamic lumbar pad with adjustable height and depth',
      'Pneumatic class-4 gas lift cylinder for effortless height adjustment',
      'Quiet PU floor-safe caster wheels for hard surfaces',
      'Certified BIFMA weight capacity up to 150 kg'
    ],
    rentalPlans: [
      { months: 24, monthlyRate: 18, discountPercentage: 48, label: '24 Months' },
      { months: 12, monthlyRate: 22, discountPercentage: 37, label: '12 Months', isBestValue: true },
      { months: 6, monthlyRate: 28, discountPercentage: 20, label: '6 Months' },
      { months: 3, monthlyRate: 35, discountPercentage: 0, label: '3 Months' }
    ],
    reviews: [
      {
        id: 'rev-6',
        author: 'Clara Oswald',
        avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=200&q=80',
        rating: 5,
        date: '1 week ago',
        comment: 'Cured my lower back fatigue during WFH! Highly adjustable and smooth wheels.',
        verifiedRental: true
      }
    ]
  },
  {
    id: 'prod-6',
    name: 'Kvadrat Minimalist Ash Study Desk',
    category: 'Study Table',
    categorySlug: 'study-table',
    monthlyRent: 26,
    originalRent: 40,
    deposit: 35,
    discountBadge: '35% OFF',
    rating: 4.7,
    reviewCount: 29,
    isAvailable: true,
    material: 'Oak Wood',
    color: 'Natural Wood',
    brand: 'NordicStudio',
    isPopular: false,
    isNew: true,
    featured: false,
    image: 'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1527011046414-4781f1f94f8c?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Clean workspace aesthetic with dual soft-closing drawers and hidden rear wire channel tray to keep charger cords completely out of sight.',
    dimensions: '120cm W × 60cm D × 75cm H',
    features: [
      'Integrated under-desk cable management channel',
      'Felt-lined storage drawers for laptops and tablets',
      'Scratch-and-heat resistant natural veneer top',
      'Slim powder-coated steel leg frame'
    ],
    rentalPlans: [
      { months: 24, monthlyRate: 21, discountPercentage: 45, label: '24 Months' },
      { months: 12, monthlyRate: 26, discountPercentage: 35, label: '12 Months', isBestValue: true },
      { months: 6, monthlyRate: 33, discountPercentage: 15, label: '6 Months' },
      { months: 3, monthlyRate: 40, discountPercentage: 0, label: '3 Months' }
    ],
    reviews: []
  },
  {
    id: 'prod-7',
    name: 'Skagen 3-Door Sliding Wardrobe',
    category: 'Wardrobe',
    categorySlug: 'wardrobe',
    monthlyRent: 49,
    originalRent: 75,
    deposit: 80,
    discountBadge: '34% OFF',
    rating: 4.8,
    reviewCount: 21,
    isAvailable: true,
    material: 'Steel & Pine',
    color: 'Cream',
    brand: 'ScandiCraft',
    isPopular: false,
    isNew: false,
    featured: false,
    image: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Spacious sliding 3-door wardrobe with full-length interior mirror, adjustable hanging rods, and 6 deep storage cubbies for linen and clothes.',
    dimensions: '180cm W × 62cm D × 210cm H',
    features: [
      'Soft-closing German aluminum sliding track',
      'Full-length shatter-proof interior door mirror',
      'Modular shelves can be repositioned easily',
      'Dust-seal perimeter brushes on doors'
    ],
    rentalPlans: [
      { months: 24, monthlyRate: 40, discountPercentage: 45, label: '24 Months' },
      { months: 12, monthlyRate: 49, discountPercentage: 34, label: '12 Months', isBestValue: true },
      { months: 6, monthlyRate: 62, discountPercentage: 15, label: '6 Months' },
      { months: 3, monthlyRate: 75, discountPercentage: 0, label: '3 Months' }
    ],
    reviews: []
  },
  {
    id: 'prod-8',
    name: 'Njord Low Wood TV Console',
    category: 'TV Unit',
    categorySlug: 'tv-unit',
    monthlyRent: 25,
    originalRent: 38,
    deposit: 35,
    discountBadge: '34% OFF',
    rating: 4.9,
    reviewCount: 31,
    isAvailable: true,
    material: 'Oak Wood',
    color: 'Walnut',
    brand: 'UrbanLiving',
    isPopular: true,
    isNew: false,
    featured: false,
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Slatted tambour wooden doors allow infrared remote signals to pass while keeping gaming consoles and soundbars hidden and dust-free.',
    dimensions: '160cm W × 42cm D × 48cm H',
    features: [
      'Slatted tambour doors glide smoothly around curved corners',
      'Accommodates TV screens up to 75 inches',
      'Cutout ventilation ports at the back for electronics',
      'Solid wooden legs with center support pin'
    ],
    rentalPlans: [
      { months: 24, monthlyRate: 20, discountPercentage: 47, label: '24 Months' },
      { months: 12, monthlyRate: 25, discountPercentage: 34, label: '12 Months', isBestValue: true },
      { months: 6, monthlyRate: 31, discountPercentage: 18, label: '6 Months' },
      { months: 3, monthlyRate: 38, discountPercentage: 0, label: '3 Months' }
    ],
    reviews: []
  },
  {
    id: 'prod-9',
    name: 'Soren Organic Wool Area Rug (8x10)',
    category: 'Decor',
    categorySlug: 'decor',
    monthlyRent: 18,
    originalRent: 28,
    deposit: 25,
    discountBadge: '35% OFF',
    rating: 4.9,
    reviewCount: 47,
    isAvailable: true,
    material: 'Linen',
    color: 'Cream',
    brand: 'NordicStudio',
    isPopular: true,
    isNew: true,
    featured: false,
    image: 'https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Hand-knitted 100% New Zealand wool rug featuring a subtle geometric high-low loop pile. Soft underfoot and hypo-allergenic.',
    dimensions: '240cm × 300cm (8 ft × 10 ft)',
    features: [
      'Naturally stain resistant untreated organic wool',
      'Includes anti-slip latex rubber underlay pad',
      'Professional organic wash treated prior to rental',
      'Zero shedding weave construction'
    ],
    rentalPlans: [
      { months: 24, monthlyRate: 14, discountPercentage: 50, label: '24 Months' },
      { months: 12, monthlyRate: 18, discountPercentage: 35, label: '12 Months', isBestValue: true },
      { months: 6, monthlyRate: 23, discountPercentage: 17, label: '6 Months' },
      { months: 3, monthlyRate: 28, discountPercentage: 0, label: '3 Months' }
    ],
    reviews: []
  },
  {
    id: 'prod-10',
    name: 'Sömn Cloud Orthopedic Pocket Mattress (Queen)',
    category: 'Mattress',
    categorySlug: 'mattress',
    monthlyRent: 29,
    originalRent: 45,
    deposit: 40,
    discountBadge: '35% OFF',
    rating: 5.0,
    reviewCount: 73,
    isAvailable: true,
    material: 'Linen',
    color: 'Cream',
    brand: 'NordicStudio',
    isPopular: true,
    isNew: false,
    featured: false,
    image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Hypoallergenic 7-zone pocket spring mattress topped with gel-infused cooling memory foam and a zip-off organic bamboo cover.',
    dimensions: '152cm W × 203cm L × 28cm Thickness',
    features: [
      'Sanitized steam-cleaned fresh zip cover for every new tenant',
      '7-Zone ergonomic spinal alignment support',
      'Zero motion-transfer pocket spring core',
      '100-Night risk-free sleep comfort trial'
    ],
    rentalPlans: [
      { months: 24, monthlyRate: 22, discountPercentage: 50, label: '24 Months' },
      { months: 12, monthlyRate: 29, discountPercentage: 35, label: '12 Months', isBestValue: true },
      { months: 6, monthlyRate: 36, discountPercentage: 20, label: '6 Months' },
      { months: 3, monthlyRate: 45, discountPercentage: 0, label: '3 Months' }
    ],
    reviews: []
  },
  {
    id: 'prod-11',
    name: 'Frihet Light Ash Coffee Table',
    category: 'Sofa',
    categorySlug: 'sofa',
    monthlyRent: 18,
    originalRent: 28,
    deposit: 25,
    discountBadge: '35% OFF',
    rating: 4.8,
    reviewCount: 39,
    isAvailable: true,
    material: 'Oak Wood',
    color: 'Natural Wood',
    brand: 'ScandiCraft',
    isPopular: true,
    isNew: false,
    featured: false,
    image: 'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Round ash wood coffee table with a soft pillowed edge lip that prevents coffee cups or decorative items from sliding off.',
    dimensions: '85cm Diameter × 42cm H',
    features: [
      'Sustainably grown Nordic ash wood construction',
      'Organic raised lip table surface rim',
      'Seamless concealed joinery hardware',
      'Waterproof organic oil wax seal'
    ],
    rentalPlans: [
      { months: 24, monthlyRate: 14, discountPercentage: 50, label: '24 Months' },
      { months: 12, monthlyRate: 18, discountPercentage: 35, label: '12 Months', isBestValue: true },
      { months: 6, monthlyRate: 22, discountPercentage: 20, label: '6 Months' },
      { months: 3, monthlyRate: 28, discountPercentage: 0, label: '3 Months' }
    ],
    reviews: []
  },
  {
    id: 'prod-12',
    name: 'Njord Matte Black Arc Floor Lamp',
    category: 'Decor',
    categorySlug: 'decor',
    monthlyRent: 12,
    originalRent: 20,
    deposit: 15,
    discountBadge: '40% OFF',
    rating: 4.9,
    reviewCount: 52,
    isAvailable: true,
    material: 'Steel & Pine',
    color: 'Charcoal',
    brand: 'NordicStudio',
    isPopular: true,
    isNew: true,
    featured: false,
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Slender architectural arc floor lamp with heavy marble weighted base and warm dimmable LED filament bulb included.',
    dimensions: '35cm Base W × 170cm H',
    features: [
      'Foot-step brass dimmer switch on cord',
      'Includes warm 2700K eye-safe LED bulb',
      'Weighted solid Carrara marble disc base',
      'Adjustable 360-degree pivoting shade'
    ],
    rentalPlans: [
      { months: 24, monthlyRate: 9, discountPercentage: 55, label: '24 Months' },
      { months: 12, monthlyRate: 12, discountPercentage: 40, label: '12 Months', isBestValue: true },
      { months: 6, monthlyRate: 16, discountPercentage: 20, label: '6 Months' },
      { months: 3, monthlyRate: 20, discountPercentage: 0, label: '3 Months' }
    ],
    reviews: []
  }
];
