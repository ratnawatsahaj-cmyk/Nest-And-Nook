import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Leaf, ArrowRight, Instagram, Linkedin, Twitter, ShieldCheck, Truck, RefreshCw, Sparkles } from 'lucide-react';

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const { showToast } = useApp();

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      showToast('Please enter a valid email address', 'error');
      return;
    }
    showToast('Subscribed! Use code NORDIC20 for 20% off your first rental.', 'success');
    setEmail('');
  };

  return (
    <footer className="bg-[#171919] text-[#f2f1ec] pt-16 pb-24 lg:pb-12 border-t border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Benefits Banner */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-12 mb-12 border-b border-zinc-800/80">
          <div className="flex items-center gap-4 p-4 rounded-2xl bg-zinc-900/60 border border-zinc-800">
            <div className="w-12 h-12 rounded-xl bg-[#10B981]/10 flex items-center justify-center text-[#10B981] shrink-0">
              <Truck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-semibold text-sm text-white">Free Delivery & Assembly</h4>
              <p className="text-xs text-zinc-400 mt-0.5">White glove service directly to your living room.</p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-4 rounded-2xl bg-zinc-900/60 border border-zinc-800">
            <div className="w-12 h-12 rounded-xl bg-[#10B981]/10 flex items-center justify-center text-[#10B981] shrink-0">
              <RefreshCw className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-semibold text-sm text-white">Flexible Swap or Rent-to-Own</h4>
              <p className="text-xs text-zinc-400 mt-0.5">Upgrade anytime or buy out your favorite pieces.</p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-4 rounded-2xl bg-zinc-900/60 border border-zinc-800">
            <div className="w-12 h-12 rounded-xl bg-[#10B981]/10 flex items-center justify-center text-[#10B981] shrink-0">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-semibold text-sm text-white">Zero Maintenance Stress</h4>
              <p className="text-xs text-zinc-400 mt-0.5">Free repairs and circular refurbishment included.</p>
            </div>
          </div>
        </div>

        {/* Main Footer Links */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-zinc-800">
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-[#10B981] flex items-center justify-center text-white">
                <Leaf className="w-5 h-5" />
              </div>
              <span className="font-serif-heading text-xl font-bold tracking-tight text-white">
                NORDIC <span className="text-[#10B981]">RENT</span>
              </span>
            </Link>
            <p className="text-xs text-zinc-400 max-w-sm leading-relaxed">
              Curated Scandinavian furniture rentals for modern homes. Enjoy premium design, flexible monthly plans, and zero landfill waste.
            </p>

            {/* Newsletter Subscription */}
            <div className="pt-2">
              <p className="text-xs font-semibold text-zinc-300 uppercase tracking-wider mb-2 flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5 text-[#10B981]" /> Get 20% Off Your First Month
              </p>
              <form onSubmit={handleNewsletterSubmit} className="flex max-w-md gap-2">
                <input
                  type="email"
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-zinc-900 border border-zinc-700 rounded-xl px-4 py-2.5 text-xs text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#10B981]"
                />
                <button
                  type="submit"
                  className="bg-[#10B981] text-white px-4 py-2.5 rounded-xl font-semibold text-xs flex items-center gap-1 hover:bg-[#059669] transition shrink-0"
                >
                  Subscribe <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </form>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif-heading font-semibold text-sm text-white mb-4">Quick Links</h4>
            <ul className="space-y-2.5 text-xs text-zinc-400">
              <li><Link to="/" className="hover:text-[#10B981] transition">Home</Link></li>
              <li><Link to="/products" className="hover:text-[#10B981] transition">Browse All Furniture</Link></li>
              <li><Link to="/categories" className="hover:text-[#10B981] transition">Featured Spaces</Link></li>
              <li><Link to="/about" className="hover:text-[#10B981] transition">About Nordic Rent</Link></li>
              <li><Link to="/contact" className="hover:text-[#10B981] transition">Customer Support & FAQs</Link></li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="font-serif-heading font-semibold text-sm text-white mb-4">Categories</h4>
            <ul className="space-y-2.5 text-xs text-zinc-400">
              <li><Link to="/products?category=sofa" className="hover:text-[#10B981] transition">Living Room & Sofas</Link></li>
              <li><Link to="/products?category=bed" className="hover:text-[#10B981] transition">Bedrooms & Beds</Link></li>
              <li><Link to="/products?category=dining" className="hover:text-[#10B981] transition">Dining Tables & Chairs</Link></li>
              <li><Link to="/products?category=office-chair" className="hover:text-[#10B981] transition">Home Office & Ergonomics</Link></li>
              <li><Link to="/products?category=decor" className="hover:text-[#10B981] transition">Rugs, Lighting & Decor</Link></li>
            </ul>
          </div>

          {/* Contact & Socials */}
          <div>
            <h4 className="font-serif-heading font-semibold text-sm text-white mb-4">Connect</h4>
            <p className="text-xs text-zinc-400 mb-2">Stockholm • London • Copenhagen</p>
            <p className="text-xs text-[#10B981] font-semibold mb-4">support@nordicrent.com</p>
            <div className="flex items-center gap-3">
              <a href="#" className="w-8 h-8 rounded-full bg-zinc-800 flex items-center justify-center text-zinc-400 hover:text-white hover:bg-[#10B981] transition">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-zinc-800 flex items-center justify-center text-zinc-400 hover:text-white hover:bg-[#10B981] transition">
                <Linkedin className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-zinc-800 flex items-center justify-center text-zinc-400 hover:text-white hover:bg-[#10B981] transition">
                <Twitter className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-zinc-500 gap-4">
          <p>© {new Date().getFullYear()} Nordic Rent Inc. All rights reserved. Sustainable Living for Modern Spaces.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-zinc-300 transition">Privacy Policy</a>
            <a href="#" className="hover:text-zinc-300 transition">Terms of Service</a>
            <a href="#" className="hover:text-zinc-300 transition">Security</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
