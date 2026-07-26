import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { products } from '../data/products';
import { FilterState, Product } from '../types';
import { ProductGrid } from '../components/ProductGrid';
import { FilterSidebar } from '../components/FilterSidebar';
import { Breadcrumb } from '../components/Breadcrumb';
import { Pagination } from '../components/Pagination';
import { SlidersHorizontal, ArrowUpDown, Search, X } from 'lucide-react';

export const Products: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryParam = searchParams.get('category') || '';
  const searchParam = searchParams.get('search') || '';

  const initialFilters: FilterState = {
    category: categoryParam,
    maxPrice: 100,
    material: [],
    color: [],
    brand: [],
    minRating: 0,
    searchQuery: searchParam,
    sortBy: 'popular'
  };

  const [filters, setFilters] = useState<FilterState>(initialFilters);
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    setFilters((prev) => ({
      ...prev,
      category: categoryParam,
      searchQuery: searchParam
    }));
  }, [categoryParam, searchParam]);

  // Handle filter changes
  const handleFilterChange = (newFilters: FilterState) => {
    setIsLoading(true);
    setFilters(newFilters);
    setCurrentPage(1);

    // Sync URL search params
    const params: Record<string, string> = {};
    if (newFilters.category) params.category = newFilters.category;
    if (newFilters.searchQuery) params.search = newFilters.searchQuery;
    setSearchParams(params);

    setTimeout(() => setIsLoading(false), 200);
  };

  const handleResetFilters = () => {
    setFilters({
      category: '',
      maxPrice: 100,
      material: [],
      color: [],
      brand: [],
      minRating: 0,
      searchQuery: '',
      sortBy: 'popular'
    });
    setSearchParams({});
    setCurrentPage(1);
  };

  // Filter & Sort Logic
  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      // Category filter
      if (filters.category && p.categorySlug !== filters.category) return false;

      // Price filter
      if (p.monthlyRent > filters.maxPrice) return false;

      // Material filter
      if (filters.material.length > 0 && !filters.material.includes(p.material)) return false;

      // Color filter
      if (filters.color.length > 0 && !filters.color.includes(p.color)) return false;

      // Brand filter
      if (filters.brand.length > 0 && !filters.brand.includes(p.brand)) return false;

      // Rating filter
      if (filters.minRating > 0 && p.rating < filters.minRating) return false;

      // Search query
      if (filters.searchQuery) {
        const q = filters.searchQuery.toLowerCase();
        const matchesName = p.name.toLowerCase().includes(q);
        const matchesCategory = p.category.toLowerCase().includes(q);
        const matchesMaterial = p.material.toLowerCase().includes(q);
        if (!matchesName && !matchesCategory && !matchesMaterial) return false;
      }

      return true;
    }).sort((a, b) => {
      if (filters.sortBy === 'price-asc') return a.monthlyRent - b.monthlyRent;
      if (filters.sortBy === 'price-desc') return b.monthlyRent - a.monthlyRent;
      if (filters.sortBy === 'newest') return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0);
      return (b.isPopular ? 1 : 0) - (a.isPopular ? 1 : 0);
    });
  }, [filters]);

  // Pagination
  const pageSize = 6;
  const totalPages = Math.ceil(filteredProducts.length / pageSize);
  const paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  return (
    <div className="space-y-6 pb-16">
      <Breadcrumb items={[{ label: 'Furniture Products' }]} />

      {/* Header Title */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="font-serif-heading font-bold text-3xl sm:text-4xl text-[#171919] dark:text-white">
            Curated Furniture Catalog
          </h1>
          <p className="text-xs sm:text-sm text-zinc-500 mt-1">
            Showing {filteredProducts.length} available rental pieces
          </p>
        </div>

        {/* Search input bar inside header */}
        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-3" />
          <input
            type="text"
            placeholder="Search catalog..."
            value={filters.searchQuery}
            onChange={(e) => handleFilterChange({ ...filters, searchQuery: e.target.value })}
            className="w-full pl-9 pr-8 py-2 rounded-xl border border-[#e4e2dd] dark:border-zinc-700 bg-white dark:bg-zinc-900 text-xs text-[#171919] dark:text-white focus:border-[#10B981] outline-none"
          />
          {filters.searchQuery && (
            <button
              onClick={() => handleFilterChange({ ...filters, searchQuery: '' })}
              className="absolute right-2.5 top-2.5 text-zinc-400 hover:text-zinc-600"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Controls Bar: Mobile filter button & Sort selector */}
      <div className="flex items-center justify-between p-4 rounded-2xl bg-white dark:bg-[#181b1b] border border-[#e4e2dd] dark:border-zinc-800 shadow-sm">
        <button
          onClick={() => setShowMobileFilters(true)}
          className="lg:hidden flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#f0eee9] dark:bg-zinc-800 text-xs font-semibold text-zinc-800 dark:text-zinc-200"
        >
          <SlidersHorizontal className="w-4 h-4 text-[#10B981]" />
          Filters
        </button>

        <div className="flex items-center gap-2 ml-auto text-xs text-zinc-600 dark:text-zinc-300">
          <ArrowUpDown className="w-3.5 h-3.5 text-[#10B981]" />
          <span className="font-medium hidden sm:inline">Sort By:</span>
          <select
            value={filters.sortBy}
            onChange={(e) =>
              handleFilterChange({ ...filters, sortBy: e.target.value as FilterState['sortBy'] })
            }
            className="bg-[#f0eee9] dark:bg-zinc-800 border-none rounded-xl px-3 py-1.5 text-xs font-semibold text-[#171919] dark:text-white outline-none focus:ring-1 focus:ring-[#10B981]"
          >
            <option value="popular">Popularity</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="newest">Newest Arrivals</option>
          </select>
        </div>
      </div>

      {/* Main Catalog Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Desktop Filter Sidebar */}
        <div className="hidden lg:block lg:col-span-3">
          <FilterSidebar
            filters={filters}
            onChange={handleFilterChange}
            onReset={handleResetFilters}
          />
        </div>

        {/* Product Grid Area */}
        <div className="lg:col-span-9 space-y-6">
          <ProductGrid products={paginatedProducts} isLoading={isLoading} />
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={(page) => {
              setCurrentPage(page);
              window.scrollTo({ top: 100, behavior: 'smooth' });
            }}
          />
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {showMobileFilters && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setShowMobileFilters(false)}
          />
          <div className="relative ml-auto w-full max-w-xs bg-white dark:bg-[#181b1b] h-full shadow-2xl p-6 overflow-y-auto z-10 space-y-4">
            <div className="flex justify-between items-center pb-4 border-b border-[#e4e2dd] dark:border-zinc-800">
              <h3 className="font-serif-heading font-bold text-lg text-[#171919] dark:text-white">
                Filter Catalog
              </h3>
              <button
                onClick={() => setShowMobileFilters(false)}
                className="p-1 text-zinc-400 hover:text-zinc-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <FilterSidebar
              filters={filters}
              onChange={(f) => {
                handleFilterChange(f);
                setShowMobileFilters(false);
              }}
              onReset={() => {
                handleResetFilters();
                setShowMobileFilters(false);
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
};
