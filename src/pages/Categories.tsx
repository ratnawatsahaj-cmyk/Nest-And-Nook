import React from 'react';
import { categories } from '../data/categories';
import { CategoryCard } from '../components/CategoryCard';
import { Breadcrumb } from '../components/Breadcrumb';

export const Categories: React.FC = () => {
  return (
    <div className="space-y-8 pb-16">
      <Breadcrumb items={[{ label: 'Furniture Categories' }]} />

      <div className="max-w-2xl space-y-2">
        <span className="text-xs font-bold uppercase tracking-wider text-[#10B981]">
          Tailored Spaces
        </span>
        <h1 className="font-serif-heading font-bold text-3xl sm:text-4xl text-[#171919] dark:text-white">
          Explore All Furniture Categories
        </h1>
        <p className="text-xs sm:text-sm text-zinc-500 leading-relaxed">
          From plush modular sofas to ergonomic home office setups, discover sustainable rental pieces crafted for every corner of your sanctuary.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map((cat) => (
          <CategoryCard key={cat.id} category={cat} />
        ))}
      </div>
    </div>
  );
};
