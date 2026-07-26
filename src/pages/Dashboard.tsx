import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Breadcrumb } from '../components/Breadcrumb';
import { ProductCard } from '../components/ProductCard';
import { products } from '../data/products';
import { useSearchParams, useNavigate } from 'react-router-dom';
import {
  User as UserIcon,
  ShoppingBag,
  Heart,
  Clock,
  MapPin,
  LogOut,
  RefreshCw,
  Sparkles,
  Calendar,
  CheckCircle,
  Truck
} from 'lucide-react';

export const Dashboard: React.FC = () => {
  const { user, wishlist, activeRentals, orders, logout, setAuthModalOpen } = useApp();
  const [searchParams] = useSearchParams();
  const tabParam = searchParams.get('tab') || 'rentals';
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState<'rentals' | 'wishlist' | 'orders' | 'profile'>(
    tabParam as any
  );

  if (!user) {
    return (
      <div className="space-y-6 pb-20">
        <Breadcrumb items={[{ label: 'User Dashboard' }]} />
        <div className="text-center py-20 px-4 bg-white dark:bg-[#181b1b] rounded-3xl border border-[#e4e2dd] dark:border-zinc-800 shadow-sm max-w-lg mx-auto space-y-4">
          <div className="w-16 h-16 mx-auto rounded-full bg-[#10B981]/10 flex items-center justify-center text-[#10B981]">
            <UserIcon className="w-8 h-8" />
          </div>
          <h2 className="font-serif-heading font-bold text-2xl text-[#171919] dark:text-white">
            Please Log In
          </h2>
          <p className="text-xs text-zinc-500">
            Sign in to view your active furniture rentals, delivery schedule, and saved wishlist pieces.
          </p>
          <button
            onClick={() => setAuthModalOpen(true)}
            className="px-6 py-3 rounded-xl bg-[#10B981] text-white font-bold text-xs uppercase tracking-wider shadow-md hover:bg-[#059669] transition"
          >
            Log In / Register
          </button>
        </div>
      </div>
    );
  }

  const wishlistProducts = products.filter((p) => wishlist.includes(p.id));

  return (
    <div className="space-y-8 pb-20">
      <Breadcrumb items={[{ label: 'User Dashboard' }]} />

      {/* User Header Profile Card */}
      <div className="bg-white dark:bg-[#181b1b] rounded-3xl border border-[#e4e2dd] dark:border-zinc-800 p-6 sm:p-8 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <img
            src={user.avatar}
            alt={user.name}
            className="w-16 h-16 rounded-2xl object-cover border-2 border-[#10B981] shadow-sm"
          />
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-serif-heading font-bold text-2xl text-[#171919] dark:text-white">
                {user.name}
              </h1>
              <span className="text-[10px] font-bold uppercase tracking-wider bg-[#d4e8ce] text-[#047857] px-2 py-0.5 rounded">
                Verified Tenant
              </span>
            </div>
            <p className="text-xs text-zinc-500">{user.email} • {user.phone}</p>
          </div>
        </div>

        <button
          onClick={logout}
          className="self-start md:self-auto flex items-center gap-1.5 px-4 py-2 rounded-xl bg-rose-50 dark:bg-rose-950/60 text-rose-600 text-xs font-semibold hover:bg-rose-100 transition"
        >
          <LogOut className="w-4 h-4" /> Sign Out
        </button>
      </div>

      {/* Dashboard Navigation Tabs */}
      <div className="flex border-b border-[#e4e2dd] dark:border-zinc-800 gap-6 overflow-x-auto no-scrollbar">
        {[
          { id: 'rentals', label: `Active Rentals (${activeRentals.length})`, icon: Clock },
          { id: 'wishlist', label: `Saved Wishlist (${wishlist.length})`, icon: Heart },
          { id: 'orders', label: `Order History (${orders.length})`, icon: ShoppingBag },
          { id: 'profile', label: 'Addresses & Settings', icon: MapPin }
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-2 pb-3 text-xs font-bold uppercase tracking-wider relative whitespace-nowrap transition ${
                isActive
                  ? 'text-[#10B981]'
                  : 'text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200'
              }`}
            >
              <Icon className="w-4 h-4" />
              {tab.label}
              {isActive && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#10B981] rounded-full" />
              )}
            </button>
          );
        })}
      </div>

      {/* Tab 1: Active Rentals */}
      {activeTab === 'rentals' && (
        <div className="space-y-6">
          {activeRentals.length === 0 ? (
            <div className="text-center py-12 bg-white dark:bg-[#181b1b] rounded-2xl border border-[#e4e2dd] dark:border-zinc-800 p-6">
              <p className="text-xs text-zinc-500 mb-3">You currently have no active furniture rentals.</p>
              <button
                onClick={() => navigate('/products')}
                className="px-5 py-2.5 bg-[#10B981] text-white text-xs font-bold rounded-xl"
              >
                Browse Catalog
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {activeRentals.map((rental) => (
                <div
                  key={rental.id}
                  className="bg-white dark:bg-[#181b1b] rounded-2xl border border-[#e4e2dd] dark:border-zinc-800 p-5 shadow-sm space-y-4"
                >
                  <div className="flex gap-4">
                    <img
                      src={rental.product.image}
                      alt={rental.product.name}
                      className="w-24 h-24 rounded-xl object-cover bg-[#f0eee9] shrink-0"
                    />
                    <div className="flex-grow">
                      <div className="flex justify-between items-start">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#047857] bg-[#d4e8ce]/40 px-2 py-0.5 rounded">
                          {rental.product.category}
                        </span>
                        <span className="text-xs font-bold text-[#10B981]">
                          ${rental.monthlyPrice}/mo
                        </span>
                      </div>
                      <h3 className="font-serif-heading font-bold text-base text-[#171919] dark:text-white mt-1">
                        {rental.product.name}
                      </h3>
                      <p className="text-xs text-zinc-400">
                        Tenure: {rental.selectedPlanMonths} Months • Started {rental.startDate}
                      </p>
                    </div>
                  </div>

                  {/* Rental Progress bar */}
                  <div className="space-y-1">
                    <div className="flex justify-between text-[11px] font-semibold text-zinc-500">
                      <span>Rent Tenure Progress</span>
                      <span>Next renewal: {rental.nextBillingDate}</span>
                    </div>
                    <div className="w-full h-2 bg-[#f0eee9] dark:bg-zinc-800 rounded-full overflow-hidden">
                      <div className="h-full bg-[#10B981] w-2/5 rounded-full" />
                    </div>
                  </div>

                  {/* Actions: Request Swap, Extend, Return */}
                  <div className="flex gap-2 pt-2 border-t border-[#e4e2dd]/60 dark:border-zinc-800">
                    <button
                      onClick={() => alert('Swap request submitted! Our concierge will contact you.')}
                      className="flex-1 py-2 rounded-xl bg-[#f0eee9] dark:bg-zinc-800 text-xs font-semibold text-zinc-800 dark:text-zinc-200 hover:bg-[#10B981] hover:text-white transition flex items-center justify-center gap-1"
                    >
                      <RefreshCw className="w-3.5 h-3.5" /> Request Furniture Swap
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Tab 2: Wishlist */}
      {activeTab === 'wishlist' && (
        <div className="space-y-6">
          {wishlistProducts.length === 0 ? (
            <div className="text-center py-12 bg-white dark:bg-[#181b1b] rounded-2xl border border-[#e4e2dd] dark:border-zinc-800 p-6">
              <p className="text-xs text-zinc-500 mb-3">Your wishlist is empty. Tap the heart on any item to save it for later!</p>
              <button
                onClick={() => navigate('/products')}
                className="px-5 py-2.5 bg-[#10B981] text-white text-xs font-bold rounded-xl"
              >
                Explore Products
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {wishlistProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      )}

      {/* Tab 3: Order History */}
      {activeTab === 'orders' && (
        <div className="space-y-4">
          {orders.map((order) => (
            <div
              key={order.id}
              className="bg-white dark:bg-[#181b1b] rounded-2xl border border-[#e4e2dd] dark:border-zinc-800 p-5 shadow-sm space-y-3"
            >
              <div className="flex flex-wrap justify-between items-center gap-2 pb-3 border-b border-[#e4e2dd] dark:border-zinc-800">
                <div>
                  <span className="font-bold text-sm text-[#171919] dark:text-white">
                    Order #{order.id}
                  </span>
                  <span className="text-xs text-zinc-400 ml-2">• Placed on {order.createdAt}</span>
                </div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#047857] bg-[#d4e8ce]/40 px-2.5 py-1 rounded-md">
                  {order.status}
                </span>
              </div>

              <div className="space-y-2">
                {order.items.map((item, idx) => (
                  <div key={idx} className="flex justify-between items-center text-xs text-zinc-600 dark:text-zinc-300">
                    <span>{item.product.name} ({item.quantity}x • {item.selectedPlanMonths}m plan)</span>
                    <span className="font-semibold">${item.monthlyPrice * item.quantity}/mo</span>
                  </div>
                ))}
              </div>

              <div className="pt-2 flex justify-between items-center text-xs font-bold border-t border-[#e4e2dd]/60 dark:border-zinc-800 text-[#171919] dark:text-white">
                <span>Total Monthly: ${order.monthlyTotal.toFixed(2)}/mo</span>
                <span className="text-zinc-400 font-normal">Delivered to {order.deliveryAddress}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Tab 4: Addresses */}
      {activeTab === 'profile' && (
        <div className="bg-white dark:bg-[#181b1b] rounded-2xl border border-[#e4e2dd] dark:border-zinc-800 p-6 space-y-6">
          <h3 className="font-serif-heading font-bold text-lg text-[#171919] dark:text-white">
            Saved Delivery Addresses
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {user.addresses.map((addr) => (
              <div
                key={addr.id}
                className="p-4 rounded-xl border border-[#e4e2dd] dark:border-zinc-800 bg-[#f0eee9]/40 dark:bg-zinc-900 space-y-1"
              >
                <div className="flex justify-between items-center">
                  <span className="font-bold text-xs text-[#171919] dark:text-white">{addr.title}</span>
                  {addr.isDefault && (
                    <span className="text-[10px] font-bold text-[#10B981] bg-[#10B981]/10 px-2 py-0.5 rounded">
                      Default
                    </span>
                  )}
                </div>
                <p className="text-xs text-zinc-600 dark:text-zinc-300">{addr.fullName}</p>
                <p className="text-xs text-zinc-500">{addr.street}, {addr.city} {addr.zipCode}</p>
                <p className="text-xs text-zinc-400">{addr.phone}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
