import React from 'react';
import { Users, TrendingUp, BookOpen, PackageCheck, Award, ShieldCheck } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

export const QuickStats: React.FC = () => {
  const { language } = useLanguage();

  const stats = [
    {
      icon: Users,
      value: '50,000+',
      label: language === 'hi' ? 'सक्रिय किसान परिवार' : 'Active Registered Farmers',
      detail: language === 'hi' ? 'उत्तर व मध्य भारत में' : 'Across UP, HR, PB, RJ, MP'
    },
    {
      icon: TrendingUp,
      value: '250+',
      label: language === 'hi' ? 'लाइव एपीएमसी मंडियां' : 'Live APMC Mandis',
      detail: language === 'hi' ? 'दैनिक भाव अपडेट' : 'Real-time Daily Price Feeds'
    },
    {
      icon: BookOpen,
      value: '85+',
      label: language === 'hi' ? 'वैज्ञानिक फसल गाइड' : 'Expert Crop Guides',
      detail: language === 'hi' ? 'बुवाई से कटाई तक' : 'From Sowing to Storage'
    },
    {
      icon: PackageCheck,
      value: '10,000+',
      label: language === 'hi' ? 'कुंतल सीधी फसल बिक्री' : 'Quintals Traded Directly',
      detail: language === 'hi' ? '0% दलाली व कमीशन' : 'Zero Middlemen Commission'
    }
  ];

  return (
    <div className="bg-white py-12 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div 
                key={idx} 
                className="bg-forest-50/50 hover:bg-forest-50 p-6 rounded-2xl border border-forest-100 transition-all hover:shadow-md"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-xl bg-forest-600 text-white flex items-center justify-center shadow-sm">
                    <Icon className="w-5 h-5 text-harvest-300" />
                  </div>
                  <span className="text-2xl sm:text-3xl font-black text-forest-900 font-display">
                    {item.value}
                  </span>
                </div>
                <h4 className="font-bold text-slate-800 text-sm mb-0.5">
                  {item.label}
                </h4>
                <p className="text-xs text-slate-500 font-medium">
                  {item.detail}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
};
