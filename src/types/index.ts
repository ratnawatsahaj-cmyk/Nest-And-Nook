export interface RentalPlan {
  months: number;
  monthlyRate: number;
  discountPercentage: number;
  label: string;
  isBestValue?: boolean;
}

export interface Review {
  id: string;
  author: string;
  avatar: string;
  rating: number;
  date: string;
  comment: string;
  verifiedRental?: boolean;
}

export interface Product {
  id: string;
  name: string;
  category: string; // Sofa, Bed, Dining, Study Table, Office Chair, Wardrobe, TV Unit, Mattress, Decor
  categorySlug: string;
  monthlyRent: number; // Base 12-mo price
  originalRent: number;
  deposit: number; // Security deposit
  discountBadge?: string;
  rating: number;
  reviewCount: number;
  isAvailable: boolean;
  material: string;
  color: string;
  brand: string;
  isPopular?: boolean;
  isNew?: boolean;
  featured?: boolean;
  image: string;
  images: string[];
  description: string;
  dimensions: string;
  features: string[];
  stylingTips?: string;
  reviews: Review[];
  rentalPlans: RentalPlan[];
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  productCount: number;
  image: string;
  description: string;
  tagline: string;
}

export interface CartItem {
  product: Product;
  selectedPlanMonths: number;
  monthlyPrice: number;
  quantity: number;
}

export interface ActiveRental {
  id: string;
  productId: string;
  productName: string;
  productImage: string;
  planMonths: number;
  monthlyRate: number;
  startDate: string;
  nextPaymentDate: string;
  daysLeftInCycle: number;
  progressPercentage: number;
  status: 'Active' | 'Delivering' | 'Ended';
}

export interface Order {
  id: string;
  date: string;
  items: {
    name: string;
    image: string;
    monthlyRate: number;
    planMonths: number;
    quantity: number;
  }[];
  monthlyTotal: number;
  status: 'Completed' | 'Active Rental' | 'Delivered' | 'In Transit';
  deliveryAddress: string;
}

export interface Address {
  id: string;
  title: string;
  fullName: string;
  street: string;
  city: string;
  zipCode: string;
  phone: string;
  isDefault?: boolean;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar: string;
  memberSince: string;
  addresses: Address[];
}

export interface FilterState {
  category: string;
  maxPrice: number;
  material: string[];
  color: string[];
  brand: string[];
  minRating: number;
  searchQuery: string;
  sortBy: 'popular' | 'price-asc' | 'price-desc' | 'newest';
}
