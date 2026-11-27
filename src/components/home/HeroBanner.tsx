import React from 'react';
import { 
  ArrowRight, 
  TrendingUp, 
  BookOpen, 
  ShoppingBag, 
  Sparkles, 
  CheckCircle2, 
  MapPin,
  ShieldAlert
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { ActiveTab } from '../common/Navbar';

interface HeroBannerProps {
  setActiveTab: (tab: ActiveTab) => void;
}

export const HeroBanner: React.FC<HeroBannerProps> = ({ setActiveTab }) => {
  const { language, t } = useLanguage();

  return (
    <div className="relative overflow-hidden bg-gradient-to-b from-forest-950 via-forest-900 to-forest-800 text-white pt-10 pb-20">
      
      {/* Background Graphic Elements */}
      <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#4ade80_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none"></div>
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-forest-500/20 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 -left-20 w-80 h-80 bg-harvest-500/15 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Top Highlight Badge */}
        <div className="flex items-center gap-2 mb-6">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold bg-forest-800/90 text-forest-200 border border-forest-700/60 shadow-inner">
            <Sparkles className="w-3.5 h-3.5 text-harvest-400" />
            <span>{t('heroBadge')}</span>
          </span>
          <span className="hidden sm:inline-flex items-center gap-1.5 text-xs text-forest-300">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
            <span>Govt. APMC & e-NAM Synchronized</span>
          </span>
        </div>

        {/* Hero Content Grid (Left Copy & Right Brand Logo Card) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Left Column: Copy & Actions (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight font-display text-white">
              {language === 'hi' ? (
                <>
                  मिट्टी से मंडी तक, <span className="text-transparent bg-clip-text bg-gradient-to-r from-harvest-300 via-harvest-400 to-forest-300">हर कदम पर किसान</span> का सच्चा साथी
                </>
              ) : (
                <>
                  Empowering Farmers with <span className="text-transparent bg-clip-text bg-gradient-to-r from-harvest-300 via-harvest-400 to-forest-300">Smart Technology</span> & Direct Markets
                </>
              )}
            </h1>

            <p className="text-base sm:text-lg text-forest-100/90 leading-relaxed font-normal max-w-2xl">
              {t('heroSubtitle')}
            </p>

            {/* Action CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                onClick={() => setActiveTab('mandi')}
                className="flex items-center gap-2.5 px-6 py-3.5 bg-gradient-to-r from-harvest-500 to-harvest-600 hover:from-harvest-600 hover:to-harvest-700 text-forest-950 font-bold text-sm sm:text-base rounded-xl shadow-lg shadow-harvest-600/30 transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                <TrendingUp className="w-5 h-5 text-forest-950" />
                <span>{language === 'hi' ? 'आज के मंडी भाव देखें' : "Check Today's Mandi Bhav"}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => setActiveTab('marketplace')}
                className="flex items-center gap-2.5 px-6 py-3.5 bg-forest-800/90 hover:bg-forest-700 text-white font-semibold text-sm sm:text-base rounded-xl border border-forest-600/80 transition-all hover:scale-[1.02]"
              >
                <ShoppingBag className="w-5 h-5 text-harvest-300" />
                <span>{language === 'hi' ? 'अपनी फसल सीधे बेचें' : 'Sell Harvest to Buyers'}</span>
              </button>

              <button
                onClick={() => setActiveTab('knowledge')}
                className="flex items-center gap-2 px-4 py-3.5 text-forest-200 hover:text-white font-medium text-sm transition-colors"
              >
                <BookOpen className="w-4 h-4 text-emerald-400" />
                <span>{language === 'hi' ? 'फसल गाइड' : 'Crop Guides'}</span>
              </button>
            </div>
          </div>

          {/* Right Column: Visual Logo Emblem Showcase (5 cols) */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative group max-w-sm w-full">
              {/* Outer decorative glow */}
              <div className="absolute -inset-1 bg-gradient-to-r from-harvest-400 to-forest-500 rounded-3xl blur-xl opacity-30 group-hover:opacity-50 transition duration-500"></div>

              {/* Logo Card */}
              <div className="relative bg-white rounded-3xl p-6 sm:p-7 shadow-2xl border border-white/20 text-center space-y-4">
                <img
                  src="/logo.jpg"
                  alt="Tyagi Farming Logo - Grow Learn Prosper"
                  className="w-full h-auto object-contain rounded-2xl mx-auto shadow-sm group-hover:scale-105 transition-transform duration-300"
                />

                <div className="pt-2 border-t border-slate-100">
                  <span className="inline-block text-[11px] font-black uppercase tracking-widest text-forest-800 bg-forest-50 px-3 py-1 rounded-full border border-forest-200">
                    🌾 Grow • Learn • Prosper
                  </span>
                  <p className="text-xs text-slate-500 mt-2 font-medium">
                    {language === 'hi'
                      ? 'उन्नत खेती, सटीक भाव एवं समृद्ध किसान का राष्ट्रव्यापी मंच'
                      : 'Scientific Agronomy • Real-time Mandi Rates • Zero Commission Direct Trade'}
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Mini Trust Highlights Strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12 pt-8 border-t border-forest-800/70">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-forest-800 flex items-center justify-center shrink-0 border border-forest-700">
              <TrendingUp className="w-5 h-5 text-harvest-400" />
            </div>
            <div>
              <p className="text-xs text-forest-300">Live Rates</p>
              <p className="text-sm font-bold text-white">250+ Mandis</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-forest-800 flex items-center justify-center shrink-0 border border-forest-700">
              <ShoppingBag className="w-5 h-5 text-emerald-400" />
            </div>
            <div>
              <p className="text-xs text-forest-300">Direct Buyers</p>
              <p className="text-sm font-bold text-white">0% Commission</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-forest-800 flex items-center justify-center shrink-0 border border-forest-700">
              <MapPin className="w-5 h-5 text-blue-400" />
            </div>
            <div>
              <p className="text-xs text-forest-300">Weather & Spray</p>
              <p className="text-sm font-bold text-white">Hyperlocal IoT</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-forest-800 flex items-center justify-center shrink-0 border border-forest-700">
              <ShieldAlert className="w-5 h-5 text-harvest-300" />
            </div>
            <div>
              <p className="text-xs text-forest-300">AI Crop Doctor</p>
              <p className="text-sm font-bold text-white">Instant Diagnosis</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
