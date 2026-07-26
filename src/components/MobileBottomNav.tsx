import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Home, ShoppingBag, ShoppingCart, User } from 'lucide-react';

export const MobileBottomNav: React.FC = () => {
  const { cart, user, setAuthModalOpen } = useApp();
  const location = useLocation();

  const totalCartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const items = [
    { name: 'Home', path: '/', icon: Home },
    { name: 'Shop', path: '/products', icon: ShoppingBag },
    { name: 'Cart', path: '/cart', icon: ShoppingCart, badge: totalCartCount },
    {
      name: 'Profile',
      path: user ? '/dashboard' : '#auth',
      icon: User,
      action: !user ? () => setAuthModalOpen(true) : undefined
    }
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 bg-[#fbf9f4]/95 dark:bg-[#181b1b]/95 backdrop-blur-md border-t border-[#e4e2dd] dark:border-zinc-800 lg:hidden px-4 py-2">
      <div className="flex justify-around items-center">
        {items.map((item) => {
          const isActive = location.pathname === item.path;
          const Icon = item.icon;

          if (item.action) {
            return (
              <button
                key={item.name}
                onClick={item.action}
                className={`flex flex-col items-center justify-center p-1.5 transition text-zinc-500 hover:text-[#10B981]`}
              >
                <Icon className="w-5 h-5" />
                <span className="text-[10px] font-medium mt-1">{item.name}</span>
              </button>
            );
          }

          return (
            <Link
              key={item.name}
              to={item.path}
              className={`flex flex-col items-center justify-center p-1.5 transition relative ${
                isActive
                  ? 'text-[#10B981] font-semibold'
                  : 'text-zinc-500 dark:text-zinc-400 hover:text-[#10B981]'
              }`}
            >
              <div className="relative">
                <Icon className="w-5 h-5" />
                {item.badge && item.badge > 0 ? (
                  <span className="absolute -top-1.5 -right-2 w-4 h-4 rounded-full bg-[#10B981] text-white text-[9px] font-bold flex items-center justify-center">
                    {item.badge}
                  </span>
                ) : null}
              </div>
              <span className="text-[10px] font-medium mt-1">{item.name}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
};
