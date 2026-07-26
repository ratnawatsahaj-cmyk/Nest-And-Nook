import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import {
  Search,
  ShoppingBag,
  Heart,
  User as UserIcon,
  Moon,
  Sun,
  Menu,
  X,
  Leaf,
  ChevronRight,
  LogOut
} from 'lucide-react';

export const Navbar: React.FC = () => {
  const {
    cart,
    wishlist,
    user,
    isDarkMode,
    toggleDarkMode,
    setSearchModalOpen,
    setAuthModalOpen,
    logout
  } = useApp();

  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 15);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const totalCartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Categories', path: '/categories' },
    { name: 'Products', path: '/products' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' }
  ];

  return (
    <>
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'glass-panel shadow-sm border-b border-[#e4e2dd]/60 dark:border-zinc-800/60 py-3'
            : 'bg-[#fbf9f4] dark:bg-[#121414] py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Left: Mobile Menu Trigger & Logo */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-2 text-zinc-700 dark:text-zinc-200 hover:text-[#10B981] transition"
              aria-label="Open Mobile Navigation"
            >
              <Menu className="w-6 h-6" />
            </button>

            <Link to="/" className="flex items-center gap-2 group">
              <div className="w-8 h-8 rounded-lg bg-[#10B981] flex items-center justify-center text-white shadow-md group-hover:scale-105 transition">
                <Leaf className="w-5 h-5 fill-current" />
              </div>
              <span className="font-serif-heading text-xl sm:text-2xl font-bold tracking-tight text-[#171919] dark:text-[#f2f1ec]">
                NORDIC <span className="text-[#10B981]">RENT</span>
              </span>
            </Link>
          </div>

          {/* Center: Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`text-sm font-medium transition-colors relative py-1 ${
                    isActive
                      ? 'text-[#10B981] font-semibold'
                      : 'text-zinc-600 dark:text-zinc-300 hover:text-[#10B981] dark:hover:text-[#10B981]'
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#10B981] rounded-full" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right: Actions (Search, Wishlist, Cart, Theme, User) */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Search Trigger */}
            <button
              onClick={() => setSearchModalOpen(true)}
              className="p-2.5 rounded-full text-zinc-700 dark:text-zinc-200 hover:bg-[#f0eee9] dark:hover:bg-zinc-800 hover:text-[#10B981] transition"
              title="Search furniture"
            >
              <Search className="w-5 h-5" />
            </button>

            {/* Dark Mode Toggle */}
            <button
              onClick={toggleDarkMode}
              className="p-2.5 rounded-full text-zinc-700 dark:text-zinc-200 hover:bg-[#f0eee9] dark:hover:bg-zinc-800 hover:text-[#10B981] transition"
              title={isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              {isDarkMode ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5" />}
            </button>

            {/* Wishlist Icon */}
            <Link
              to="/dashboard?tab=wishlist"
              className="relative p-2.5 rounded-full text-zinc-700 dark:text-zinc-200 hover:bg-[#f0eee9] dark:hover:bg-zinc-800 hover:text-[#10B981] transition hidden sm:flex"
              title="Saved Wishlist"
            >
              <Heart className="w-5 h-5" />
              {wishlist.length > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-[#10B981] text-white text-[10px] font-bold flex items-center justify-center">
                  {wishlist.length}
                </span>
              )}
            </Link>

            {/* Cart Icon */}
            <Link
              to="/cart"
              className="relative p-2.5 rounded-full text-zinc-700 dark:text-zinc-200 hover:bg-[#f0eee9] dark:hover:bg-zinc-800 hover:text-[#10B981] transition"
              title="Rental Cart"
            >
              <ShoppingBag className="w-5 h-5" />
              {totalCartCount > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-[#10B981] text-white text-[10px] font-bold flex items-center justify-center animate-pulse">
                  {totalCartCount}
                </span>
              )}
            </Link>

            {/* User Account / Auth Button */}
            {user ? (
              <div className="relative group">
                <button
                  onClick={() => navigate('/dashboard')}
                  className="flex items-center gap-2 p-1.5 pl-2 rounded-full border border-[#e4e2dd] dark:border-zinc-700 hover:border-[#10B981] transition bg-[#f0eee9]/50 dark:bg-zinc-800/50"
                >
                  <img
                    src={user.avatar}
                    alt={user.name}
                    className="w-7 h-7 rounded-full object-cover"
                  />
                  <span className="text-xs font-semibold text-[#171919] dark:text-[#f2f1ec] hidden md:inline max-w-[100px] truncate">
                    {user.name.split(' ')[0]}
                  </span>
                </button>
              </div>
            ) : (
              <button
                onClick={() => setAuthModalOpen(true)}
                className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-xl bg-[#171919] dark:bg-white text-white dark:text-[#171919] font-medium text-xs tracking-wide hover:bg-[#10B981] dark:hover:bg-[#10B981] dark:hover:text-white transition shadow-sm"
              >
                <UserIcon className="w-4 h-4" />
                Login
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Mobile Slide-over Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-sm transition-opacity"
            onClick={() => setMobileMenuOpen(false)}
          />

          <div className="relative ml-0 mr-auto w-full max-w-xs bg-[#fbf9f4] dark:bg-[#181b1b] h-full shadow-2xl flex flex-col justify-between p-6 z-10 border-r border-[#e4e2dd] dark:border-zinc-800">
            <div>
              <div className="flex items-center justify-between pb-6 border-b border-[#e4e2dd] dark:border-zinc-800">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-[#10B981] flex items-center justify-center text-white">
                    <Leaf className="w-5 h-5" />
                  </div>
                  <span className="font-serif-heading font-bold text-lg text-[#171919] dark:text-white">
                    NORDIC <span className="text-[#10B981]">RENT</span>
                  </span>
                </div>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2 text-zinc-500 hover:text-zinc-800 dark:hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Mobile Navigation Links */}
              <nav className="mt-6 flex flex-col gap-2">
                {navLinks.map((link) => {
                  const isActive = location.pathname === link.path;
                  return (
                    <Link
                      key={link.name}
                      to={link.path}
                      className={`flex items-center justify-between px-4 py-3 rounded-xl text-sm font-semibold transition ${
                        isActive
                          ? 'bg-[#10B981] text-white'
                          : 'text-zinc-700 dark:text-zinc-200 hover:bg-[#f0eee9] dark:hover:bg-zinc-800'
                      }`}
                    >
                      {link.name}
                      <ChevronRight className="w-4 h-4 opacity-60" />
                    </Link>
                  );
                })}
              </nav>
            </div>

            {/* Mobile User Footer */}
            <div className="pt-6 border-t border-[#e4e2dd] dark:border-zinc-800 space-y-3">
              {user ? (
                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <img src={user.avatar} alt={user.name} className="w-10 h-10 rounded-full" />
                    <div>
                      <p className="text-sm font-bold text-[#171919] dark:text-white">{user.name}</p>
                      <p className="text-xs text-zinc-500">{user.email}</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <Link
                      to="/dashboard"
                      className="text-center py-2 text-xs font-semibold bg-[#10B981]/10 text-[#047857] dark:text-[#10B981] rounded-lg"
                    >
                      Dashboard
                    </Link>
                    <button
                      onClick={logout}
                      className="flex items-center justify-center gap-1 py-2 text-xs font-semibold bg-rose-50 dark:bg-rose-950 text-rose-600 rounded-lg"
                    >
                      <LogOut className="w-3 h-3" /> Logout
                    </button>
                  </div>
                </div>
              ) : (
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setAuthModalOpen(true);
                  }}
                  className="w-full py-3 rounded-xl bg-[#10B981] text-white font-semibold text-sm shadow-md"
                >
                  Sign In / Register
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};
