import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { CartItemComponent } from '../components/CartItem';
import { Breadcrumb } from '../components/Breadcrumb';
import { Link, useNavigate } from 'react-router-dom';
import {
  ShoppingBag,
  Tag,
  ShieldCheck,
  Truck,
  ArrowRight,
  CheckCircle,
  X,
  CreditCard,
  Building,
  Sparkles
} from 'lucide-react';

export const Cart: React.FC = () => {
  const {
    cart,
    cartSubtotalMonthly,
    cartTotalDeposit,
    couponCode,
    applyCoupon,
    removeCoupon,
    couponDiscount,
    damageProtection,
    setDamageProtection,
    clearCart,
    user,
    setAuthModalOpen,
    placeOrder
  } = useApp();

  const navigate = useNavigate();
  const [inputCoupon, setInputCoupon] = useState('');
  const [isCheckingOut, setIsCheckingOut] = useState(false);

  // Checkout modal fields
  const [selectedAddressId, setSelectedAddressId] = useState<string>(
    user?.addresses[0]?.id || 'addr-1'
  );
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'klarna' | 'apple'>('card');
  const [agreedTerms, setAgreedTerms] = useState(false);
  const [orderSuccessModal, setOrderSuccessModal] = useState<any | null>(null);

  const totalMonthly = Math.max(
    0,
    cartSubtotalMonthly - couponDiscount + (damageProtection ? 8 : 0)
  );

  const handleApplyCouponSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (applyCoupon(inputCoupon)) {
      setInputCoupon('');
    }
  };

  const handleProceedCheckout = () => {
    if (!user) {
      setAuthModalOpen(true);
      return;
    }
    setIsCheckingOut(true);
  };

  const handleFinalPlaceOrder = () => {
    if (!agreedTerms) {
      alert('Please check the rental agreement terms to proceed.');
      return;
    }

    const currentAddr =
      user?.addresses.find((a) => a.id === selectedAddressId) ||
      user?.addresses[0] || {
        id: 'addr-fallback',
        title: 'Home',
        fullName: user?.name || 'Valued Customer',
        street: 'Kungsgatan 44',
        city: 'Stockholm',
        zipCode: '111 35',
        phone: user?.phone || '+46 8 123 4567'
      };

    const newOrder = placeOrder(currentAddr, paymentMethod);
    setIsCheckingOut(false);
    setOrderSuccessModal(newOrder);
  };

  if (cart.length === 0 && !orderSuccessModal) {
    return (
      <div className="space-y-6 pb-20">
        <Breadcrumb items={[{ label: 'Rental Cart' }]} />
        <div className="text-center py-20 px-4 bg-white dark:bg-[#181b1b] rounded-3xl border border-[#e4e2dd] dark:border-zinc-800 shadow-sm max-w-2xl mx-auto space-y-4">
          <div className="w-16 h-16 mx-auto rounded-full bg-[#10B981]/10 flex items-center justify-center text-[#10B981]">
            <ShoppingBag className="w-8 h-8" />
          </div>
          <h2 className="font-serif-heading font-bold text-2xl text-[#171919] dark:text-white">
            Your Rental Cart is Empty
          </h2>
          <p className="text-xs sm:text-sm text-zinc-500 max-w-md mx-auto">
            You haven't selected any furniture pieces yet. Browse our curated catalog to find solid oak tables, plush sofas, and ergonomic chairs.
          </p>
          <Link
            to="/products"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#10B981] text-white font-bold text-xs uppercase tracking-wider shadow-md hover:bg-[#059669] transition"
          >
            Browse Furniture <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 pb-20">
      <Breadcrumb items={[{ label: 'Rental Cart & Checkout' }]} />

      <div className="flex items-center justify-between">
        <h1 className="font-serif-heading font-bold text-3xl sm:text-4xl text-[#171919] dark:text-white">
          Your Selected Rentals ({cart.length} Items)
        </h1>
        {cart.length > 0 && (
          <button
            onClick={clearCart}
            className="text-xs text-zinc-400 hover:text-rose-600 transition underline"
          >
            Clear All
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Cart Items Column */}
        <div className="lg:col-span-7 space-y-4">
          {cart.map((item) => (
            <CartItemComponent key={item.product.id} item={item} />
          ))}

          {/* Quick Perks Banner */}
          <div className="p-4 rounded-2xl bg-[#d4e8ce]/30 dark:bg-emerald-950/20 border border-[#d4e8ce] dark:border-emerald-900/40 grid grid-cols-2 gap-4 text-xs">
            <div className="flex items-center gap-2 text-zinc-700 dark:text-zinc-300">
              <Truck className="w-4 h-4 text-[#10B981] shrink-0" />
              <span>Free White Glove Assembly</span>
            </div>
            <div className="flex items-center gap-2 text-zinc-700 dark:text-zinc-300">
              <ShieldCheck className="w-4 h-4 text-[#10B981] shrink-0" />
              <span>Free Returns & Upgrades</span>
            </div>
          </div>
        </div>

        {/* Order Summary Column */}
        <div className="lg:col-span-5 space-y-6 sticky top-24">
          <div className="bg-white dark:bg-[#181b1b] rounded-3xl border border-[#e4e2dd] dark:border-zinc-800 p-6 sm:p-8 shadow-sm space-y-6">
            <h3 className="font-serif-heading font-bold text-xl text-[#171919] dark:text-white pb-3 border-b border-[#e4e2dd] dark:border-zinc-800">
              Rental Summary
            </h3>

            {/* Price breakdown */}
            <div className="space-y-3 text-xs text-zinc-600 dark:text-zinc-300">
              <div className="flex justify-between">
                <span>Monthly Rent Subtotal</span>
                <span className="font-semibold text-[#171919] dark:text-white">
                  ${cartSubtotalMonthly.toFixed(2)}/mo
                </span>
              </div>

              <div className="flex justify-between">
                <span>Delivery & Setup</span>
                <span className="text-[#10B981] font-semibold">FREE (Included)</span>
              </div>

              <div className="flex justify-between">
                <span>Refundable Security Deposit</span>
                <span className="font-semibold text-[#171919] dark:text-white">
                  ${cartTotalDeposit.toFixed(2)}
                </span>
              </div>

              {/* Damage Protection Add-on */}
              <div className="pt-3 border-t border-[#e4e2dd] dark:border-zinc-800">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <label className="font-semibold text-xs text-[#171919] dark:text-white flex items-center gap-1.5 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={damageProtection}
                        onChange={(e) => setDamageProtection(e.target.checked)}
                        className="rounded border-[#e4e2dd] text-[#10B981] focus:ring-[#10B981]"
                      />
                      Damage Protection Plan
                    </label>
                    <p className="text-[10px] text-zinc-400 mt-0.5 ml-5">
                      Covers accidental spills, scratches, and pet wear.
                    </p>
                  </div>
                  <span className="font-semibold text-[#171919] dark:text-white">+$8.00/mo</span>
                </div>
              </div>

              {/* Coupon Discount */}
              {couponCode && (
                <div className="flex justify-between items-center text-[#10B981] font-semibold pt-2 border-t border-[#e4e2dd] dark:border-zinc-800">
                  <span className="flex items-center gap-1">
                    <Tag className="w-3 h-3" /> Coupon ({couponCode})
                  </span>
                  <span>-${couponDiscount.toFixed(2)}/mo</span>
                </div>
              )}
            </div>

            {/* Coupon Code Input */}
            <div className="pt-2">
              {couponCode ? (
                <div className="flex items-center justify-between p-2.5 rounded-xl bg-[#d4e8ce]/40 dark:bg-emerald-950 text-xs font-semibold text-[#047857] dark:text-[#10B981]">
                  <span>Applied Coupon: {couponCode}</span>
                  <button onClick={removeCoupon} className="p-1 hover:text-rose-600">
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <form onSubmit={handleApplyCouponSubmit} className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Coupon code (e.g. NORDIC20)"
                    value={inputCoupon}
                    onChange={(e) => setInputCoupon(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-[#e4e2dd] dark:border-zinc-700 bg-transparent outline-none focus:border-[#10B981]"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 bg-[#171919] dark:bg-zinc-800 text-white text-xs font-bold rounded-xl shrink-0 hover:bg-[#10B981] transition"
                  >
                    Apply
                  </button>
                </form>
              )}
            </div>

            {/* Total Due */}
            <div className="pt-4 border-t border-[#e4e2dd] dark:border-zinc-800 flex justify-between items-end">
              <div>
                <span className="text-xs uppercase font-bold text-zinc-400 block">
                  Total Monthly Recurring
                </span>
                <span className="text-2xl font-bold font-serif-heading text-[#171919] dark:text-white">
                  ${totalMonthly.toFixed(2)}
                </span>
                <span className="text-xs text-zinc-400"> / month</span>
              </div>
              <p className="text-[10px] text-zinc-400 text-right">
                Includes taxes & free maintenance
              </p>
            </div>

            <button
              onClick={handleProceedCheckout}
              className="w-full py-4 rounded-xl bg-[#10B981] text-white font-bold text-xs uppercase tracking-wider shadow-lg hover:bg-[#059669] transition active:scale-95 flex items-center justify-center gap-2"
            >
              Proceed to Checkout <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Checkout Modal Flow */}
      {isCheckingOut && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
          <div className="relative w-full max-w-xl bg-[#fbf9f4] dark:bg-[#181b1b] rounded-3xl shadow-2xl border border-[#e4e2dd] dark:border-zinc-800 p-6 sm:p-8 max-h-[90vh] overflow-y-auto space-y-6">
            <button
              onClick={() => setIsCheckingOut(false)}
              className="absolute top-5 right-5 p-2 rounded-full text-zinc-400 hover:text-zinc-700"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="font-serif-heading font-bold text-2xl text-[#171919] dark:text-white">
              Complete Your Rental Agreement
            </h3>

            {/* Address Selection */}
            <div className="space-y-3">
              <label className="text-xs font-bold uppercase tracking-wider text-zinc-500 block">
                Delivery Address
              </label>
              <div className="space-y-2">
                {user?.addresses.map((addr) => (
                  <div
                    key={addr.id}
                    onClick={() => setSelectedAddressId(addr.id)}
                    className={`p-3.5 rounded-2xl border-2 cursor-pointer transition ${
                      selectedAddressId === addr.id
                        ? 'border-[#10B981] bg-[#10B981]/5 dark:bg-emerald-950/20'
                        : 'border-[#e4e2dd] dark:border-zinc-800 bg-white dark:bg-zinc-900'
                    }`}
                  >
                    <p className="text-xs font-bold text-[#171919] dark:text-white">{addr.title}</p>
                    <p className="text-xs text-zinc-500">
                      {addr.fullName} • {addr.street}, {addr.city} ({addr.zipCode})
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Payment Method Selector */}
            <div className="space-y-3">
              <label className="text-xs font-bold uppercase tracking-wider text-zinc-500 block">
                Payment Method
              </label>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { id: 'card', name: 'Credit Card', icon: CreditCard },
                  { id: 'apple', name: 'Apple Pay', icon: Sparkles },
                  { id: 'klarna', name: 'Klarna', icon: Building }
                ].map((pm) => {
                  const Icon = pm.icon;
                  const isSelected = paymentMethod === pm.id;
                  return (
                    <button
                      key={pm.id}
                      type="button"
                      onClick={() => setPaymentMethod(pm.id as any)}
                      className={`p-3 rounded-xl border-2 flex flex-col items-center justify-center gap-1 text-xs font-semibold transition ${
                        isSelected
                          ? 'border-[#10B981] bg-[#10B981]/10 text-[#047857] dark:text-[#10B981]'
                          : 'border-[#e4e2dd] dark:border-zinc-800 text-zinc-600 dark:text-zinc-300'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      {pm.name}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Terms Agreement Checkbox */}
            <div className="p-4 rounded-2xl bg-white dark:bg-zinc-900 border border-[#e4e2dd] dark:border-zinc-800 space-y-2">
              <label className="flex items-start gap-2.5 text-xs text-zinc-600 dark:text-zinc-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={agreedTerms}
                  onChange={(e) => setAgreedTerms(e.target.checked)}
                  className="mt-0.5 rounded border-[#e4e2dd] text-[#10B981] focus:ring-[#10B981]"
                />
                <span>
                  I agree to the Nordic Rent Subscription Terms. Free white-glove delivery, zero maintenance fees, and flexible hassle-free returns.
                </span>
              </label>
            </div>

            <button
              onClick={handleFinalPlaceOrder}
              className="w-full py-4 rounded-2xl bg-[#10B981] text-white font-bold text-sm uppercase tracking-wider shadow-xl hover:bg-[#059669] transition active:scale-95"
            >
              Place Order (${totalMonthly.toFixed(2)}/mo)
            </button>
          </div>
        </div>
      )}

      {/* Order Success Confetti Modal */}
      {orderSuccessModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md animate-fade-in">
          <div className="w-full max-w-md bg-white dark:bg-[#181b1b] rounded-3xl p-8 text-center space-y-6 shadow-2xl border border-[#e4e2dd] dark:border-zinc-800">
            <div className="w-20 h-20 rounded-full bg-[#10B981]/10 text-[#10B981] flex items-center justify-center mx-auto animate-bounce">
              <CheckCircle className="w-10 h-10" />
            </div>

            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#10B981]">
                Order Confirmed
              </span>
              <h2 className="font-serif-heading font-bold text-2xl text-[#171919] dark:text-white mt-1">
                Your Dream Furniture is on Its Way!
              </h2>
              <p className="text-xs text-zinc-500 mt-2">
                Order ID <span className="font-bold text-[#171919] dark:text-white">{orderSuccessModal.id}</span>. We have scheduled white-glove delivery to {orderSuccessModal.deliveryAddress}.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-[#f0eee9] dark:bg-zinc-900 text-left space-y-2 text-xs">
              <div className="flex justify-between font-semibold">
                <span>Monthly Total:</span>
                <span className="text-[#10B981]">${orderSuccessModal.monthlyTotal.toFixed(2)}/mo</span>
              </div>
              <div className="flex justify-between text-zinc-500">
                <span>First Delivery:</span>
                <span>Tuesday, Jul 28</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-2">
              <button
                onClick={() => {
                  setOrderSuccessModal(null);
                  navigate('/dashboard');
                }}
                className="py-3 rounded-xl bg-[#10B981] text-white font-bold text-xs uppercase tracking-wider shadow-md hover:bg-[#059669] transition"
              >
                Go to Dashboard
              </button>
              <button
                onClick={() => {
                  setOrderSuccessModal(null);
                  navigate('/products');
                }}
                className="py-3 rounded-xl border border-zinc-300 dark:border-zinc-700 text-xs font-bold text-[#171919] dark:text-white hover:bg-[#f0eee9] transition"
              >
                Browse More
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
