import React from 'react';
import { Category } from '../types';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

interface CategoryCardProps {
  category: Category;
}

export const CategoryCard: React.FC<CategoryCardProps> = ({ category }) => {
  return (
    <Link
      to={`/products?category=${category.slug}`}
      className="group relative flex flex-col rounded-2xl overflow-hidden bg-[#f0eee9] dark:bg-zinc-900 border border-[#e4e2dd] dark:border-zinc-800 shadow-sm hover:shadow-xl transition-all duration-300"
    >
      <div className="aspect-[4/3] w-full overflow-hidden relative">
        <img
          src={category.image}
          alt={category.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

        {/* Floating Count Tag */}
        <div className="absolute top-3 right-3 bg-white/80 dark:bg-zinc-900/80 backdrop-blur-md px-2.5 py-1 rounded-full text-[11px] font-bold text-zinc-800 dark:text-zinc-200">
          {category.productCount} Items
        </div>

        {/* Text Content overlay */}
        <div className="absolute bottom-4 left-4 right-4 text-white flex items-end justify-between">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#10B981]">
              {category.tagline}
            </span>
            <h3 className="font-serif-heading font-bold text-xl leading-tight">
              {category.name}
            </h3>
          </div>
          <div className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white group-hover:bg-[#10B981] group-hover:scale-110 transition">
            <ArrowUpRight className="w-4 h-4" />
          </div>
        </div>
      </div>
    </Link>
  );
};
