import React from 'react';
import { AlertTriangle, CloudSun, ArrowRight, ShieldCheck } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { ActiveTab } from '../common/Navbar';

interface AdvisoryBannerProps {
  setActiveTab: (tab: ActiveTab) => void;
}

export const AdvisoryBanner: React.FC<AdvisoryBannerProps> = ({ setActiveTab }) => {
  const { language } = useLanguage();

  return (
    <div className="bg-gradient-to-r from-amber-500 via-harvest-500 to-amber-600 text-slate-900 py-6 px-4 sm:px-6 shadow-md">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        
        <div className="flex items-start sm:items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-slate-900 text-harvest-400 flex items-center justify-center shrink-0 shadow-sm">
            <AlertTriangle className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-black uppercase tracking-wider bg-slate-900 text-white px-2.5 py-0.5 rounded-full">
                {language === 'hi' ? 'तात्कालिक कृषि परामर्श' : 'Live Agri Advisory'}
              </span>
              <span className="text-xs font-bold text-slate-900">
                {language === 'hi' ? 'रबी सीजन 2026' : 'Rabi Season Advisory'}
              </span>
            </div>
            <p className="text-sm font-semibold text-slate-900 mt-1">
              {language === 'hi'
                ? 'गेहूं की सीआरआई (CRI) सिंचाई 21-25 दिनों में करें। सरसों में एफिड (माहूं) कीट की निगरानी रखें। मौसम छिड़काव हेतु अनुकूल है।'
                : 'Crown Root Initiation (CRI) stage irrigation vital for Wheat at 21-25 days. Monitor Mustard for aphid outbreak. Weather is ideal for spray.'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={() => setActiveTab('smart')}
            className="flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs uppercase tracking-wide px-4 py-2.5 rounded-xl shadow transition-all hover:scale-105"
          >
            <span>{language === 'hi' ? 'मौसम व स्प्रे एडवाइजरी' : 'Weather & Spray Guide'}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </div>
  );
};
