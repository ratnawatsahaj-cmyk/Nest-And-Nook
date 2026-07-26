import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { products } from '../data/products';
import { useApp } from '../context/AppContext';
import { Breadcrumb } from '../components/Breadcrumb';
import { ReviewCard } from '../components/ReviewCard';
import { ProductCard } from '../components/ProductCard';
import {
  Star,
  Heart,
  Truck,
  ShieldCheck,
  Calendar,
  CheckCircle,
  Plus,
  Minus,
  Sparkles,
  Ruler,
  Maximize2,
  X
} from 'lucide-react';

export const ProductDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addToCart, toggleWishlist, isInWishlist, showToast } = useApp();

  const product = products.find((p) => p.id === id) || products[0];

  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [selectedPlanMonths, setSelectedPlanMonths] = useState(12);
  const [quantity, setQuantity] = useState(1);
  const [zipCode, setZipCode] = useState('');
  const [deliveryEstimate, setDeliveryEstimate] = useState<string | null>(null);
  const [imageZoomModal, setImageZoomModal] = useState(false);
  const [activeTab, setActiveTab] = useState<'overview' | 'features' | 'reviews'>('overview');

  const isSaved = isInWishlist(product.id);

  // Selected plan calculation
  const currentPlan =
    product.rentalPlans.find((p) => p.months === selectedPlanMonths) ||
    product.rentalPlans[0];

  const handleAddToCart = () => {
    addToCart(product, selectedPlanMonths, quantity);
  };

  const handleRentNow = () => {
    addToCart(product, selectedPlanMonths, quantity);
    navigate('/cart');
  };

  const handleCheckDelivery = (e: React.FormEvent) => {
    e.preventDefault();
    if (!zipCode.trim()) return;
    setDeliveryEstimate('Free White Glove Delivery available by Tuesday, Jul 28!');
  };

  const similarProducts = products
    .filter((p) => p.categorySlug === product.categorySlug && p.id !== product.id)
    .slice(0, 3);

  return (
    <div className="space-y-12 pb-20">
      <Breadcrumb
        items={[
          { label: 'Products', path: '/products' },
          { label: product.category, path: `/products?category=${product.categorySlug}` },
          { label: product.name }
        ]}
      />

      {/* Main Top Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left: Gallery */}
        <div className="lg:col-span-7 space-y-4">
          <div className="relative aspect-[4/3] rounded-3xl overflow-hidden bg-[#f0eee9] dark:bg-zinc-900 border border-[#e4e2dd] dark:border-zinc-800 shadow-sm group">
            <img
              src={product.images[selectedImageIndex] || product.image}
              alt={product.name}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />

            <button
              onClick={() => setImageZoomModal(true)}
              className="absolute bottom-4 right-4 p-2.5 rounded-full bg-white/80 dark:bg-zinc-900/80 backdrop-blur-md text-zinc-800 dark:text-zinc-200 hover:bg-white transition shadow-md"
              title="Expand View"
            >
              <Maximize2 className="w-4 h-4" />
            </button>

            <button
              onClick={() => toggleWishlist(product.id)}
              className={`absolute top-4 right-4 w-10 h-10 rounded-full flex items-center justify-center backdrop-blur-md shadow-md transition ${
                isSaved
                  ? 'bg-rose-500 text-white'
                  : 'bg-white/80 dark:bg-zinc-900/80 text-zinc-700 dark:text-zinc-200 hover:bg-white hover:text-rose-500'
              }`}
            >
              <Heart className={`w-5 h-5 ${isSaved ? 'fill-current' : ''}`} />
            </button>
          </div>

          {/* Thumbnails */}
          {product.images.length > 1 && (
            <div className="flex gap-3 overflow-x-auto no-scrollbar py-1">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImageIndex(idx)}
                  className={`relative w-20 h-20 rounded-xl overflow-hidden border-2 transition shrink-0 ${
                    selectedImageIndex === idx
                      ? 'border-[#10B981] shadow-md scale-105'
                      : 'border-transparent opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right: Info & Pricing */}
        <div className="lg:col-span-5 space-y-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-[#047857] dark:text-[#10B981] bg-[#d4e8ce]/40 dark:bg-emerald-950 px-2.5 py-1 rounded-md">
                {product.category}
              </span>
              <span className="text-xs text-zinc-400">• {product.brand}</span>
            </div>

            <h1 className="font-serif-heading font-bold text-3xl sm:text-4xl text-[#171919] dark:text-white mb-2">
              {product.name}
            </h1>

            {/* Rating & Stock */}
            <div className="flex items-center gap-4 text-xs">
              <div className="flex items-center gap-1 text-amber-500 font-semibold">
                <Star className="w-4 h-4 fill-current" />
                <span>{product.rating.toFixed(1)}</span>
                <span className="text-zinc-400 font-normal">({product.reviewCount} reviews)</span>
              </div>
              <span className="text-emerald-600 dark:text-emerald-400 font-semibold flex items-center gap-1">
                <CheckCircle className="w-3.5 h-3.5" /> In Stock & Free Delivery
              </span>
            </div>
          </div>

          {/* Rental Terms Options (Bento Grid) */}
          <div className="space-y-3">
            <label className="text-xs font-bold uppercase tracking-wider text-zinc-500 block">
              Choose Your Rental Tenure
            </label>
            <div className="grid grid-cols-2 gap-3">
              {product.rentalPlans.map((plan) => {
                const isSelected = selectedPlanMonths === plan.months;
                return (
                  <div
                    key={plan.months}
                    onClick={() => setSelectedPlanMonths(plan.months)}
                    className={`relative p-4 rounded-2xl border-2 cursor-pointer transition ${
                      isSelected
                        ? 'border-[#10B981] bg-[#10B981]/5 dark:bg-emerald-950/20 shadow-md'
                        : 'border-[#e4e2dd] dark:border-zinc-800 bg-white dark:bg-[#181b1b] hover:border-zinc-400'
                    }`}
                  >
                    {plan.isBestValue && (
                      <span className="absolute -top-2.5 right-3 bg-[#10B981] text-white text-[9px] font-bold uppercase tracking-widest px-2 py-0.5 rounded shadow-sm">
                        Best Value
                      </span>
                    )}
                    <span className="text-xs font-bold text-zinc-500 uppercase tracking-wider block">
                      {plan.label}
                    </span>
                    <div className="mt-1 flex items-baseline gap-1">
                      <span className="text-xl font-bold text-[#171919] dark:text-white">
                        ${plan.monthlyRate}
                      </span>
                      <span className="text-xs text-zinc-400">/mo</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Quantity & Deposit Breakdown */}
          <div className="p-4 rounded-2xl bg-[#f0eee9]/60 dark:bg-zinc-900 border border-[#e4e2dd] dark:border-zinc-800 space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-xs font-semibold text-[#171919] dark:text-white block">
                  Refundable Security Deposit
                </span>
                <span className="text-[11px] text-zinc-500">Returned 100% upon rental end</span>
              </div>
              <span className="text-base font-bold text-[#10B981]">${product.deposit * quantity}</span>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-[#e4e2dd] dark:border-zinc-800">
              <span className="text-xs font-semibold text-zinc-600 dark:text-zinc-300">Quantity</span>
              <div className="flex items-center border border-[#e4e2dd] dark:border-zinc-700 rounded-xl overflow-hidden bg-white dark:bg-zinc-800">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="p-1.5 text-zinc-600 dark:text-zinc-300 hover:bg-[#e4e2dd] transition"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="px-3 text-xs font-bold text-[#171919] dark:text-white">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="p-1.5 text-zinc-600 dark:text-zinc-300 hover:bg-[#e4e2dd] transition"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="grid grid-cols-2 gap-3 pt-2">
            <button
              onClick={handleAddToCart}
              className="py-3.5 rounded-xl border-2 border-[#171919] dark:border-white text-[#171919] dark:text-white font-bold text-xs uppercase tracking-wider hover:bg-[#10B981] hover:border-[#10B981] hover:text-white transition active:scale-95 shadow-sm"
            >
              Add to Cart
            </button>
            <button
              onClick={handleRentNow}
              className="py-3.5 rounded-xl bg-[#10B981] text-white font-bold text-xs uppercase tracking-wider hover:bg-[#059669] transition active:scale-95 shadow-md"
            >
              Rent Now
            </button>
          </div>

          {/* Delivery Zip Check */}
          <form onSubmit={handleCheckDelivery} className="p-4 rounded-2xl bg-white dark:bg-[#181b1b] border border-[#e4e2dd] dark:border-zinc-800 space-y-2">
            <span className="text-xs font-bold text-[#171919] dark:text-white flex items-center gap-1.5">
              <Truck className="w-4 h-4 text-[#10B981]" /> Check Estimated Delivery Date
            </span>
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Enter Zip Code (e.g. 111 35)"
                value={zipCode}
                onChange={(e) => setZipCode(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-xl border border-[#e4e2dd] dark:border-zinc-700 bg-transparent outline-none focus:border-[#10B981]"
              />
              <button
                type="submit"
                className="px-4 py-2 bg-[#171919] dark:bg-white text-white dark:text-[#171919] text-xs font-bold rounded-xl shrink-0"
              >
                Check
              </button>
            </div>
            {deliveryEstimate && (
              <p className="text-xs text-[#047857] dark:text-[#10B981] font-semibold pt-1 animate-fade-in">
                ✓ {deliveryEstimate}
              </p>
            )}
          </form>
        </div>
      </div>

      {/* Tabs: Description, Features, Reviews */}
      <div className="bg-white dark:bg-[#181b1b] rounded-3xl p-6 sm:p-8 border border-[#e4e2dd] dark:border-zinc-800 shadow-sm space-y-6">
        <div className="flex border-b border-[#e4e2dd] dark:border-zinc-800 gap-8">
          {(['overview', 'features', 'reviews'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`pb-3 text-xs font-bold uppercase tracking-wider relative transition ${
                activeTab === tab
                  ? 'text-[#10B981]'
                  : 'text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200'
              }`}
            >
              {tab === 'overview' && 'Overview & Styling'}
              {tab === 'features' && 'Specs & Dimensions'}
              {tab === 'reviews' && `Customer Reviews (${product.reviews.length})`}
              {activeTab === tab && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#10B981] rounded-full" />
              )}
            </button>
          ))}
        </div>

        {activeTab === 'overview' && (
          <div className="space-y-4 max-w-3xl">
            <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed font-sans-body">
              {product.description}
            </p>
            {product.stylingTips && (
              <div className="p-4 rounded-2xl bg-[#d4e8ce]/30 dark:bg-emerald-950/30 border border-[#d4e8ce] dark:border-emerald-900/50 space-y-1">
                <span className="text-xs font-bold uppercase tracking-wider text-[#047857] dark:text-[#10B981] flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5" /> Styling Tip from Nordic Studio
                </span>
                <p className="text-xs text-zinc-700 dark:text-zinc-300">{product.stylingTips}</p>
              </div>
            )}
          </div>
        )}

        {activeTab === 'features' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-400 mb-3 flex items-center gap-1.5">
                <Ruler className="w-4 h-4 text-[#10B981]" /> Product Dimensions
              </h4>
              <p className="text-sm font-semibold text-[#171919] dark:text-white bg-[#f0eee9] dark:bg-zinc-900 p-3 rounded-xl border border-[#e4e2dd] dark:border-zinc-800">
                {product.dimensions}
              </p>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-400 mb-3">
                Key Features
              </h4>
              <ul className="space-y-2">
                {product.features.map((feat, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-xs text-zinc-600 dark:text-zinc-300">
                    <CheckCircle className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {activeTab === 'reviews' && (
          <div className="space-y-6">
            {product.reviews.length === 0 ? (
              <p className="text-xs text-zinc-500 py-4">Be the first tenant to leave a review for this piece!</p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {product.reviews.map((rev) => (
                  <ReviewCard key={rev.id} review={rev} />
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Similar Products */}
      {similarProducts.length > 0 && (
        <div className="space-y-6 pt-6">
          <h2 className="font-serif-heading font-bold text-2xl text-[#171919] dark:text-white">
            Complete the Look (Similar Pieces)
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {similarProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      )}

      {/* Image Zoom Modal */}
      {imageZoomModal && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setImageZoomModal(false)}
        >
          <button
            onClick={() => setImageZoomModal(false)}
            className="absolute top-6 right-6 p-2 rounded-full bg-white/20 text-white hover:bg-white/40"
          >
            <X className="w-6 h-6" />
          </button>
          <img
            src={product.images[selectedImageIndex] || product.image}
            alt={product.name}
            className="max-w-full max-h-[85vh] rounded-2xl object-contain shadow-2xl"
          />
        </div>
      )}
    </div>
  );
};
