import React, { useState } from 'react';
import { 
  Sprout, 
  BookOpen, 
  TrendingUp, 
  ShoppingBag, 
  Store, 
  Cpu, 
  Users, 
  Menu, 
  X, 
  ShoppingCart,
  Plus,
  HeartHandshake
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useCart } from '../../context/CartContext';

export type ActiveTab = 'home' | 'knowledge' | 'mandi' | 'marketplace' | 'products' | 'smart' | 'community' | 'about';

interface NavbarProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  onOpenSearch?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeTab, setActiveTab }) => {
  const { language } = useLanguage();
  const { cartCount, setIsCartOpen } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Clean, concise single-line labels that never wrap or crowd the header
  const navItems = [
    { 
      id: 'home' as ActiveTab, 
      label: language === 'hi' ? 'होम' : 'Home', 
      icon: Sprout 
    },
    { 
      id: 'knowledge' as ActiveTab, 
      label: language === 'hi' ? 'फसल ज्ञान' : 'Crop Guides', 
      icon: BookOpen 
    },
    { 
      id: 'mandi' as ActiveTab, 
      label: language === 'hi' ? 'मंडी भाव' : 'Mandi Rates', 
      icon: TrendingUp 
    },
    { 
      id: 'marketplace' as ActiveTab, 
      label: language === 'hi' ? 'फसल बाजार' : 'Marketplace', 
      icon: ShoppingBag 
    },
    { 
      id: 'products' as ActiveTab, 
      label: language === 'hi' ? 'कृषि स्टोर' : 'Agri Store', 
      icon: Store 
    },
    { 
      id: 'smart' as ActiveTab, 
      label: language === 'hi' ? 'स्मार्ट फार्मिंग' : 'Smart IoT', 
      icon: Cpu 
    },
    { 
      id: 'community' as ActiveTab, 
      label: language === 'hi' ? 'किसान चौपाल' : 'Community', 
      icon: Users 
    },
    { 
      id: 'about' as ActiveTab, 
      label: language === 'hi' ? 'हमारे बारे में' : 'About Us', 
      icon: HeartHandshake 
    },
  ];

  const handleSelectTab = (tab: ActiveTab) => {
    setActiveTab(tab);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-xs transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Brand Logo - Crisp, clean, standalone without redundant text overlay */}
          <button
            onClick={() => handleSelectTab('home')}
            className="flex items-center focus:outline-none group py-1"
            title="Tyagi Farming - Home"
          >
            <img
              src="/logo.jpg"
              alt="Tyagi Farming - Grow • Learn • Prosper"
              className="h-12 sm:h-14 w-auto object-contain transition-transform duration-200 group-hover:scale-[1.02]"
            />
          </button>

          {/* Desktop Navigation - Sleek, single-line, refined active indicators */}
          <nav className="hidden xl:flex items-center gap-1.5">
            {navItems.map(item => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleSelectTab(item.id)}
                  className={`relative flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs sm:text-[13px] font-semibold transition-all duration-150 whitespace-nowrap ${
                    isActive
                      ? 'text-forest-900 bg-forest-50/90 font-bold border border-forest-200 shadow-2xs'
                      : 'text-slate-600 hover:text-forest-800 hover:bg-slate-50'
                  }`}
                >
                  <Icon className={`w-4 h-4 transition-colors ${isActive ? 'text-forest-600' : 'text-slate-400 group-hover:text-forest-600'}`} />
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="w-1.5 h-1.5 rounded-full bg-forest-600 ml-0.5"></span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right Action Icons & CTAs */}
          <div className="flex items-center gap-2.5">
            {/* Sell Harvest Action Button */}
            <button
              onClick={() => handleSelectTab('marketplace')}
              className="hidden lg:flex items-center gap-1.5 bg-forest-700 hover:bg-forest-800 active:scale-[0.98] text-white font-bold text-xs uppercase tracking-wide px-3.5 py-2.5 rounded-xl shadow-xs transition-all duration-150 border border-forest-600"
            >
              <Plus className="w-3.5 h-3.5 text-harvest-300" />
              <span>{language === 'hi' ? 'फसल बेचें' : 'Sell Harvest'}</span>
            </button>

            {/* Shopping Cart Button */}
            <button
              onClick={() => setIsCartOpen(true)}
              aria-label="View Shopping Cart"
              className="relative p-2.5 text-slate-700 hover:text-forest-700 hover:bg-forest-50/80 rounded-xl transition-colors border border-slate-200 bg-white shadow-2xs"
              title="View Cart"
            >
              <ShoppingCart className="w-4 h-4" />
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-forest-600 text-white text-[10px] font-black rounded-full w-4.5 h-4.5 flex items-center justify-center ring-2 ring-white animate-pulse">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Mobile Menu Hamburger Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="xl:hidden p-2 text-slate-700 hover:bg-slate-100 rounded-xl transition-colors border border-slate-200"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-white border-b border-slate-200 px-4 pt-3 pb-6 space-y-3 shadow-xl animate-fade-in">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {navItems.map(item => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleSelectTab(item.id)}
                  className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-left text-xs font-semibold transition-all ${
                    isActive
                      ? 'bg-forest-50 text-forest-900 border border-forest-200 font-bold'
                      : 'bg-slate-50 text-slate-700 hover:bg-forest-50/50'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-forest-600' : 'text-slate-400'}`} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>

          <div className="pt-2 border-t border-slate-100">
            <button
              onClick={() => handleSelectTab('marketplace')}
              className="w-full text-center py-2.5 bg-forest-700 hover:bg-forest-800 text-white font-bold text-xs uppercase tracking-wide rounded-xl shadow-xs"
            >
              🌾 {language === 'hi' ? 'अपनी फसल सीधे बेचें (0% कमीशन)' : 'Sell Harvest Directly (0% Commission)'}
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
