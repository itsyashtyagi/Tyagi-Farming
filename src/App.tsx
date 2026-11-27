import React, { useState, useEffect } from 'react';
import { LanguageProvider } from './context/LanguageContext';
import { CartProvider } from './context/CartContext';
import { TopTicker } from './components/common/TopTicker';
import { Navbar, ActiveTab } from './components/common/Navbar';
import { Footer } from './components/common/Footer';
import { CartDrawer } from './components/common/CartDrawer';
import { HeroBanner } from './components/home/HeroBanner';
import { LiveMandiTicker } from './components/home/LiveMandiTicker';
import { AdvisoryBanner } from './components/home/AdvisoryBanner';
import { QuickStats } from './components/home/QuickStats';
import { ModuleCardGrid } from './components/home/ModuleCardGrid';
import { FieldGallery } from './components/home/FieldGallery';
import { FarmingKnowledge } from './components/knowledge/FarmingKnowledge';
import { MarketPrices } from './components/mandi/MarketPrices';
import { FarmMarketplace } from './components/marketplace/FarmMarketplace';
import { FarmingProducts } from './components/store/FarmingProducts';
import { SmartFarming } from './components/smart/SmartFarming';
import { FarmerCommunity } from './components/community/FarmerCommunity';
import { AboutUs } from './components/about/AboutUs';

export const AppContent: React.FC = () => {
  const [activeTab, setActiveTab] = useState<ActiveTab>('home');

  // Automatically scroll to the top whenever the active tab changes
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
  }, [activeTab]);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 font-sans">
      {/* Top Announcements & Language Ticker Bar */}
      <TopTicker />

      {/* Main Sticky Navigation */}
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Body Content based on active navigation tab */}
      <main className="flex-grow">
        {activeTab === 'home' && (
          <div className="animate-fade-in">
            {/* Hero Section */}
            <HeroBanner setActiveTab={setActiveTab} />

            {/* Live Mandi Ticker Strip */}
            <LiveMandiTicker setActiveTab={setActiveTab} />

            {/* Live Season Advisory Bar */}
            <AdvisoryBanner setActiveTab={setActiveTab} />

            {/* Key Statistics */}
            <QuickStats />

            {/* 6 Core Modules Grid */}
            <ModuleCardGrid setActiveTab={setActiveTab} />

            {/* Field Stories Photographic Gallery */}
            <FieldGallery setActiveTab={setActiveTab} />
          </div>
        )}

        {activeTab === 'knowledge' && (
          <div className="animate-fade-in">
            <FarmingKnowledge />
          </div>
        )}

        {activeTab === 'mandi' && (
          <div className="animate-fade-in">
            <MarketPrices />
          </div>
        )}

        {activeTab === 'marketplace' && (
          <div className="animate-fade-in">
            <FarmMarketplace />
          </div>
        )}

        {activeTab === 'products' && (
          <div className="animate-fade-in">
            <FarmingProducts />
          </div>
        )}

        {activeTab === 'smart' && (
          <div className="animate-fade-in">
            <SmartFarming />
          </div>
        )}

        {activeTab === 'community' && (
          <div className="animate-fade-in">
            <FarmerCommunity />
          </div>
        )}

        {activeTab === 'about' && (
          <div className="animate-fade-in">
            <AboutUs setActiveTab={setActiveTab} />
          </div>
        )}
      </main>

      {/* Sliding Shopping Cart Drawer */}
      <CartDrawer />

      {/* Global Agri Footer */}
      <Footer setActiveTab={setActiveTab} />
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <LanguageProvider>
      <CartProvider>
        <AppContent />
      </CartProvider>
    </LanguageProvider>
  );
};

export default App;
