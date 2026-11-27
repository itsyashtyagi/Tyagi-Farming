import React from 'react';
import { Camera, Sparkles, ArrowRight, Heart, Users, ShieldCheck } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { ActiveTab } from '../common/Navbar';

interface FieldGalleryProps {
  setActiveTab: (tab: ActiveTab) => void;
}

export const FieldGallery: React.FC<FieldGalleryProps> = ({ setActiveTab }) => {
  const { language } = useLanguage();

  const stories = [
    {
      id: 'wheat-dawn',
      title: language === 'hi' ? 'स्वर्णमयी प्रभात व गेहूं की फसल' : 'Golden Wheat Fields at Dawn',
      subtitle: language === 'hi' ? 'रबी सीजन 2026 • पश्चिमी उत्तर प्रदेश' : 'Rabi Season • Meerut Agro Belt',
      tag: language === 'hi' ? 'फसल ज्ञान' : 'Farming Knowledge',
      image: '/images/farmer-wheat-sunlight.jpg',
      targetTab: 'knowledge' as ActiveTab,
      quote: language === 'hi' ? '“सुबह की पहली किरण में लहलहाता गेहूं, किसान की मेहनत का सच्चा इनाम।”' : '“Walking through golden stalks at first light—the true reward of farmer toil.”',
      accentColor: 'from-amber-500/80 to-amber-950/90'
    },
    {
      id: 'tractor-tillage',
      title: language === 'hi' ? 'आधुनिक जुताई व भूमि तैयारी' : 'Modern Mechanization & Tillage',
      subtitle: language === 'hi' ? 'महिंद्रा 60HP एवं रोटावेटर' : 'Mahindra 60HP & Heavy Tillage',
      tag: language === 'hi' ? 'कृषि यंत्र स्टोर' : 'Machinery Store',
      image: '/images/tractor-tilling-field.jpg',
      targetTab: 'products' as ActiveTab,
      quote: language === 'hi' ? '“गहरी जुताई और सही समय पर पाटा लगाने से 30% अधिक नमी संचित होती है।”' : '“Timely precision tilling secures 30% superior root zone moisture retention.”',
      accentColor: 'from-forest-600/80 to-forest-950/90'
    },
    {
      id: 'veg-harvest',
      title: language === 'hi' ? 'शुद्ध जैविक सब्जी तुड़ाई व मुस्कान' : 'Farm Fresh Harvest Joy',
      subtitle: language === 'hi' ? 'प्राकृतिक टमाटर व खीरा' : 'Direct Farm Produce',
      tag: language === 'hi' ? 'सीधी फसल मंडी' : 'Farm Marketplace',
      image: '/images/female-farmer-vegetables.jpg',
      targetTab: 'marketplace' as ActiveTab,
      quote: language === 'hi' ? '“बिना दलालों के सीधी बिक्री से हमारी हर टोकरी का पूरा दाम सीधे बैंक में आता है।”' : '“Zero middlemen direct buyer connect ensures fair value for every fresh basket.”',
      accentColor: 'from-emerald-600/80 to-emerald-950/90'
    },
    {
      id: 'precision-spray',
      title: language === 'hi' ? 'स्मार्ट बूम स्प्रेयर व प्रिसिजन फार्मिंग' : 'Precision Boom Automation',
      subtitle: language === 'hi' ? '40 फीट हाइड्रोलिक छिड़काव' : '40ft Smart Coverage Rig',
      tag: language === 'hi' ? 'स्मार्ट फार्मिंग' : 'Smart Farming IoT',
      image: '/images/precision-tractor-smart.jpg',
      targetTab: 'smart' as ActiveTab,
      quote: language === 'hi' ? '“कम समय में एकसमान छिड़काव से कीटनाशक की 40% बचत होती है।”' : '“Anti-drift uniform misting slashes chemical usage by 40% across acres.”',
      accentColor: 'from-sky-600/80 to-sky-950/90'
    },
    {
      id: 'women-coop',
      title: language === 'hi' ? 'महिला किसान समूह व सामूहिक शक्ति' : 'Women Farmer Cooperative',
      subtitle: language === 'hi' ? 'सामूहिक धनिया व हरी पत्तेदार फसल' : 'Coriander Greens Group Harvest',
      tag: language === 'hi' ? 'किसान चौपाल' : 'Farmer Community',
      image: '/images/farmers-community-harvest.jpg',
      targetTab: 'community' as ActiveTab,
      quote: language === 'hi' ? '“एकता में ही किसान की समृद्धि है। समूह में काम करके हम सब आगे बढ़ रहे हैं।”' : '“In agricultural solidarity lies prosperity. Collective grading brings top APMC price.”',
      accentColor: 'from-rose-600/80 to-rose-950/90'
    }
  ];

  return (
    <section className="py-16 bg-white border-b border-slate-200 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-forest-50 text-forest-700 border border-forest-200 mb-2">
              <Camera className="w-3.5 h-3.5 text-forest-600" />
              <span>{language === 'hi' ? 'खेतों से सीधी झलकियां' : 'Life in the Fields'}</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 font-display">
              {language === 'hi' ? 'त्यागी फार्मिंग: भारतीय खेतों की असली तस्वीरें' : 'Stories from the Heart of Indian Agriculture'}
            </h2>
            <p className="text-sm text-slate-600 mt-1 max-w-2xl">
              {language === 'hi'
                ? 'प्रभात की धूप से लेकर शाम की तुड़ाई तक, तकनीक और परिश्रम का संगम जो हर भारतीय किसान को सशक्त बनाता है।'
                : 'Witness modern mechanization, organic harvest joys, and cooperative triumphs across our farmer network.'}
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>100% Real Farm Photography</span>
          </div>
        </div>

        {/* Dynamic 5-Photo Mosaic Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-5">
          
          {/* Item 1: Lone Farmer Wheat Walk (Large 7-col hero card) */}
          <div
            onClick={() => setActiveTab(stories[0].targetTab)}
            className="sm:col-span-2 lg:col-span-7 group relative h-80 sm:h-96 rounded-3xl overflow-hidden cursor-pointer shadow-md hover:shadow-2xl transition-all duration-300"
          >
            <img
              src={stories[0].image}
              alt={stories[0].title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-transparent"></div>

            <div className="absolute top-4 left-4">
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-amber-500 text-slate-950 shadow-md">
                {stories[0].tag}
              </span>
            </div>

            <div className="absolute bottom-6 left-6 right-6 text-white space-y-2">
              <span className="text-xs text-amber-300 font-semibold">{stories[0].subtitle}</span>
              <h3 className="text-2xl sm:text-3xl font-black font-display leading-tight">
                {stories[0].title}
              </h3>
              <p className="text-xs sm:text-sm text-slate-200 italic line-clamp-2">
                {stories[0].quote}
              </p>
              <div className="pt-2 flex items-center gap-1.5 text-xs font-bold text-amber-300 group-hover:translate-x-1.5 transition-transform">
                <span>{language === 'hi' ? 'फसल ज्ञान संदर्शिका देखें' : 'Explore Crop Guide'}</span>
                <ArrowRight className="w-4 h-4" />
              </div>
            </div>
          </div>

          {/* Item 2: Tractor Tilling Field (5-col card) */}
          <div
            onClick={() => setActiveTab(stories[1].targetTab)}
            className="sm:col-span-2 lg:col-span-5 group relative h-80 sm:h-96 rounded-3xl overflow-hidden cursor-pointer shadow-md hover:shadow-2xl transition-all duration-300"
          >
            <img
              src={stories[1].image}
              alt={stories[1].title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-transparent"></div>

            <div className="absolute top-4 left-4">
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-forest-600 text-white shadow-md">
                {stories[1].tag}
              </span>
            </div>

            <div className="absolute bottom-6 left-6 right-6 text-white space-y-1.5">
              <span className="text-xs text-emerald-300 font-semibold">{stories[1].subtitle}</span>
              <h3 className="text-xl sm:text-2xl font-black font-display leading-tight">
                {stories[1].title}
              </h3>
              <p className="text-xs text-slate-200 italic line-clamp-2">
                {stories[1].quote}
              </p>
              <div className="pt-2 flex items-center gap-1.5 text-xs font-bold text-emerald-300 group-hover:translate-x-1.5 transition-transform">
                <span>{language === 'hi' ? 'ट्रैक्टर व उपकरण देखें' : 'View Machinery'}</span>
                <ArrowRight className="w-4 h-4" />
              </div>
            </div>
          </div>

          {/* Item 3: Female Farmer Harvest (4-col card) */}
          <div
            onClick={() => setActiveTab(stories[2].targetTab)}
            className="lg:col-span-4 group relative h-80 rounded-3xl overflow-hidden cursor-pointer shadow-md hover:shadow-2xl transition-all duration-300"
          >
            <img
              src={stories[2].image}
              alt={stories[2].title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-transparent"></div>

            <div className="absolute top-4 left-4">
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-600 text-white shadow-md">
                {stories[2].tag}
              </span>
            </div>

            <div className="absolute bottom-6 left-6 right-6 text-white space-y-1.5">
              <span className="text-xs text-emerald-300 font-semibold">{stories[2].subtitle}</span>
              <h3 className="text-lg font-black font-display leading-tight">
                {stories[2].title}
              </h3>
              <p className="text-xs text-slate-200 italic line-clamp-2">
                {stories[2].quote}
              </p>
              <div className="pt-2 flex items-center gap-1.5 text-xs font-bold text-emerald-300 group-hover:translate-x-1.5 transition-transform">
                <span>{language === 'hi' ? 'सब्जी बाजार देखें' : 'Buy Fresh Crops'}</span>
                <ArrowRight className="w-4 h-4" />
              </div>
            </div>
          </div>

          {/* Item 4: Precision Boom Sprayer (4-col card) */}
          <div
            onClick={() => setActiveTab(stories[3].targetTab)}
            className="lg:col-span-4 group relative h-80 rounded-3xl overflow-hidden cursor-pointer shadow-md hover:shadow-2xl transition-all duration-300"
          >
            <img
              src={stories[3].image}
              alt={stories[3].title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-transparent"></div>

            <div className="absolute top-4 left-4">
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-sky-600 text-white shadow-md">
                {stories[3].tag}
              </span>
            </div>

            <div className="absolute bottom-6 left-6 right-6 text-white space-y-1.5">
              <span className="text-xs text-sky-300 font-semibold">{stories[3].subtitle}</span>
              <h3 className="text-lg font-black font-display leading-tight">
                {stories[3].title}
              </h3>
              <p className="text-xs text-slate-200 italic line-clamp-2">
                {stories[3].quote}
              </p>
              <div className="pt-2 flex items-center gap-1.5 text-xs font-bold text-sky-300 group-hover:translate-x-1.5 transition-transform">
                <span>{language === 'hi' ? 'स्मार्ट टूल्स देखें' : 'Precision Advisory'}</span>
                <ArrowRight className="w-4 h-4" />
              </div>
            </div>
          </div>

          {/* Item 5: Women Cooperative Harvest (4-col card) */}
          <div
            onClick={() => setActiveTab(stories[4].targetTab)}
            className="lg:col-span-4 group relative h-80 rounded-3xl overflow-hidden cursor-pointer shadow-md hover:shadow-2xl transition-all duration-300"
          >
            <img
              src={stories[4].image}
              alt={stories[4].title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-transparent"></div>

            <div className="absolute top-4 left-4">
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-rose-600 text-white shadow-md">
                {stories[4].tag}
              </span>
            </div>

            <div className="absolute bottom-6 left-6 right-6 text-white space-y-1.5">
              <span className="text-xs text-rose-300 font-semibold">{stories[4].subtitle}</span>
              <h3 className="text-lg font-black font-display leading-tight">
                {stories[4].title}
              </h3>
              <p className="text-xs text-slate-200 italic line-clamp-2">
                {stories[4].quote}
              </p>
              <div className="pt-2 flex items-center gap-1.5 text-xs font-bold text-rose-300 group-hover:translate-x-1.5 transition-transform">
                <span>{language === 'hi' ? 'किसान चौपाल में जुड़ें' : 'Join Community'}</span>
                <ArrowRight className="w-4 h-4" />
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
