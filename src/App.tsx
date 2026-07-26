import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { MobileBottomNav } from './components/MobileBottomNav';
import { ToastNotification } from './components/ToastNotification';
import { SearchModal } from './components/SearchModal';
import { AuthModal } from './components/AuthModal';
import { ScrollToTop } from './components/ScrollToTop';

import { Home } from './pages/Home';
import { Categories } from './pages/Categories';
import { Products } from './pages/Products';
import { ProductDetails } from './pages/ProductDetails';
import { Cart } from './pages/Cart';
import { Dashboard } from './pages/Dashboard';
import { About } from './pages/About';
import { Contact } from './pages/Contact';

export const App: React.FC = () => {
  return (
    <BrowserRouter>
      <AppProvider>
        <ScrollToTop />
        <div className="min-h-screen bg-[#fbf9f4] dark:bg-[#121414] text-[#171919] dark:text-[#f2f1ec] font-sans-body transition-colors duration-300 flex flex-col justify-between selection:bg-[#10B981] selection:text-white">
          <Navbar />

          <main className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 flex-grow pt-4">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/categories" element={<Categories />} />
              <Route path="/products" element={<Products />} />
              <Route path="/products/:id" element={<ProductDetails />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>

          <Footer />
          <MobileBottomNav />

          {/* Floating UI overlays */}
          <ToastNotification />
          <SearchModal />
          <AuthModal />
        </div>
      </AppProvider>
    </BrowserRouter>
  );
};

export default App;
