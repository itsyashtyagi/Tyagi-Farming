import React, { useState } from 'react';
import { 
  BookOpen, 
  Search, 
  Filter, 
  Calendar, 
  Droplets, 
  ArrowRight, 
  Sprout, 
  FileText,
  Clock,
  Sparkles
} from 'lucide-react';
import { CROPS_DATA } from '../../data/cropsData';
import { CropGuide } from '../../types';
import { useLanguage } from '../../context/LanguageContext';
import { CropDetailModal } from './CropDetailModal';

export const FarmingKnowledge: React.FC = () => {
  const { language } = useLanguage();
  const [selectedCrop, setSelectedCrop] = useState<CropGuide | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [seasonFilter, setSeasonFilter] = useState<'All' | 'Kharif' | 'Rabi' | 'Zaid' | 'Perennial'>('All');
  const [categoryFilter, setCategoryFilter] = useState<string>('All');

  const filteredCrops = CROPS_DATA.filter(crop => {
    const matchesSearch = 
      crop.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      crop.hindiName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      crop.shortDesc.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesSeason = seasonFilter === 'All' || crop.season === seasonFilter;
    const matchesCategory = categoryFilter === 'All' || crop.category === categoryFilter;

    return matchesSearch && matchesSeason && matchesCategory;
  });

  return (
    <div className="py-10 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Module Header Banner */}
        <div className="bg-gradient-to-r from-forest-900 via-forest-800 to-forest-950 text-white rounded-3xl p-8 sm:p-10 mb-10 shadow-xl relative overflow-hidden">
          <div className="absolute -right-20 -bottom-20 w-72 h-72 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"></div>

          <div className="max-w-3xl space-y-4 relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-forest-700 text-harvest-300 border border-forest-600">
              <Sprout className="w-3.5 h-3.5" />
              <span>Module 1 • Agri Knowledge Hub</span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-extrabold font-display">
              {language === 'hi' ? 'फसल ज्ञान एवं खेती संदर्शिका' : 'Farming Knowledge & Crop Tutorials'}
            </h1>

            <p className="text-sm sm:text-base text-forest-100/90 leading-relaxed">
              {language === 'hi'
                ? 'वैज्ञानिक बुवाई विधियां, मिट्टी की तैयारी, उर्वरक की संतुलित मात्रा, सिंचाई प्रबंधन एवं कीट व रोग रोकथाम की प्रामाणिक जानकारी।'
                : 'Comprehensive cultivation manuals, seasonal sowing schedules, balanced nutrient fertigation, and proactive pest prevention techniques.'}
            </p>
          </div>
        </div>

        {/* Search & Filter Bar */}
        <div className="bg-white p-4 sm:p-6 rounded-2xl shadow-sm border border-slate-200 mb-8 space-y-4">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            
            {/* Search Input */}
            <div className="relative w-full md:w-96">
              <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder={language === 'hi' ? 'फसल खोजें (जैसे: गेहूं, धान, सरसों, गन्ना)...' : 'Search crop by name, variety, or season...'}
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-forest-500 focus:bg-white focus:outline-none transition-all"
              />
            </div>

            {/* Season Filter Pills */}
            <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-1 md:pb-0">
              {(['All', 'Rabi', 'Kharif', 'Zaid', 'Perennial'] as const).map(season => (
                <button
                  key={season}
                  onClick={() => setSeasonFilter(season)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                    seasonFilter === season
                      ? 'bg-forest-600 text-white shadow-sm'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {season === 'All' ? (language === 'hi' ? 'सभी मौसम' : 'All Seasons') : `${season}`}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Crops Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredCrops.map(crop => (
            <div
              key={crop.id}
              onClick={() => setSelectedCrop(crop)}
              className="group bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between cursor-pointer"
            >
              <div>
                {/* Crop Image */}
                <div className="relative h-48 w-full overflow-hidden bg-slate-100">
                  <img
                    src={crop.image}
                    alt={crop.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-3 left-3 flex gap-2">
                    <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-forest-900/90 text-white backdrop-blur-sm">
                      {crop.season}
                    </span>
                    <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-white/95 text-slate-800 shadow-sm">
                      {crop.category}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5 space-y-3">
                  <h3 className="text-xl font-bold text-slate-900 group-hover:text-forest-700 transition-colors font-display">
                    {language === 'hi' ? crop.hindiName : crop.name}
                  </h3>

                  <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                    {crop.shortDesc}
                  </p>

                  {/* Highlights Strip */}
                  <div className="grid grid-cols-2 gap-2 pt-2 text-xs">
                    <div className="bg-slate-50 p-2 rounded-lg border border-slate-100">
                      <span className="text-[10px] text-slate-400 block font-semibold">Sowing Time</span>
                      <span className="font-bold text-slate-700 truncate block">{crop.sowingPeriod}</span>
                    </div>

                    <div className="bg-slate-50 p-2 rounded-lg border border-slate-100">
                      <span className="text-[10px] text-slate-400 block font-semibold">Est. Yield</span>
                      <span className="font-bold text-forest-700 truncate block">{crop.expectedYield.split('/')[0]}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <div className="p-5 pt-0">
                <button
                  onClick={() => setSelectedCrop(crop)}
                  className="w-full py-2.5 bg-forest-50 group-hover:bg-forest-600 text-forest-700 group-hover:text-white font-bold text-xs rounded-xl flex items-center justify-center gap-2 transition-all duration-200"
                >
                  <FileText className="w-4 h-4" />
                  <span>{language === 'hi' ? 'सम्पूर्ण फसल गाइड देखें' : 'View Full Crop Manual'}</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Crop Detail Modal */}
      <CropDetailModal
        crop={selectedCrop}
        onClose={() => setSelectedCrop(null)}
      />
    </div>
  );
};
