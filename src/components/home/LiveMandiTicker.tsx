import React from 'react';
import { TrendingUp, ArrowUpRight, ArrowDownRight, Clock } from 'lucide-react';
import { MANDI_PRICES_DATA } from '../../data/mandiData';
import { useLanguage } from '../../context/LanguageContext';
import { ActiveTab } from '../common/Navbar';

interface LiveMandiTickerProps {
  setActiveTab: (tab: ActiveTab) => void;
}

export const LiveMandiTicker: React.FC<LiveMandiTickerProps> = ({ setActiveTab }) => {
  const { language } = useLanguage();

  return (
    <div className="bg-slate-900 text-white py-4 border-y border-slate-800 overflow-hidden shadow-inner">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header row */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping"></span>
            <span className="text-xs uppercase tracking-wider font-bold text-emerald-400 flex items-center gap-1.5">
              <TrendingUp className="w-3.5 h-3.5" />
              {language === 'hi' ? 'लाइव मंडी भाव (आज के मॉडल रेट)' : 'Live Mandi Bhav (Today’s Modal Rates)'}
            </span>
          </div>

          <button
            onClick={() => setActiveTab('mandi')}
            className="text-xs font-semibold text-harvest-400 hover:text-harvest-300 flex items-center gap-1 transition-colors"
          >
            <span>{language === 'hi' ? 'सभी 250+ मंडियों के भाव देखें' : 'View All 250+ Mandis'}</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Ticker Cards Horizontal Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {MANDI_PRICES_DATA.slice(0, 6).map(item => {
            const isPositive = item.changePercent >= 0;
            return (
              <div
                key={item.id}
                onClick={() => setActiveTab('mandi')}
                className="bg-slate-800/80 hover:bg-slate-800 border border-slate-700/80 rounded-xl p-3 cursor-pointer transition-all hover:scale-105 group"
              >
                <div className="flex justify-between items-start mb-1">
                  <span className="text-xs font-bold text-slate-200 group-hover:text-harvest-400 truncate">
                    {language === 'hi' ? item.hindiName.split(' ')[0] : item.cropName.split(' ')[0]}
                  </span>
                  <span
                    className={`text-[10px] font-bold px-1.5 py-0.5 rounded flex items-center gap-0.5 ${
                      isPositive
                        ? 'bg-emerald-950/80 text-emerald-400 border border-emerald-800'
                        : 'bg-red-950/80 text-red-400 border border-red-800'
                    }`}
                  >
                    {isPositive ? <ArrowUpRight className="w-2.5 h-2.5" /> : <ArrowDownRight className="w-2.5 h-2.5" />}
                    {isPositive ? `+${item.changePercent}%` : `${item.changePercent}%`}
                  </span>
                </div>

                <div className="text-base font-extrabold text-white">
                  ₹{item.modalPrice.toLocaleString('en-IN')}
                </div>

                <div className="flex items-center justify-between text-[11px] text-slate-400 mt-1">
                  <span className="truncate">{item.marketName.split(' ')[0]}</span>
                  <span className="text-[10px] text-slate-500">/Qtl</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
};
