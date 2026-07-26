import React from 'react';
import { Product } from '../types';
import { useApp } from '../context/AppContext';
import { Heart, Star, ShoppingBag, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { toggleWishlist, isInWishlist, addToCart } = useApp();
  const navigate = useNavigate();
  const isSaved = isInWishlist(product.id);

  const handleCardClick = () => {
    navigate(`/products/${product.id}`);
  };

  const handleRentNow = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart(product, 12, 1);
    navigate('/cart');
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart(product, 12, 1);
  };

  return (
    <div
      onClick={handleCardClick}
      className="group relative flex flex-col bg-white dark:bg-[#181b1b] rounded-2xl border border-[#e4e2dd] dark:border-zinc-800 shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-xl transition-all duration-300 overflow-hidden cursor-pointer hover:-translate-y-1"
    >
      {/* Top Image Container */}
      <div className="relative aspect-[4/3] sm:aspect-square overflow-hidden bg-[#f0eee9] dark:bg-zinc-900">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          loading="lazy"
        />

        {/* Badges Overlay */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 items-start">
          {product.discountBadge && (
            <span className="bg-[#10B981] text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md shadow-sm">
              {product.discountBadge}
            </span>
          )}
          {product.isNew && (
            <span className="bg-[#171919] dark:bg-white text-white dark:text-[#171919] text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md shadow-sm">
              New Arrival
            </span>
          )}
        </div>

        {/* Wishlist Heart Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            toggleWishlist(product.id);
          }}
          className={`absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center backdrop-blur-md transition-all shadow-md ${
            isSaved
              ? 'bg-rose-500 text-white'
              : 'bg-white/80 dark:bg-zinc-900/80 text-zinc-700 dark:text-zinc-200 hover:bg-white hover:text-rose-500'
          }`}
          title={isSaved ? 'Remove from Wishlist' : 'Add to Wishlist'}
        >
          <Heart className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
        </button>
      </div>

      {/* Details Area */}
      <div className="p-5 flex flex-col flex-grow justify-between">
        <div>
          {/* Category & Rating */}
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#047857] dark:text-[#10B981] bg-[#d4e8ce]/40 dark:bg-emerald-950/60 px-2 py-0.5 rounded">
              {product.category}
            </span>
            <div className="flex items-center gap-1 text-amber-500 text-xs font-semibold">
              <Star className="w-3.5 h-3.5 fill-current" />
              <span>{product.rating.toFixed(1)}</span>
              <span className="text-zinc-400 font-normal text-[10px]">({product.reviewCount})</span>
            </div>
          </div>

          {/* Product Title */}
          <h3 className="font-serif-heading font-semibold text-base text-[#171919] dark:text-[#f2f1ec] line-clamp-1 group-hover:text-[#10B981] transition-colors mb-1">
            {product.name}
          </h3>

          <p className="text-xs text-zinc-500 dark:text-zinc-400 line-clamp-1 mb-3">
            {product.material} • {product.color}
          </p>
        </div>

        {/* Price & Action Buttons */}
        <div>
          <div className="flex items-baseline gap-2 mb-4 pt-2 border-t border-[#e4e2dd]/60 dark:border-zinc-800">
            <span className="text-lg font-bold text-[#171919] dark:text-white">
              ${product.monthlyRent}
            </span>
            <span className="text-xs font-medium text-zinc-500">/mo</span>
            {product.originalRent > product.monthlyRent && (
              <span className="text-xs text-zinc-400 line-through ml-auto">
                ${product.originalRent}/mo
              </span>
            )}
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={handleAddToCart}
              className="flex items-center justify-center gap-1 py-2 px-3 rounded-xl border border-[#e4e2dd] dark:border-zinc-700 text-xs font-semibold text-[#171919] dark:text-[#f2f1ec] hover:bg-[#f0eee9] dark:hover:bg-zinc-800 transition active:scale-95"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              Add
            </button>
            <button
              onClick={handleRentNow}
              className="flex items-center justify-center gap-1 py-2 px-3 rounded-xl bg-[#10B981] text-white text-xs font-semibold hover:bg-[#059669] transition shadow-sm active:scale-95"
            >
              Rent Now <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
