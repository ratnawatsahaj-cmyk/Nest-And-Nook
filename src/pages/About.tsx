import React from 'react';
import { Breadcrumb } from '../components/Breadcrumb';
import { Leaf, ShieldCheck, Heart, Sparkles, RefreshCw, Award } from 'lucide-react';

export const About: React.FC = () => {
  const team = [
    {
      name: 'Astrid Lind',
      role: 'Founder & Design Director',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80',
      bio: 'Former Scandinavian architect passionate about circular living and minimalist design.'
    },
    {
      name: 'Henrik Larsson',
      role: 'Head of Sustainability',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80',
      bio: 'Pioneered our eco-refurbishment steam technology keeping 100% of returned items in rotation.'
    },
    {
      name: 'Elinor Vance',
      role: 'Chief Operations Officer',
      image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=300&q=80',
      bio: 'Leads our white-glove logistics network delivering stress-free furniture in 12 European cities.'
    }
  ];

  return (
    <div className="space-y-16 pb-20">
      <Breadcrumb items={[{ label: 'About Nordic Rent' }]} />

      {/* Hero Intro */}
      <div className="max-w-3xl space-y-4">
        <span className="text-xs font-bold uppercase tracking-wider text-[#10B981]">
          Our Story & Purpose
        </span>
        <h1 className="font-serif-heading font-bold text-4xl sm:text-5xl text-[#171919] dark:text-white leading-tight">
          Redefining Home Living Through Sustainable Furniture Rental
        </h1>
        <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-300 leading-relaxed font-sans-body">
          Nordic Rent was born out of a simple observation: modern life is dynamic, but traditional furniture buying is rigid, expensive, and wasteful. We believe everyone deserves high-end solid wood, velvet, and ergonomic pieces without commitment or landfill impact.
        </p>
      </div>

      {/* Sustainability Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-8 rounded-3xl bg-[#171919] text-[#f2f1ec] space-y-2">
          <Leaf className="w-8 h-8 text-[#10B981]" />
          <p className="font-serif-heading font-bold text-4xl text-white">45,000 kg</p>
          <p className="text-xs text-zinc-400">Landfill Waste Diverted Through Refurbishment</p>
        </div>

        <div className="p-8 rounded-3xl bg-white dark:bg-[#181b1b] border border-[#e4e2dd] dark:border-zinc-800 space-y-2">
          <RefreshCw className="w-8 h-8 text-[#10B981]" />
          <p className="font-serif-heading font-bold text-4xl text-[#171919] dark:text-white">100%</p>
          <p className="text-xs text-zinc-500">FSC-Certified Solid Timber & Circular Fabrics</p>
        </div>

        <div className="p-8 rounded-3xl bg-[#d4e8ce]/40 dark:bg-emerald-950/40 border border-[#d4e8ce] dark:border-emerald-900 space-y-2">
          <Award className="w-8 h-8 text-[#047857] dark:text-[#10B981]" />
          <p className="font-serif-heading font-bold text-4xl text-[#047857] dark:text-[#10B981]">12+</p>
          <p className="text-xs text-zinc-600 dark:text-zinc-300">European Metros Served with White-Glove Care</p>
        </div>
      </div>

      {/* Core Values */}
      <div className="space-y-8">
        <h2 className="font-serif-heading font-bold text-3xl text-[#171919] dark:text-white text-center">
          What Guides Nordic Rent
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="p-6 rounded-2xl bg-white dark:bg-[#181b1b] border border-[#e4e2dd] dark:border-zinc-800 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-[#10B981]/10 text-[#10B981] flex items-center justify-center">
              <Sparkles className="w-5 h-5" />
            </div>
            <h3 className="font-serif-heading font-bold text-lg text-[#171919] dark:text-white">
              Uncompromising Quality
            </h3>
            <p className="text-xs text-zinc-500 leading-relaxed">
              We never supply flimsy flat-pack furniture. Every piece is crafted from solid Scandinavian oak, bouclé, and powder-coated steel built to last decades.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white dark:bg-[#181b1b] border border-[#e4e2dd] dark:border-zinc-800 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-[#10B981]/10 text-[#10B981] flex items-center justify-center">
              <Heart className="w-5 h-5" />
            </div>
            <h3 className="font-serif-heading font-bold text-lg text-[#171919] dark:text-white">
              Effortless Flexibility
            </h3>
            <p className="text-xs text-zinc-500 leading-relaxed">
              Relocating, redecorating, or expanding your family? Swap, extend, or return your items with a single tap in your dashboard.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white dark:bg-[#181b1b] border border-[#e4e2dd] dark:border-zinc-800 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-[#10B981]/10 text-[#10B981] flex items-center justify-center">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="font-serif-heading font-bold text-lg text-[#171919] dark:text-white">
              White-Glove Service
            </h3>
            <p className="text-xs text-zinc-500 leading-relaxed">
              No heavy lifting or confusing hex keys. Our professional assembly technicians handle delivery, setup, and packaging removal.
            </p>
          </div>
        </div>
      </div>

      {/* Leadership Team */}
      <div className="space-y-8">
        <h2 className="font-serif-heading font-bold text-3xl text-[#171919] dark:text-white text-center">
          Meet the Nordic Team
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {team.map((m, idx) => (
            <div key={idx} className="bg-white dark:bg-[#181b1b] rounded-2xl border border-[#e4e2dd] dark:border-zinc-800 overflow-hidden shadow-sm">
              <img src={m.image} alt={m.name} className="w-full h-64 object-cover" />
              <div className="p-6 space-y-1">
                <h3 className="font-serif-heading font-bold text-lg text-[#171919] dark:text-white">{m.name}</h3>
                <p className="text-xs font-bold text-[#10B981] uppercase tracking-wider">{m.role}</p>
                <p className="text-xs text-zinc-500 pt-2">{m.bio}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
