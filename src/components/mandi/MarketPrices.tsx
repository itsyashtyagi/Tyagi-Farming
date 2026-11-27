import React, { useState } from 'react';
import { 
  TrendingUp, 
  Search, 
  Filter, 
  ArrowUpRight, 
  ArrowDownRight, 
  Bell, 
  MapPin, 
  Calendar, 
  Package, 
  BarChart3,
  Sparkles,
  ChevronRight
} from 'lucide-react';
import { MANDI_PRICES_DATA } from '../../data/mandiData';
import { MandiPrice } from '../../types';
import { useLanguage } from '../../context/LanguageContext';
import { PriceTrendChart } from './PriceTrendChart';
import { SetAlertModal } from './SetAlertModal';

export const MarketPrices: React.FC = () => {
  const { language } = useLanguage();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedState, setSelectedState] = useState<string>('All');
  const [activeMandi, setActiveMandi] = useState<MandiPrice>(MANDI_PRICES_DATA[0]);
  const [alertModalOpen, setAlertModalOpen] = useState(false);

  const states = ['All', 'Delhi', 'Uttar Pradesh', 'Haryana', 'Madhya Pradesh', 'Maharashtra', 'Gujarat', 'Karnataka'];

  const filteredPrices = MANDI_PRICES_DATA.filter(item => {
    const matchesSearch = 
      item.cropName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.hindiName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.marketName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.district.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.state.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesState = selectedState === 'All' || item.state === selectedState;
    return matchesSearch && matchesState;
  });

  return (
    <div className="py-10 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Module Header Banner */}
        <div className="bg-gradient-to-r from-amber-700 via-harvest-600 to-amber-800 text-white rounded-3xl p-8 sm:p-10 mb-10 shadow-xl relative overflow-hidden">
          <div className="absolute -right-20 -bottom-20 w-72 h-72 bg-white/10 rounded-full blur-3xl pointer-events-none"></div>

          <div className="max-w-3xl space-y-4 relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-amber-900/60 text-harvest-200 border border-amber-500/40">
              <TrendingUp className="w-3.5 h-3.5" />
              <span>Module 2 • Daily Mandi Tracker</span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-extrabold font-display">
              {language === 'hi' ? 'दैनिक मंडी भाव एवं फसल दरें' : 'Daily Mandi Prices & APMC Crop Rates'}
            </h1>

            <p className="text-sm sm:text-base text-amber-50 leading-relaxed">
              {language === 'hi'
                ? 'देशभर की प्रमुख एपीएमसी कृषि उपज मंडियों के दैनिक न्यूनतम, अधिकतम एवं मॉडल भाव। 7 दिनों का मूल्य रुझान और निशुल्क भाव अलर्ट।'
                : 'Real-time arrival quantities, modal price benchmarks, 7-day volatility trends, and custom SMS alerts to maximize farm profits.'}
            </p>
          </div>
        </div>

        {/* Top Active Mandi Highlight & Chart Section */}
        {activeMandi && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-10">
            {/* Left 2 Cols: Active Mandi Spotlight Card */}
            <div className="lg:col-span-2 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-emerald-500 animate-ping"></span>
                    <span className="text-xs uppercase font-bold text-slate-500 tracking-wider">
                      Selected Commodity Spotlight
                    </span>
                  </div>

                  <span className="text-xs font-semibold text-slate-400 flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{activeMandi.date}</span>
                  </span>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100">
                  <div>
                    <h2 className="text-2xl sm:text-3xl font-black text-slate-900 font-display">
                      {language === 'hi' ? activeMandi.hindiName : activeMandi.cropName}
                    </h2>
                    <p className="text-sm text-slate-500 flex items-center gap-1.5 mt-1">
                      <MapPin className="w-4 h-4 text-forest-600" />
                      <span>{activeMandi.marketName}, {activeMandi.district} ({activeMandi.state})</span>
                    </p>
                  </div>

                  <div className="bg-forest-50 p-4 rounded-2xl border border-forest-100 text-right">
                    <span className="text-xs text-forest-700 font-semibold block">Modal Rate (मुख्य भाव)</span>
                    <span className="text-3xl font-black text-forest-800">
                      ₹{activeMandi.modalPrice.toLocaleString('en-IN')}
                    </span>
                    <span className="text-xs text-slate-500 block">per Quintal</span>
                  </div>
                </div>

                {/* 3 Metric Mini Cards */}
                <div className="grid grid-cols-3 gap-3 pt-6">
                  <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                    <span className="text-[11px] text-slate-400 block font-semibold">Min Price</span>
                    <span className="font-bold text-slate-800 text-sm">₹{activeMandi.minPrice}</span>
                  </div>

                  <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                    <span className="text-[11px] text-slate-400 block font-semibold">Max Price</span>
                    <span className="font-bold text-slate-800 text-sm">₹{activeMandi.maxPrice}</span>
                  </div>

                  <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                    <span className="text-[11px] text-slate-400 block font-semibold">Daily Arrival</span>
                    <span className="font-bold text-forest-700 text-sm truncate block">{activeMandi.arrivalQuantity}</span>
                  </div>
                </div>
              </div>

              {/* Set Alert Trigger CTA */}
              <div className="pt-6 mt-6 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs text-slate-500">
                  {language === 'hi' ? 'इस फसल के दैनिक भाव अपने फोन पर पाएं' : 'Get daily morning rate alerts directly on WhatsApp or SMS'}
                </span>

                <button
                  onClick={() => setAlertModalOpen(true)}
                  className="flex items-center gap-2 px-4 py-2 bg-forest-600 hover:bg-forest-700 text-white font-bold text-xs rounded-xl shadow-sm transition-all"
                >
                  <Bell className="w-4 h-4 text-harvest-300" />
                  <span>{language === 'hi' ? 'निशुल्क भाव अलर्ट लगाएं' : 'Set Free Rate Alert'}</span>
                </button>
              </div>
            </div>

            {/* Right 1 Col: Visual 7-day Trend Chart */}
            <div className="flex flex-col justify-between">
              <PriceTrendChart
                cropName={activeMandi.cropName}
                history={activeMandi.history}
                unit={activeMandi.unit}
              />

              <div className="mt-4 bg-amber-50 rounded-2xl p-4 border border-amber-200 text-xs text-amber-900 space-y-1">
                <strong className="block font-bold">💡 Mandi Trader Tip:</strong>
                <p>
                  {language === 'hi'
                    ? '12% से कम नमी वाले सूखे दानों पर 80-120 रुपये प्रति कुंतल का प्रीमियम भाव मिल रहा है।'
                    : 'Grains dried below 12% moisture consistently fetch ₹80 - ₹120 / quintal premium across APMCs.'}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Filter & Search Bar */}
        <div className="bg-white p-4 sm:p-6 rounded-2xl shadow-sm border border-slate-200 mb-8 space-y-4">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            {/* Search Input */}
            <div className="relative w-full md:w-96">
              <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder={language === 'hi' ? 'मंडी, फसल, जिला या राज्य खोजें...' : 'Search crop, mandi, district or state...'}
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-forest-500 focus:bg-white focus:outline-none transition-all"
              />
            </div>

            {/* State Filter Dropdown & Pills */}
            <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-1 md:pb-0">
              {states.map(st => (
                <button
                  key={st}
                  onClick={() => setSelectedState(st)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                    selectedState === st
                      ? 'bg-amber-600 text-white shadow-sm'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {st === 'All' ? (language === 'hi' ? 'सभी राज्य' : 'All States') : st}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Mandi Rates Table / Cards Grid */}
        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-500 uppercase tracking-wider font-bold border-b border-slate-200">
                <tr>
                  <th className="py-4 px-6">{language === 'hi' ? 'फसल व किस्म' : 'Commodity & Variety'}</th>
                  <th className="py-4 px-6">{language === 'hi' ? 'मंडी व राज्य' : 'Mandi & State'}</th>
                  <th className="py-4 px-6">{language === 'hi' ? 'मॉडल भाव' : 'Modal Price'}</th>
                  <th className="py-4 px-6">{language === 'hi' ? 'न्यूनतम / अधिकतम' : 'Min / Max Price'}</th>
                  <th className="py-4 px-6">{language === 'hi' ? 'दैनिक रुझान' : '24h Trend'}</th>
                  <th className="py-4 px-6 text-right">{language === 'hi' ? 'कार्रवाई' : 'Action'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredPrices.map(item => {
                  const isPositive = item.changePercent >= 0;
                  const isSelected = activeMandi?.id === item.id;
                  return (
                    <tr
                      key={item.id}
                      onClick={() => setActiveMandi(item)}
                      className={`hover:bg-forest-50/60 transition-colors cursor-pointer ${
                        isSelected ? 'bg-forest-50/80 font-medium' : ''
                      }`}
                    >
                      <td className="py-4 px-6">
                        <div className="font-bold text-slate-900 text-sm">
                          {language === 'hi' ? item.hindiName : item.cropName}
                        </div>
                        <div className="text-slate-500 text-[11px]">{item.variety}</div>
                      </td>

                      <td className="py-4 px-6">
                        <div className="font-semibold text-slate-800">{item.marketName}</div>
                        <div className="text-slate-500 text-[11px]">{item.district}, {item.state}</div>
                      </td>

                      <td className="py-4 px-6">
                        <div className="text-base font-extrabold text-forest-700">
                          ₹{item.modalPrice.toLocaleString('en-IN')}
                        </div>
                        <div className="text-slate-400 text-[10px]">per quintal</div>
                      </td>

                      <td className="py-4 px-6 text-slate-600">
                        <span>₹{item.minPrice} - ₹{item.maxPrice}</span>
                      </td>

                      <td className="py-4 px-6">
                        <span
                          className={`inline-flex items-center gap-0.5 px-2 py-0.5 rounded text-xs font-bold ${
                            isPositive
                              ? 'bg-emerald-100 text-emerald-800'
                              : 'bg-red-100 text-red-800'
                          }`}
                        >
                          {isPositive ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                          {isPositive ? `+${item.changePercent}%` : `${item.changePercent}%`}
                        </span>
                      </td>

                      <td className="py-4 px-6 text-right">
                        <button
                          onClick={e => {
                            e.stopPropagation();
                            setActiveMandi(item);
                            setAlertModalOpen(true);
                          }}
                          className="px-3 py-1.5 bg-slate-100 hover:bg-forest-600 hover:text-white text-slate-700 rounded-lg text-xs font-bold transition-colors inline-flex items-center gap-1"
                        >
                          <Bell className="w-3 h-3" />
                          <span>Alert</span>
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

      </div>

      {/* Price Alert Modal */}
      <SetAlertModal
        cropName={activeMandi?.cropName || ''}
        mandiName={activeMandi?.marketName || ''}
        isOpen={alertModalOpen}
        onClose={() => setAlertModalOpen(false)}
      />
    </div>
  );
};
