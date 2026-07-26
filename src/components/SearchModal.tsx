import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { products } from '../data/products';
import { Search, X, ArrowRight, Tag } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const SearchModal: React.FC = () => {
  const { searchModalOpen, setSearchModalOpen } = useApp();
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  if (!searchModalOpen) return null;

  const popularSearches = ['Velvet Sofa', 'Oak Dining Table', 'Office Chair', 'Rug', 'Platform Bed'];

  const filteredProducts = query.trim()
    ? products.filter(
        (p) =>
          p.name.toLowerCase().includes(query.toLowerCase()) ||
          p.category.toLowerCase().includes(query.toLowerCase()) ||
          p.material.toLowerCase().includes(query.toLowerCase()) ||
          p.color.toLowerCase().includes(query.toLowerCase())
      )
    : [];

  const handleSelectProduct = (productId: string) => {
    setSearchModalOpen(false);
    setQuery('');
    navigate(`/products/${productId}`);
  };

  const handleSearchCategory = (term: string) => {
    setSearchModalOpen(false);
    setQuery('');
    navigate(`/products?search=${encodeURIComponent(term)}`);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 px-4 bg-black/50 backdrop-blur-sm animate-fade-in">
      <div
        className="w-full max-w-2xl bg-[#fbf9f4] dark:bg-[#181b1b] rounded-2xl shadow-2xl overflow-hidden border border-[#e4e2dd] dark:border-zinc-800"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Input Header */}
        <div className="p-4 border-b border-[#e4e2dd] dark:border-zinc-800 flex items-center gap-3">
          <Search className="w-5 h-5 text-[#10B981] shrink-0" />
          <input
            type="text"
            placeholder="Search furniture by name, material, category (e.g. Oak, Sofa)..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoFocus
            className="w-full bg-transparent border-none outline-none text-[#1b1c19] dark:text-[#f2f1ec] placeholder:text-zinc-400 text-base font-sans-body"
          />
          {query && (
            <button onClick={() => setQuery('')} className="p-1 text-zinc-400 hover:text-zinc-600">
              <X className="w-4 h-4" />
            </button>
          )}
          <button
            onClick={() => setSearchModalOpen(false)}
            className="px-3 py-1 text-xs font-semibold uppercase tracking-wider bg-zinc-200 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 rounded-lg hover:bg-zinc-300 transition"
          >
            Esc
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 max-h-[70vh] overflow-y-auto">
          {!query.trim() && (
            <div>
              <p className="text-xs uppercase font-semibold text-zinc-400 tracking-wider mb-3">
                Popular Searches
              </p>
              <div className="flex flex-wrap gap-2">
                {popularSearches.map((term) => (
                  <button
                    key={term}
                    onClick={() => handleSearchCategory(term)}
                    className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#f0eee9] dark:bg-zinc-800 text-zinc-700 dark:text-zinc-200 text-xs font-medium hover:bg-[#10B981]/10 hover:text-[#047857] dark:hover:text-[#10B981] transition"
                  >
                    <Tag className="w-3 h-3 text-[#10B981]" />
                    {term}
                  </button>
                ))}
              </div>
            </div>
          )}

          {query.trim() && (
            <div>
              <p className="text-xs uppercase font-semibold text-zinc-400 tracking-wider mb-3">
                Results ({filteredProducts.length})
              </p>
              {filteredProducts.length === 0 ? (
                <div className="text-center py-8 text-zinc-500 text-sm">
                  No furniture found matching "{query}". Try searching "Sofa", "Oak", or "Chair".
                </div>
              ) : (
                <div className="space-y-3">
                  {filteredProducts.map((product) => (
                    <div
                      key={product.id}
                      onClick={() => handleSelectProduct(product.id)}
                      className="flex items-center gap-4 p-2.5 rounded-xl hover:bg-[#f0eee9] dark:hover:bg-zinc-800 cursor-pointer transition group"
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-14 h-14 object-cover rounded-lg shrink-0"
                      />
                      <div className="flex-grow min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-[#d4e8ce] text-[#3a4b38] dark:bg-emerald-950 dark:text-emerald-300">
                            {product.category}
                          </span>
                          <span className="text-xs text-zinc-400">• {product.material}</span>
                        </div>
                        <h4 className="font-semibold text-sm text-[#1b1c19] dark:text-[#f2f1ec] truncate group-hover:text-[#10B981] transition">
                          {product.name}
                        </h4>
                      </div>
                      <div className="text-right shrink-0">
                        <p className="text-sm font-bold text-[#1b1c19] dark:text-[#f2f1ec]">
                          ${product.monthlyRent}
                          <span className="text-xs font-normal text-zinc-400">/mo</span>
                        </p>
                        <span className="inline-flex items-center text-xs text-[#10B981] font-medium group-hover:translate-x-1 transition">
                          View <ArrowRight className="w-3 h-3 ml-1" />
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
