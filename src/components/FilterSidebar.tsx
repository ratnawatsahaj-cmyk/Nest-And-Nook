import React from 'react';
import { FilterState } from '../types';
import { categories } from '../data/categories';
import { RotateCcw, SlidersHorizontal, Star } from 'lucide-react';

interface FilterSidebarProps {
  filters: FilterState;
  onChange: (newFilters: FilterState) => void;
  onReset: () => void;
}

const materialsList = ['Oak Wood', 'Velvet', 'Steel & Pine', 'Mesh', 'Linen', 'Marble'];
const colorsList = ['Cream', 'Forest Green', 'Natural Wood', 'Charcoal', 'Walnut'];
const brandsList = ['NordicStudio', 'UrbanLiving', 'ScandiCraft', 'IKEA Select'];

export const FilterSidebar: React.FC<FilterSidebarProps> = ({ filters, onChange, onReset }) => {
  const handleCategoryChange = (slug: string) => {
    onChange({ ...filters, category: filters.category === slug ? '' : slug });
  };

  const handlePriceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange({ ...filters, maxPrice: Number(e.target.value) });
  };

  const handleCheckboxToggle = (field: 'material' | 'color' | 'brand', value: string) => {
    const list = filters[field];
    const exists = list.includes(value);
    const updated = exists ? list.filter((item) => item !== value) : [...list, value];
    onChange({ ...filters, [field]: updated });
  };

  const handleRatingChange = (minRating: number) => {
    onChange({ ...filters, minRating: filters.minRating === minRating ? 0 : minRating });
  };

  return (
    <div className="bg-white dark:bg-[#181b1b] rounded-2xl border border-[#e4e2dd] dark:border-zinc-800 p-6 shadow-sm space-y-6 sticky top-24">
      {/* Header */}
      <div className="flex items-center justify-between pb-4 border-b border-[#e4e2dd] dark:border-zinc-800">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="w-4 h-4 text-[#10B981]" />
          <h3 className="font-serif-heading font-bold text-base text-[#171919] dark:text-white">
            Filter Rentals
          </h3>
        </div>
        <button
          onClick={onReset}
          className="flex items-center gap-1 text-xs font-semibold text-zinc-400 hover:text-[#10B981] transition"
        >
          <RotateCcw className="w-3.5 h-3.5" /> Reset
        </button>
      </div>

      {/* Category Filter */}
      <div>
        <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-500 mb-3">
          Category
        </h4>
        <div className="space-y-1.5 max-h-48 overflow-y-auto no-scrollbar pr-1">
          <button
            onClick={() => handleCategoryChange('')}
            className={`w-full text-left px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
              filters.category === ''
                ? 'bg-[#10B981] text-white'
                : 'text-zinc-600 dark:text-zinc-300 hover:bg-[#f0eee9] dark:hover:bg-zinc-800'
            }`}
          >
            All Categories
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => handleCategoryChange(cat.slug)}
              className={`w-full flex items-center justify-between px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                filters.category === cat.slug
                  ? 'bg-[#10B981] text-white'
                  : 'text-zinc-600 dark:text-zinc-300 hover:bg-[#f0eee9] dark:hover:bg-zinc-800'
              }`}
            >
              <span>{cat.name}</span>
              <span
                className={`text-[10px] ${
                  filters.category === cat.slug ? 'text-white' : 'text-zinc-400'
                }`}
              >
                {cat.productCount}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div>
        <div className="flex justify-between items-center mb-2">
          <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-500">
            Max Rent / Month
          </h4>
          <span className="text-xs font-bold text-[#10B981]">${filters.maxPrice}/mo</span>
        </div>
        <input
          type="range"
          min="10"
          max="100"
          step="5"
          value={filters.maxPrice}
          onChange={handlePriceChange}
          className="w-full accent-[#10B981] cursor-pointer"
        />
        <div className="flex justify-between text-[10px] text-zinc-400 mt-1">
          <span>$10/mo</span>
          <span>$100/mo</span>
        </div>
      </div>

      {/* Material */}
      <div>
        <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-500 mb-2.5">
          Material
        </h4>
        <div className="space-y-1.5">
          {materialsList.map((mat) => {
            const isChecked = filters.material.includes(mat);
            return (
              <label
                key={mat}
                className="flex items-center gap-2 text-xs text-zinc-700 dark:text-zinc-300 cursor-pointer hover:text-[#10B981]"
              >
                <input
                  type="checkbox"
                  checked={isChecked}
                  onChange={() => handleCheckboxToggle('material', mat)}
                  className="rounded border-[#e4e2dd] text-[#10B981] focus:ring-[#10B981]"
                />
                {mat}
              </label>
            );
          })}
        </div>
      </div>

      {/* Color */}
      <div>
        <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-500 mb-2.5">
          Color
        </h4>
        <div className="space-y-1.5">
          {colorsList.map((col) => {
            const isChecked = filters.color.includes(col);
            return (
              <label
                key={col}
                className="flex items-center gap-2 text-xs text-zinc-700 dark:text-zinc-300 cursor-pointer hover:text-[#10B981]"
              >
                <input
                  type="checkbox"
                  checked={isChecked}
                  onChange={() => handleCheckboxToggle('color', col)}
                  className="rounded border-[#e4e2dd] text-[#10B981] focus:ring-[#10B981]"
                />
                {col}
              </label>
            );
          })}
        </div>
      </div>

      {/* Brand */}
      <div>
        <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-500 mb-2.5">
          Brand
        </h4>
        <div className="space-y-1.5">
          {brandsList.map((b) => {
            const isChecked = filters.brand.includes(b);
            return (
              <label
                key={b}
                className="flex items-center gap-2 text-xs text-zinc-700 dark:text-zinc-300 cursor-pointer hover:text-[#10B981]"
              >
                <input
                  type="checkbox"
                  checked={isChecked}
                  onChange={() => handleCheckboxToggle('brand', b)}
                  className="rounded border-[#e4e2dd] text-[#10B981] focus:ring-[#10B981]"
                />
                {b}
              </label>
            );
          })}
        </div>
      </div>

      {/* Minimum Rating */}
      <div>
        <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-500 mb-2.5">
          Minimum Rating
        </h4>
        <div className="flex gap-2">
          {[4.5, 4.0].map((rate) => (
            <button
              key={rate}
              onClick={() => handleRatingChange(rate)}
              className={`flex-1 flex items-center justify-center gap-1 py-1.5 rounded-lg text-xs font-semibold border transition ${
                filters.minRating === rate
                  ? 'bg-[#10B981] text-white border-[#10B981]'
                  : 'border-[#e4e2dd] dark:border-zinc-700 text-zinc-700 dark:text-zinc-300 hover:bg-[#f0eee9]'
              }`}
            >
              <Star className="w-3 h-3 fill-current" /> {rate}+
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
