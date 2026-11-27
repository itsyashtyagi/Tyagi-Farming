import React from 'react';
import { 
  BookOpen, 
  TrendingUp, 
  ShoppingBag, 
  Store, 
  Cpu, 
  Users, 
  ArrowRight,
  Sparkles,
  ChevronRight
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { ActiveTab } from '../common/Navbar';

interface ModuleCardGridProps {
  setActiveTab: (tab: ActiveTab) => void;
}

export const ModuleCardGrid: React.FC<ModuleCardGridProps> = ({ setActiveTab }) => {
  const { language } = useLanguage();

  const modules = [
    {
      id: 'knowledge' as ActiveTab,
      title: language === 'hi' ? 'फसल ज्ञान व गाइड' : 'Farming Knowledge',
      hindiSubtitle: 'फसल संदर्शिका, मौसमी खेती व वीडियो ट्यूटोरियल',
      subtitle: 'Crop guides, seasonal farming and tutorials',
      description: language === 'hi'
        ? 'गेहूं, बासमती धान, गन्ना और सरसों की वैज्ञानिक बुवाई विधि, उर्वरक खुराक और कीट उपचार संदर्शिका।'
        : 'Detailed sowing periods, water & soil requirements, and disease cures for major Rabi, Kharif, and Zaid crops.',
      icon: BookOpen,
      badge: language === 'hi' ? '85+ फसल गाइड' : '85+ Crop Guides',
      themeColor: 'from-emerald-600 to-emerald-800',
      accentBg: 'bg-emerald-50 text-emerald-700 border-emerald-200',
      tagColor: 'text-emerald-600',
      actionLabel: language === 'hi' ? 'फसल ज्ञान देखें' : 'Explore Guides'
    },
    {
      id: 'mandi' as ActiveTab,
      title: language === 'hi' ? 'दैनिक मंडी भाव' : 'Market Prices (Mandi Bhav)',
      hindiSubtitle: 'दैनिक मंडी भाव, आवक व 7 दिवसीय ग्राफ',
      subtitle: 'Daily mandi prices and crop rates',
      description: language === 'hi'
        ? 'आजादपुर, करनाल, मेरठ, इंदौर व लासलगांव सहित 250+ मंडियों के न्यूनतम, अधिकतम व मॉडल भाव लाइव देखें।'
        : 'Real-time APMC mandi prices with daily arrival volume, historical price trend graphs, and SMS alerts.',
      icon: TrendingUp,
      badge: language === 'hi' ? 'लाइव एपीएमसी' : 'Live APMC Data',
      themeColor: 'from-amber-600 to-amber-800',
      accentBg: 'bg-amber-50 text-amber-700 border-amber-200',
      tagColor: 'text-amber-600',
      actionLabel: language === 'hi' ? 'मंडी भाव ट्रैक करें' : 'Track Mandi Rates'
    },
    {
      id: 'marketplace' as ActiveTab,
      title: language === 'hi' ? 'किसान डायरेक्ट मंडी' : 'Farm Marketplace',
      hindiSubtitle: 'खरीदारों को सीधे फसल बेचें (बिना बिचौलिए)',
      subtitle: 'Sell crops directly to buyers',
      description: language === 'hi'
        ? 'मिलर्स, प्रोसेसर्स और थोक व्यापारियों को बिना किसी दलाली के सीधे अपनी फसल बेचें। अपना मूल्य स्वयं तय करें।'
        : 'Connect verified farmers directly with grain millers, organic retail chains, and exporters at 0% commission.',
      icon: ShoppingBag,
      badge: language === 'hi' ? 'सीधी बिक्री' : 'Direct Farm-to-Table',
      themeColor: 'from-forest-700 to-forest-900',
      accentBg: 'bg-forest-50 text-forest-700 border-forest-200',
      tagColor: 'text-forest-700',
      actionLabel: language === 'hi' ? 'फसल बाजार खोलें' : 'Sell or Buy Harvest'
    },
    {
      id: 'products' as ActiveTab,
      title: language === 'hi' ? 'कृषि स्टोर व उत्पाद' : 'Farming Products',
      hindiSubtitle: 'प्रमाणित बीज, नैनो उर्वरक व कृषि यंत्र',
      subtitle: 'Seeds, fertilizers, equipment',
      description: language === 'hi'
        ? 'श्रीराम सुपर 303 बीज, इफको नैनो यूरिया, केंचुआ खाद, 16L बैटरी स्प्रेयर और ड्रिप सिंचाई किट सीधे खेत पर मंगवाएं।'
        : 'Shop 100% genuine certified seeds, bio-fertilizers, battery knapsack sprayers, and micro-irrigation systems.',
      icon: Store,
      badge: language === 'hi' ? 'खेत पर डिलीवरी' : 'Doorstep Farm Delivery',
      themeColor: 'from-sky-700 to-sky-900',
      accentBg: 'bg-sky-50 text-sky-700 border-sky-200',
      tagColor: 'text-sky-700',
      actionLabel: language === 'hi' ? 'स्टोर से ऑर्डर करें' : 'Browse Agri Store'
    },
    {
      id: 'smart' as ActiveTab,
      title: language === 'hi' ? 'स्मार्ट फार्मिंग व आईओटी' : 'Smart Farming',
      hindiSubtitle: 'सटीक मौसम, स्मार्ट सिंचाई व एआई फसल डॉक्टर',
      subtitle: 'Weather, irrigation and crop monitoring',
      description: language === 'hi'
        ? 'कीटनाशक छिड़काव के लिए मौसम उपयुक्तता सूचकांक, एआई पत्ता रोग स्कैनर और पानी की बचत हेतु सिंचाई कैलकुलेटर।'
        : 'Hyperlocal weather forecasting, spray safety advisory, IoT soil health insights, and instant AI crop disease scanner.',
      icon: Cpu,
      badge: language === 'hi' ? 'एआई व आईओटी' : 'AI & IoT Powered',
      themeColor: 'from-indigo-600 to-indigo-800',
      accentBg: 'bg-indigo-50 text-indigo-700 border-indigo-200',
      tagColor: 'text-indigo-600',
      actionLabel: language === 'hi' ? 'स्मार्ट टूल्स लॉन्च करें' : 'Launch Smart Tools'
    },
    {
      id: 'community' as ActiveTab,
      title: language === 'hi' ? 'किसान चौपाल' : 'Farmer Community',
      hindiSubtitle: 'किसानों से जुड़ें और अनुभव साझा करें',
      subtitle: 'Connect farmers and share experiences',
      description: language === 'hi'
        ? '50,000+ प्रगतिशील किसानों से जुड़ें। खेती की समस्याएं पूछें, ड्रिप व जैविक खेती के अनुभव और सुझाव साझा करें।'
        : 'Join India’s premier progressive grower discussion forum. Ask questions, get peer answers, and share harvest milestones.',
      icon: Users,
      badge: language === 'hi' ? '50,000+ किसान' : '50,000+ Members',
      themeColor: 'from-rose-600 to-rose-800',
      accentBg: 'bg-rose-50 text-rose-700 border-rose-200',
      tagColor: 'text-rose-600',
      actionLabel: language === 'hi' ? 'चौपाल में शामिल हों' : 'Join Discussion'
    }
  ];

  return (
    <section className="py-16 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-forest-100 text-forest-800 border border-forest-200">
            <Sparkles className="w-3.5 h-3.5 text-forest-600" />
            <span>{language === 'hi' ? 'समग्र कृषि समाधान' : 'Unified Agricultural Modules'}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight font-display">
            {language === 'hi' ? 'त्यागी फार्मिंग के 6 प्रमुख स्तंभ' : 'The 6 Pillars of Tyagi Farming'}
          </h2>
          <p className="text-base text-slate-600 leading-relaxed">
            {language === 'hi'
              ? 'वैज्ञानिक विधि से बुवाई से लेकर उचित मूल्य पर बिक्री तक, प्रत्येक मॉड्यूल भारतीय किसान की जरूरत के अनुसार तैयार किया गया है।'
              : 'From scientific sowing and smart crop health monitoring to verified direct selling and farm-gate supply delivery.'}
          </p>
        </div>

        {/* 6 Core Modules Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {modules.map(module => {
            const Icon = module.icon;
            return (
              <div
                key={module.id}
                onClick={() => setActiveTab(module.id)}
                className="group bg-white rounded-2xl p-6 sm:p-7 border border-slate-200/90 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between cursor-pointer relative overflow-hidden"
              >
                {/* Top Corner Subtle Accent */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-slate-100 to-transparent rounded-bl-full -mr-6 -mt-6 group-hover:scale-125 transition-transform duration-300"></div>

                <div>
                  {/* Badge & Icon Row */}
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-13 h-13 rounded-2xl bg-gradient-to-br from-forest-600 to-forest-800 flex items-center justify-center text-white shadow-md shadow-forest-600/20 group-hover:scale-110 transition-transform">
                      <Icon className="w-6 h-6 text-harvest-300" />
                    </div>
                    <span className={`text-[11px] font-bold px-3 py-1 rounded-full border ${module.accentBg}`}>
                      {module.badge}
                    </span>
                  </div>

                  {/* Title & Subtitle */}
                  <h3 className="text-xl font-bold text-slate-900 group-hover:text-forest-700 transition-colors font-display mb-1">
                    {module.title}
                  </h3>
                  <p className="text-xs font-semibold text-harvest-700 mb-3">
                    {language === 'hi' ? module.hindiSubtitle : module.subtitle}
                  </p>

                  {/* Description */}
                  <p className="text-sm text-slate-600 leading-relaxed mb-6">
                    {module.description}
                  </p>
                </div>

                {/* Footer Action Button */}
                <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-sm font-bold text-forest-700 group-hover:text-forest-800 flex items-center gap-1.5 transition-colors">
                    <span>{module.actionLabel}</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
                  </span>
                  <div className="w-8 h-8 rounded-full bg-forest-50 text-forest-700 flex items-center justify-center group-hover:bg-forest-600 group-hover:text-white transition-colors">
                    <ChevronRight className="w-4 h-4" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
