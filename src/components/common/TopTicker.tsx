import React from 'react';
import { PhoneCall, CloudSun, TrendingUp, Languages } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

export const TopTicker: React.FC = () => {
  const { language, toggleLanguage, t } = useLanguage();

  return (
    <aside aria-label="Quick announcements and contact bar" className="bg-forest-900 text-forest-100 text-xs py-2 px-4 border-b border-forest-800">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
        {/* Left: Hotline & Tagline */}
        <div className="flex items-center gap-4 flex-wrap">
          <a
            href="tel:18001801551"
            className="flex items-center gap-1.5 font-medium text-harvest-400 hover:text-harvest-300 transition-colors"
          >
            <PhoneCall className="w-3.5 h-3.5 text-harvest-400 animate-pulse" />
            <span>{t('hotline')}</span>
          </a>
          <span className="hidden md:inline text-forest-600">|</span>
          <span className="hidden md:inline text-forest-200">
            {language === 'hi' 
              ? '🌾 त्यागी फार्मिंग • उन्नति • ज्ञान • समृद्धि (Grow • Learn • Prosper)' 
              : '🌾 Tyagi Farming • Grow • Learn • Prosper • 50,000+ Farmers'}
          </span>
        </div>

        {/* Right: Weather glimpse & Language Switch */}
        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center gap-1.5 text-forest-200">
            <CloudSun className="w-3.5 h-3.5 text-harvest-400" />
            <span>Meerut / NCR: 24°C Sunny • Ideal for Sowing</span>
          </div>

          <div className="hidden lg:flex items-center gap-1 text-emerald-300">
            <TrendingUp className="w-3.5 h-3.5" />
            <span>Wheat: ₹2,680 (+2.4%)</span>
          </div>

          {/* Language Switcher Button */}
          <button
            onClick={toggleLanguage}
            className="flex items-center gap-1.5 bg-forest-800 hover:bg-forest-700 text-white font-medium px-2.5 py-1 rounded-full border border-forest-600 transition-all text-xs shadow-sm hover:scale-105"
            title="Toggle Hindi / English"
          >
            <Languages className="w-3.5 h-3.5 text-harvest-400" />
            <span>{language === 'en' ? 'हिंदी में बदलें' : 'Switch to English'}</span>
          </button>
        </div>
      </div>
    </aside>
  );
};
