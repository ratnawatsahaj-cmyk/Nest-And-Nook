import React from 'react';
import { CartItem as CartItemType } from '../types';
import { useApp } from '../context/AppContext';
import { Trash2, Plus, Minus, Calendar } from 'lucide-react';
import { Link } from 'react-router-dom';

interface CartItemProps {
  item: CartItemType;
}

export const CartItemComponent: React.FC<CartItemProps> = ({ item }) => {
  const { removeFromCart, updateCartQuantity, updateCartPlan } = useApp();
  const { product, selectedPlanMonths, monthlyPrice, quantity } = item;

  const availablePlans = product.rentalPlans || [
    { months: 12, monthlyRate: product.monthlyRent },
    { months: 6, monthlyRate: Math.round(product.monthlyRent * 1.2) },
    { months: 3, monthlyRate: Math.round(product.monthlyRent * 1.5) }
  ];

  return (
    <div className="bg-white dark:bg-[#181b1b] rounded-2xl border border-[#e4e2dd] dark:border-zinc-800 p-5 shadow-sm flex flex-col sm:flex-row gap-5 transition hover:shadow-md">
      {/* Product Image */}
      <Link to={`/products/${product.id}`} className="w-full sm:w-36 h-36 rounded-xl overflow-hidden bg-[#f0eee9] dark:bg-zinc-900 shrink-0">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover hover:scale-105 transition duration-500"
        />
      </Link>

      {/* Main Details */}
      <div className="flex-grow flex flex-col justify-between">
        <div>
          <div className="flex justify-between items-start gap-2">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#047857] bg-[#d4e8ce]/40 px-2 py-0.5 rounded">
                {product.category}
              </span>
              <Link to={`/products/${product.id}`} className="block font-serif-heading font-semibold text-lg text-[#171919] dark:text-[#f2f1ec] hover:text-[#10B981] transition mt-1">
                {product.name}
              </Link>
              <p className="text-xs text-zinc-500">{product.material} • {product.color}</p>
            </div>

            <button
              onClick={() => removeFromCart(product.id)}
              className="text-zinc-400 hover:text-rose-600 p-1.5 rounded-lg hover:bg-rose-50 dark:hover:bg-rose-950 transition"
              title="Remove from Cart"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>

          {/* Rental Tenure Select */}
          <div className="mt-3 flex items-center gap-2 text-xs text-zinc-600 dark:text-zinc-300">
            <Calendar className="w-3.5 h-3.5 text-[#10B981]" />
            <span className="font-medium">Rental Duration:</span>
            <select
              value={selectedPlanMonths}
              onChange={(e) => updateCartPlan(product.id, Number(e.target.value))}
              className="bg-[#f0eee9] dark:bg-zinc-800 border-none rounded-lg px-2.5 py-1 text-xs font-semibold text-[#171919] dark:text-white outline-none focus:ring-1 focus:ring-[#10B981]"
            >
              {availablePlans.map((plan) => (
                <option key={plan.months} value={plan.months}>
                  {plan.months} Months (${plan.monthlyRate}/mo)
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Footer: Quantity Controls & Price */}
        <div className="flex items-center justify-between pt-4 mt-3 border-t border-[#e4e2dd]/60 dark:border-zinc-800">
          <div className="flex items-center border border-[#e4e2dd] dark:border-zinc-700 rounded-xl overflow-hidden bg-[#f0eee9]/50 dark:bg-zinc-800/50">
            <button
              onClick={() => updateCartQuantity(product.id, quantity - 1)}
              className="p-1.5 text-zinc-600 dark:text-zinc-300 hover:bg-[#e4e2dd] dark:hover:bg-zinc-700 transition"
            >
              <Minus className="w-3.5 h-3.5" />
            </button>
            <span className="px-3 text-xs font-bold text-[#171919] dark:text-white">
              {quantity}
            </span>
            <button
              onClick={() => updateCartQuantity(product.id, quantity + 1)}
              className="p-1.5 text-zinc-600 dark:text-zinc-300 hover:bg-[#e4e2dd] dark:hover:bg-zinc-700 transition"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="text-right">
            <p className="text-base font-bold text-[#171919] dark:text-white">
              ${monthlyPrice * quantity}
              <span className="text-xs font-normal text-zinc-400">/mo</span>
            </p>
            <p className="text-[10px] text-zinc-400">
              Deposit: ${product.deposit * quantity} (refundable)
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
