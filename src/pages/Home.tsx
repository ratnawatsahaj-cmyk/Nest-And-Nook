import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { products } from '../data/products';
import { categories } from '../data/categories';
import { CategoryCard } from '../components/CategoryCard';
import { ProductCard } from '../components/ProductCard';
import {
  ArrowRight,
  Truck,
  ShieldCheck,
  RefreshCw,
  Sparkles,
  Star,
  CheckCircle,
  Clock,
  HeartHandshake,
  ChevronRight
} from 'lucide-react';
import { motion } from 'motion/react';

export const Home: React.FC = () => {
  const navigate = useNavigate();

  const popularProducts = products.filter((p) => p.isPopular).slice(0, 4);
  const featuredCategories = categories.slice(0, 6);

  const testimonials = [
    {
      id: 1,
      name: 'Freja Lindqvist',
      role: 'Interior Architect, Stockholm',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
      comment: 'Nordic Rent completely transformed how I furnish client apartments. The solid oak pieces look like high-end showroom furniture, and swapping items when moving is effortless.',
      rating: 5,
      item: 'Rented Elowen Lounge Chair & Oak Table'
    },
    {
      id: 2,
      name: 'Oliver Vance',
      role: 'Tech Lead, London',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
      comment: 'I relocated to Stockholm for a 1-year contract. Rather than buying cheap disposable furniture, renting premium pieces for $60/mo was the smartest financial decision I made.',
      rating: 5,
      item: 'Rented Nesta Velvet Sofa'
    },
    {
      id: 3,
      name: 'Sofia Berg',
      role: 'Freelance Designer',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80',
      comment: 'White glove delivery was flawless. The team assembled the bed frame and dining table in under 30 minutes, cleaned up all packaging, and left everything spotless!',
      rating: 5,
      item: 'Rented Sjöven Bed & Dining Set'
    }
  ];

  return (
    <div className="space-y-20 pb-16">
      {/* 1. Hero Section */}
      <section className="relative rounded-3xl overflow-hidden bg-[#171919] text-[#f2f1ec] shadow-2xl">
        <div className="absolute inset-0 bg-cover bg-center opacity-40 transform scale-105 transition duration-1000" style={{ backgroundImage: `url('https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1920&q=80')` }} />
        <div className="absolute inset-0 bg-gradient-to-r from-[#171919] via-[#171919]/90 to-transparent" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-12 py-20 lg:py-32 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-8 space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#10B981]/20 border border-[#10B981]/40 text-[#10B981] text-xs font-semibold uppercase tracking-wider backdrop-blur-md">
              <Sparkles className="w-3.5 h-3.5" /> Sustainable Furniture Rental
            </div>

            <h1 className="font-serif-heading font-bold text-4xl sm:text-5xl lg:text-6xl text-white leading-[1.1] tracking-tight">
              Rent Premium Furniture <br />
              <span className="text-[#10B981] font-serif-heading italic">for Your Dream Home</span>
            </h1>

            <p className="text-base sm:text-lg text-zinc-300 max-w-xl font-sans-body leading-relaxed">
              Affordable monthly rentals with free delivery, white-glove assembly, and flexible swap plans. Premium Scandinavian design made effortless.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={() => navigate('/products')}
                className="px-8 py-4 rounded-xl bg-[#10B981] text-white font-bold text-sm shadow-xl hover:bg-[#059669] transition active:scale-95 flex items-center gap-2 group"
              >
                Browse Furniture
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition" />
              </button>

              <button
                onClick={() => navigate('/products?offer=sale')}
                className="px-8 py-4 rounded-xl border-2 border-zinc-600 hover:border-[#10B981] text-white font-semibold text-sm hover:bg-white/10 transition backdrop-blur-sm"
              >
                View Offers (Up to 40% Off)
              </button>
            </div>

            {/* Micro stats */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-zinc-800/80 max-w-lg">
              <div>
                <p className="font-serif-heading font-bold text-2xl text-white">10,000+</p>
                <p className="text-xs text-zinc-400">Happy Homes</p>
              </div>
              <div>
                <p className="font-serif-heading font-bold text-2xl text-white">4.9 ★</p>
                <p className="text-xs text-zinc-400">Customer Rating</p>
              </div>
              <div>
                <p className="font-serif-heading font-bold text-2xl text-[#10B981]">$0</p>
                <p className="text-xs text-zinc-400">Delivery & Assembly</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. Featured Categories */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#10B981]">
              Curated Collections
            </span>
            <h2 className="font-serif-heading font-bold text-2xl sm:text-3xl text-[#171919] dark:text-white">
              Browse by Space
            </h2>
          </div>
          <Link
            to="/categories"
            className="inline-flex items-center gap-1 text-xs font-bold text-[#10B981] hover:underline"
          >
            View All Categories <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredCategories.map((cat) => (
            <CategoryCard key={cat.id} category={cat} />
          ))}
        </div>
      </section>

      {/* 3. Popular Products */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#10B981]">
              Most Loved Pieces
            </span>
            <h2 className="font-serif-heading font-bold text-2xl sm:text-3xl text-[#171919] dark:text-white">
              Trending Furniture Rentals
            </h2>
          </div>
          <Link
            to="/products"
            className="inline-flex items-center gap-1 text-xs font-bold text-[#10B981] hover:underline"
          >
            Explore Catalog <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {popularProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 4. Why Choose Us */}
      <section className="bg-white dark:bg-[#181b1b] rounded-3xl p-8 sm:p-12 border border-[#e4e2dd] dark:border-zinc-800 shadow-sm space-y-10">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-[#10B981]">
            The Nordic Advantage
          </span>
          <h2 className="font-serif-heading font-bold text-3xl sm:text-4xl text-[#171919] dark:text-white">
            Why Rent Furniture with Nordic Rent?
          </h2>
          <p className="text-xs sm:text-sm text-zinc-500">
            Ditch the hassle of buying, moving, and selling furniture. Enjoy high-end living on flexible terms.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-3 text-center sm:text-left">
            <div className="w-12 h-12 rounded-2xl bg-[#d4e8ce]/50 dark:bg-emerald-950 flex items-center justify-center text-[#047857] dark:text-[#10B981] mx-auto sm:mx-0">
              <Truck className="w-6 h-6" />
            </div>
            <h3 className="font-serif-heading font-bold text-lg text-[#171919] dark:text-white">
              Free Delivery & Assembly
            </h3>
            <p className="text-xs text-zinc-500 leading-relaxed">
              Our white-glove team delivers, unboxes, and fully builds your furniture at zero additional cost.
            </p>
          </div>

          <div className="space-y-3 text-center sm:text-left">
            <div className="w-12 h-12 rounded-2xl bg-[#d4e8ce]/50 dark:bg-emerald-950 flex items-center justify-center text-[#047857] dark:text-[#10B981] mx-auto sm:mx-0">
              <Clock className="w-6 h-6" />
            </div>
            <h3 className="font-serif-heading font-bold text-lg text-[#171919] dark:text-white">
              Flexible Rental Plans
            </h3>
            <p className="text-xs text-zinc-500 leading-relaxed">
              Rent for 3, 6, 12, or 24 months. Extend, swap, or return anytime with simple one-click controls.
            </p>
          </div>

          <div className="space-y-3 text-center sm:text-left">
            <div className="w-12 h-12 rounded-2xl bg-[#d4e8ce]/50 dark:bg-emerald-950 flex items-center justify-center text-[#047857] dark:text-[#10B981] mx-auto sm:mx-0">
              <RefreshCw className="w-6 h-6" />
            </div>
            <h3 className="font-serif-heading font-bold text-lg text-[#171919] dark:text-white">
              Circular Care & Refurbishment
            </h3>
            <p className="text-xs text-zinc-500 leading-relaxed">
              When your rental ends, we deep-steam clean and restore every item, keeping furniture out of landfills.
            </p>
          </div>

          <div className="space-y-3 text-center sm:text-left">
            <div className="w-12 h-12 rounded-2xl bg-[#d4e8ce]/50 dark:bg-emerald-950 flex items-center justify-center text-[#047857] dark:text-[#10B981] mx-auto sm:mx-0">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="font-serif-heading font-bold text-lg text-[#171919] dark:text-white">
              Zero Maintenance Stress
            </h3>
            <p className="text-xs text-zinc-500 leading-relaxed">
              Accidental spill or scratch? Our optional damage protection covers full repairs with no questions asked.
            </p>
          </div>
        </div>
      </section>

      {/* 5. How It Works Steps */}
      <section className="space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-[#10B981]">
            Seamless 4-Step Process
          </span>
          <h2 className="font-serif-heading font-bold text-3xl sm:text-4xl text-[#171919] dark:text-white">
            How Nordic Rent Works
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {[
            { step: '01', title: 'Pick Your Furniture', desc: 'Browse curated solid oak, bouclé, and velvet pieces.' },
            { step: '02', title: 'Select Rental Terms', desc: 'Choose 3, 6, 12, or 24-month tenure plans.' },
            { step: '03', title: 'Free Assembly', desc: 'We deliver and assemble everything on your schedule.' },
            { step: '04', title: 'Swap, Buy or Return', desc: 'Swap for new styles or keep your favorites forever.' }
          ].map((item, index) => (
            <div
              key={index}
              className="relative p-6 rounded-2xl bg-[#f0eee9] dark:bg-zinc-900 border border-[#e4e2dd] dark:border-zinc-800 space-y-3"
            >
              <span className="text-3xl font-bold font-serif-heading text-[#10B981]">{item.step}</span>
              <h4 className="font-serif-heading font-bold text-base text-[#171919] dark:text-white">
                {item.title}
              </h4>
              <p className="text-xs text-zinc-500 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 6. Testimonials */}
      <section className="space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-[#10B981]">
            Verified Reviews
          </span>
          <h2 className="font-serif-heading font-bold text-3xl sm:text-4xl text-[#171919] dark:text-white">
            Loved by 10,000+ Modern Renters
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div
              key={t.id}
              className="p-6 rounded-2xl bg-white dark:bg-[#181b1b] border border-[#e4e2dd] dark:border-zinc-800 shadow-sm space-y-4"
            >
              <div className="flex items-center gap-1 text-amber-500">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-300 italic leading-relaxed">
                "{t.comment}"
              </p>
              <div className="flex items-center gap-3 pt-3 border-t border-[#e4e2dd]/60 dark:border-zinc-800">
                <img src={t.avatar} alt={t.name} className="w-10 h-10 rounded-full object-cover" />
                <div>
                  <h4 className="font-semibold text-xs text-[#171919] dark:text-white">{t.name}</h4>
                  <p className="text-[10px] text-zinc-400">{t.role}</p>
                  <p className="text-[10px] font-medium text-[#10B981] mt-0.5">{t.item}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
