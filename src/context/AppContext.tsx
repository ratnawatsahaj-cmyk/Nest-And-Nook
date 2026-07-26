import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product, CartItem, ActiveRental, Order, UserProfile, Address } from '../types';
import { products } from '../data/products';

interface Toast {
  id: string;
  message: string;
  type: 'success' | 'error' | 'info';
}

interface AppContextType {
  // Cart
  cart: CartItem[];
  addToCart: (product: Product, planMonths?: number, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  updateCartPlan: (productId: string, planMonths: number) => void;
  clearCart: () => void;
  couponCode: string;
  applyCoupon: (code: string) => boolean;
  removeCoupon: () => void;
  couponDiscount: number;
  cartSubtotalMonthly: number;
  cartTotalDeposit: number;
  damageProtection: boolean;
  setDamageProtection: (val: boolean) => void;

  // Wishlist
  wishlist: string[]; // product IDs
  toggleWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;

  // User Auth
  user: UserProfile | null;
  login: (email: string, name?: string) => void;
  logout: () => void;
  updateProfile: (updated: Partial<UserProfile>) => void;
  addAddress: (addr: Omit<Address, 'id'>) => void;
  removeAddress: (id: string) => void;

  // Orders & Active Rentals
  activeRentals: ActiveRental[];
  orders: Order[];
  placeOrder: (address: Address, paymentMethod: string) => Order;

  // UI State
  isDarkMode: boolean;
  toggleDarkMode: () => void;
  toasts: Toast[];
  showToast: (message: string, type?: 'success' | 'error' | 'info') => void;
  searchModalOpen: boolean;
  setSearchModalOpen: (open: boolean) => void;
  authModalOpen: boolean;
  setAuthModalOpen: (open: boolean) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const initialUser: UserProfile = {
  id: 'usr-1',
  name: 'Elena Andersson',
  email: 'elena.andersson@nordic.com',
  phone: '+46 8 123 4567',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
  memberSince: 'October 2023',
  addresses: [
    {
      id: 'addr-1',
      title: 'Home (Stockholm)',
      fullName: 'Elena Andersson',
      street: 'Kungsgatan 44, Apt 3B',
      city: 'Stockholm',
      zipCode: '111 35',
      phone: '+46 8 123 4567',
      isDefault: true
    }
  ]
};

const initialRentals: ActiveRental[] = [
  {
    id: 'rent-1',
    productId: 'prod-1',
    productName: 'Elowen Oak Lounge Chair',
    productImage: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=400&q=80',
    planMonths: 12,
    monthlyRate: 24,
    startDate: '2025-11-12',
    nextPaymentDate: '2026-08-12',
    daysLeftInCycle: 18,
    progressPercentage: 68,
    status: 'Active'
  },
  {
    id: 'rent-2',
    productId: 'prod-12',
    productName: 'Njord Matte Black Arc Floor Lamp',
    productImage: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=400&q=80',
    planMonths: 12,
    monthlyRate: 12,
    startDate: '2025-12-01',
    nextPaymentDate: '2026-08-28',
    daysLeftInCycle: 28,
    progressPercentage: 35,
    status: 'Active'
  }
];

const initialOrders: Order[] = [
  {
    id: '#NR-99821',
    date: 'Oct 12, 2025',
    items: [
      {
        name: 'Elowen Oak Lounge Chair',
        image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=400&q=80',
        monthlyRate: 24,
        planMonths: 12,
        quantity: 1
      },
      {
        name: 'Njord Matte Black Arc Floor Lamp',
        image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=400&q=80',
        monthlyRate: 12,
        planMonths: 12,
        quantity: 1
      }
    ],
    monthlyTotal: 36,
    status: 'Completed',
    deliveryAddress: 'Kungsgatan 44, Stockholm'
  }
];

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Cart state
  const [cart, setCart] = useState<CartItem[]>(() => {
    // Initial sample cart items
    return [
      {
        product: products[0], // Elowen Oak Lounge Chair
        selectedPlanMonths: 12,
        monthlyPrice: 24,
        quantity: 1
      },
      {
        product: products[11], // Njord Floor Lamp
        selectedPlanMonths: 12,
        monthlyPrice: 12,
        quantity: 1
      }
    ];
  });

  const [wishlist, setWishlist] = useState<string[]>(['prod-2', 'prod-4']);
  const [couponCode, setCouponCode] = useState<string>('');
  const [couponDiscountPercent, setCouponDiscountPercent] = useState<number>(0);
  const [damageProtection, setDamageProtection] = useState<boolean>(true);

  // User auth state
  const [user, setUser] = useState<UserProfile | null>(initialUser);

  // Active rentals & orders
  const [activeRentals, setActiveRentals] = useState<ActiveRental[]>(initialRentals);
  const [orders, setOrders] = useState<Order[]>(initialOrders);

  // Dark mode
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    return localStorage.getItem('nordic_dark_mode') === 'true';
  });

  // Toasts
  const [toasts, setToasts] = useState<Toast[]>([]);

  // Modals
  const [searchModalOpen, setSearchModalOpen] = useState<boolean>(false);
  const [authModalOpen, setAuthModalOpen] = useState<boolean>(false);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('nordic_dark_mode', 'true');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('nordic_dark_mode', 'false');
    }
  }, [isDarkMode]);

  const toggleDarkMode = () => {
    setIsDarkMode((prev) => !prev);
  };

  const showToast = (message: string, type: 'success' | 'error' | 'info' = 'success') => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3500);
  };

  const addToCart = (product: Product, planMonths = 12, quantity = 1) => {
    const plan = product.rentalPlans.find((p) => p.months === planMonths) || product.rentalPlans[0];
    const rate = plan ? plan.monthlyRate : product.monthlyRent;

    setCart((prev) => {
      const existingIndex = prev.findIndex(
        (item) => item.product.id === product.id && item.selectedPlanMonths === planMonths
      );
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += quantity;
        return updated;
      } else {
        return [
          ...prev,
          {
            product,
            selectedPlanMonths: planMonths,
            monthlyPrice: rate,
            quantity
          }
        ];
      }
    });
    showToast(`Added ${product.name} (${planMonths}m plan) to cart!`, 'success');
  };

  const removeFromCart = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
    showToast('Item removed from cart', 'info');
  };

  const updateCartQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.product.id === productId ? { ...item, quantity } : item))
    );
  };

  const updateCartPlan = (productId: string, planMonths: number) => {
    setCart((prev) =>
      prev.map((item) => {
        if (item.product.id === productId) {
          const plan = item.product.rentalPlans.find((p) => p.months === planMonths);
          const rate = plan ? plan.monthlyRate : item.product.monthlyRent;
          return {
            ...item,
            selectedPlanMonths: planMonths,
            monthlyPrice: rate
          };
        }
        return item;
      })
    );
    showToast(`Updated rental term to ${planMonths} months`, 'info');
  };

  const clearCart = () => {
    setCart([]);
  };

  const applyCoupon = (code: string) => {
    const cleanCode = code.trim().toUpperCase();
    if (cleanCode === 'NORDIC20') {
      setCouponCode('NORDIC20');
      setCouponDiscountPercent(20);
      showToast('Coupon NORDIC20 applied! 20% off monthly rental', 'success');
      return true;
    } else if (cleanCode === 'WELCOME10') {
      setCouponCode('WELCOME10');
      setCouponDiscountPercent(10);
      showToast('Coupon WELCOME10 applied! 10% off monthly rental', 'success');
      return true;
    } else if (cleanCode === 'FREEDEL') {
      setCouponCode('FREEDEL');
      setCouponDiscountPercent(5);
      showToast('Free White Glove Delivery unlocked!', 'success');
      return true;
    } else {
      showToast('Invalid coupon code. Try "NORDIC20"', 'error');
      return false;
    }
  };

  const removeCoupon = () => {
    setCouponCode('');
    setCouponDiscountPercent(0);
    showToast('Coupon removed', 'info');
  };

  const toggleWishlist = (productId: string) => {
    setWishlist((prev) => {
      const exists = prev.includes(productId);
      if (exists) {
        showToast('Removed from wishlist', 'info');
        return prev.filter((id) => id !== productId);
      } else {
        const prod = products.find((p) => p.id === productId);
        showToast(`Saved ${prod?.name || 'item'} to Wishlist`, 'success');
        return [...prev, productId];
      }
    });
  };

  const isInWishlist = (productId: string) => wishlist.includes(productId);

  const login = (email: string, name?: string) => {
    const newUser: UserProfile = {
      id: 'usr-' + Date.now(),
      name: name || email.split('@')[0],
      email: email,
      phone: '+46 70 987 6543',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
      memberSince: 'Just Now',
      addresses: [
        {
          id: 'addr-default',
          title: 'Primary Address',
          fullName: name || 'Valued Customer',
          street: 'Sveavägen 12',
          city: 'Stockholm',
          zipCode: '111 57',
          phone: '+46 70 987 6543',
          isDefault: true
        }
      ]
    };
    setUser(newUser);
    setAuthModalOpen(false);
    showToast(`Welcome back, ${newUser.name}!`, 'success');
  };

  const logout = () => {
    setUser(null);
    showToast('Logged out successfully', 'info');
  };

  const updateProfile = (updated: Partial<UserProfile>) => {
    if (!user) return;
    setUser({ ...user, ...updated });
    showToast('Profile details updated!', 'success');
  };

  const addAddress = (addr: Omit<Address, 'id'>) => {
    if (!user) return;
    const newAddr: Address = { ...addr, id: 'addr-' + Date.now() };
    const updatedAddresses = addr.isDefault
      ? user.addresses.map((a) => ({ ...a, isDefault: false })).concat(newAddr)
      : [...user.addresses, newAddr];

    setUser({ ...user, addresses: updatedAddresses });
    showToast('New delivery address saved!', 'success');
  };

  const removeAddress = (id: string) => {
    if (!user) return;
    setUser({ ...user, addresses: user.addresses.filter((a) => a.id !== id) });
    showToast('Address deleted', 'info');
  };

  // Cart Calculations
  const cartSubtotalMonthly = cart.reduce(
    (sum, item) => sum + item.monthlyPrice * item.quantity,
    0
  );

  const couponDiscount = (cartSubtotalMonthly * couponDiscountPercent) / 100;
  const cartTotalDeposit = cart.reduce(
    (sum, item) => sum + item.product.deposit * item.quantity,
    0
  );

  const placeOrder = (address: Address, paymentMethod: string): Order => {
    const orderNum = '#NR-' + Math.floor(10000 + Math.random() * 90000);
    const newOrder: Order = {
      id: orderNum,
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      items: cart.map((item) => ({
        name: item.product.name,
        image: item.product.image,
        monthlyRate: item.monthlyPrice,
        planMonths: item.selectedPlanMonths,
        quantity: item.quantity
      })),
      monthlyTotal: cartSubtotalMonthly - couponDiscount + (damageProtection ? 8 : 0),
      status: 'Active Rental',
      deliveryAddress: `${address.street}, ${address.city}`
    };

    setOrders((prev) => [newOrder, ...prev]);

    // Create Active Rentals
    const newRentals: ActiveRental[] = cart.map((item) => ({
      id: 'rent-' + Date.now() + Math.random(),
      productId: item.product.id,
      productName: item.product.name,
      productImage: item.product.image,
      planMonths: item.selectedPlanMonths,
      monthlyRate: item.monthlyPrice,
      startDate: new Date().toISOString().split('T')[0],
      nextPaymentDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      daysLeftInCycle: 30,
      progressPercentage: 0,
      status: 'Active'
    }));

    setActiveRentals((prev) => [...newRentals, ...prev]);
    clearCart();
    showToast(`Order ${orderNum} placed successfully!`, 'success');
    return newOrder;
  };

  return (
    <AppContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        updateCartPlan,
        clearCart,
        couponCode,
        applyCoupon,
        removeCoupon,
        couponDiscount,
        cartSubtotalMonthly,
        cartTotalDeposit,
        damageProtection,
        setDamageProtection,
        wishlist,
        toggleWishlist,
        isInWishlist,
        user,
        login,
        logout,
        updateProfile,
        addAddress,
        removeAddress,
        activeRentals,
        orders,
        placeOrder,
        isDarkMode,
        toggleDarkMode,
        toasts,
        showToast,
        searchModalOpen,
        setSearchModalOpen,
        authModalOpen,
        setAuthModalOpen
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
