import React, { useState } from 'react';
import { Droplets, Calculator, Sparkles, CheckCircle2, ArrowRight } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

export const IrrigationCalculator: React.FC = () => {
  const { language } = useLanguage();
  const [crop, setCrop] = useState('Wheat');
  const [acres, setAcres] = useState<number>(2.5);
  const [soilType, setSoilType] = useState('Loamy');
  const [irrigationMethod, setIrrigationMethod] = useState<'Drip' | 'Sprinkler' | 'Flood'>('Drip');

  // Calculation logic based on agricultural standards
  // Base water per acre per day:
  // Drip: ~14,000 Liters / acre
  // Sprinkler: ~22,000 Liters / acre
  // Flood: ~42,000 Liters / acre
  const methodMultiplier = irrigationMethod === 'Drip' ? 14000 : irrigationMethod === 'Sprinkler' ? 22000 : 42000;
  const soilMultiplier = soilType === 'Sandy' ? 1.2 : soilType === 'Clay' ? 0.85 : 1.0;
  
  const dailyWaterLiters = Math.round(acres * methodMultiplier * soilMultiplier);
  // Pump running hours calculation (for 5HP pump delivering 50,000 L/hr)
  const pumpHours = (dailyWaterLiters / 50000).toFixed(1);
  const waterSavedPercent = irrigationMethod === 'Drip' ? 58 : irrigationMethod === 'Sprinkler' ? 40 : 0;

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
      <div className="flex items-center gap-3 pb-4 border-b border-slate-100">
        <div className="w-12 h-12 rounded-2xl bg-sky-100 text-sky-700 flex items-center justify-center shrink-0">
          <Droplets className="w-6 h-6 text-sky-600" />
        </div>
        <div>
          <h3 className="text-xl font-bold text-slate-900 font-display">
            {language === 'hi' ? 'स्मार्ट सिंचाई पानी कैलकुलेटर' : 'Smart Irrigation & Water Calculator'}
          </h3>
          <p className="text-xs text-slate-500">
            {language === 'hi' ? 'फसल, जमीन और सिंचाई पद्धति के अनुसार सही पानी की मात्रा जानें' : 'Precise water dosage and pump running time to prevent root suffocation & save electricity'}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {/* Crop Selector */}
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            {language === 'hi' ? 'फसल चुनें' : 'Select Crop'}
          </label>
          <select
            value={crop}
            onChange={e => setCrop(e.target.value)}
            className="w-full text-xs p-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-sky-500 focus:outline-none"
          >
            <option>Wheat (गेहूं)</option>
            <option>Basmati Rice (धान)</option>
            <option>Mustard (सरसों)</option>
            <option>Sugarcane (गन्ना)</option>
            <option>Cotton (कपास)</option>
            <option>Potato (आलू)</option>
          </select>
        </div>

        {/* Acreage Input */}
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            {language === 'hi' ? 'रकबा (एकड़ में)' : 'Field Area (Acres)'}
          </label>
          <input
            type="number"
            step="0.5"
            min="0.5"
            max="100"
            value={acres}
            onChange={e => setAcres(Number(e.target.value) || 1)}
            className="w-full text-xs p-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-sky-500 focus:outline-none"
          />
        </div>

        {/* Soil Type */}
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            {language === 'hi' ? 'मिट्टी का प्रकार' : 'Soil Type'}
          </label>
          <select
            value={soilType}
            onChange={e => setSoilType(e.target.value)}
            className="w-full text-xs p-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-sky-500 focus:outline-none"
          >
            <option>Loamy (दोमट)</option>
            <option>Clay (चिकनी)</option>
            <option>Sandy (बलुई)</option>
          </select>
        </div>

        {/* Irrigation Method */}
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            {language === 'hi' ? 'सिंचाई पद्धति' : 'Irrigation Method'}
          </label>
          <select
            value={irrigationMethod}
            onChange={e => setIrrigationMethod(e.target.value as any)}
            className="w-full text-xs p-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-sky-500 focus:outline-none"
          >
            <option value="Drip">Drip Irrigation (ड्रिप)</option>
            <option value="Sprinkler">Sprinkler (फव्वारा)</option>
            <option value="Flood">Flood / Canal (खुली नाली)</option>
          </select>
        </div>
      </div>

      {/* Calculated Results Banner */}
      <div className="bg-sky-50 p-6 rounded-2xl border border-sky-200 grid grid-cols-1 sm:grid-cols-3 gap-6 text-center sm:text-left">
        <div>
          <span className="text-xs text-sky-700 font-semibold block">Recommended Daily Water</span>
          <span className="text-2xl sm:text-3xl font-black text-sky-950">
            {dailyWaterLiters.toLocaleString('en-IN')} L
          </span>
          <span className="text-[11px] text-sky-600 block">for {acres} Acres of {crop}</span>
        </div>

        <div>
          <span className="text-xs text-sky-700 font-semibold block">Recommended 5HP Pump Run</span>
          <span className="text-2xl sm:text-3xl font-black text-sky-950">
            {pumpHours} Hours
          </span>
          <span className="text-[11px] text-sky-600 block">Best morning before 9 AM</span>
        </div>

        <div>
          <span className="text-xs text-sky-700 font-semibold block">Water Conservation Efficiency</span>
          <span className="text-2xl sm:text-3xl font-black text-emerald-700">
            +{waterSavedPercent}% Saved
          </span>
          <span className="text-[11px] text-emerald-800 block">
            {irrigationMethod === 'Drip' ? 'Optimal Root Zone Nutrition' : 'Higher evaporation losses'}
          </span>
        </div>
      </div>
    </div>
  );
};
