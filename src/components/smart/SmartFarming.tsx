import React, { useState } from 'react';
import { 
  Cpu, 
  CloudSun, 
  Wind, 
  Droplets, 
  Gauge, 
  Sun, 
  ShieldCheck, 
  AlertTriangle, 
  CheckCircle2, 
  Camera, 
  Calculator,
  Activity,
  Sparkles
} from 'lucide-react';
import { INITIAL_WEATHER_DATA } from '../../data/smartFarmingData';
import { useLanguage } from '../../context/LanguageContext';
import { CropDoctorModal } from './CropDoctorModal';
import { IrrigationCalculator } from './IrrigationCalculator';

export const SmartFarming: React.FC = () => {
  const { language } = useLanguage();
  const [weather] = useState(INITIAL_WEATHER_DATA);
  const [isCropDoctorOpen, setIsCropDoctorOpen] = useState(false);

  return (
    <div className="py-10 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Module Header Banner */}
        <div className="bg-gradient-to-r from-indigo-900 via-indigo-800 to-slate-900 text-white rounded-3xl p-8 sm:p-10 mb-10 shadow-xl relative overflow-hidden">
          <div className="absolute -right-20 -bottom-20 w-72 h-72 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"></div>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
            <div className="max-w-2xl space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-indigo-700 text-harvest-300 border border-indigo-600">
                <Cpu className="w-3.5 h-3.5" />
                <span>Module 5 • Precision AgriTech & IoT</span>
              </div>

              <h1 className="text-3xl sm:text-4xl font-extrabold font-display">
                {language === 'hi' ? 'स्मार्ट फार्मिंग व आईओटी मौसम परामर्श' : 'Smart Farming: Weather & Crop Monitoring'}
              </h1>

              <p className="text-sm sm:text-base text-indigo-100 leading-relaxed">
                {language === 'hi'
                  ? 'हाइपरलोकल मौसम पूर्वानुमान, कीटनाशक छिड़काव उपयुक्तता सूचकांक, मिट्टी नमी टेलीमेट्री और एआई फसल डॉक्टर स्कैनर।'
                  : 'Hyperlocal farm telemetry, spray safety window analysis, automated irrigation scheduling, and AI-powered foliar disease diagnosis.'}
              </p>
            </div>

            {/* Launch AI Doctor CTA */}
            <button
              onClick={() => setIsCropDoctorOpen(true)}
              className="flex items-center gap-2.5 px-6 py-3.5 bg-gradient-to-r from-indigo-500 to-indigo-600 hover:from-indigo-600 hover:to-indigo-700 text-white font-bold text-sm rounded-xl shadow-lg shadow-indigo-600/30 transition-all hover:scale-105 shrink-0 self-start md:self-center"
            >
              <Camera className="w-5 h-5 text-harvest-300" />
              <span>{language === 'hi' ? 'एआई फसल डॉक्टर लॉन्च करें' : 'Launch AI Crop Doctor'}</span>
            </button>
          </div>
        </div>

        {/* Live Weather & Spray Advisory Box */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-10">
          
          {/* Main Weather Card */}
          <div className="lg:col-span-2 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div>
                <span className="text-xs uppercase font-bold text-slate-400 tracking-wider">
                  Hyperlocal IoT Station
                </span>
                <h3 className="text-xl sm:text-2xl font-black text-slate-900 font-display">
                  {weather.location}, {weather.state}
                </h3>
              </div>

              <div className="flex items-center gap-2 bg-amber-50 text-amber-800 px-3 py-1.5 rounded-full text-xs font-bold border border-amber-200">
                <Sun className="w-4 h-4 text-amber-600" />
                <span>{weather.condition}</span>
              </div>
            </div>

            {/* Weather Metrics Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                <div className="flex items-center gap-2 text-slate-400 text-xs mb-1">
                  <CloudSun className="w-4 h-4 text-amber-500" />
                  <span>Temperature</span>
                </div>
                <div className="text-2xl font-black text-slate-900">{weather.temperature}°C</div>
                <span className="text-[11px] text-slate-500">Feels like {weather.feelsLike}°C</span>
              </div>

              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                <div className="flex items-center gap-2 text-slate-400 text-xs mb-1">
                  <Droplets className="w-4 h-4 text-sky-500" />
                  <span>Humidity</span>
                </div>
                <div className="text-2xl font-black text-slate-900">{weather.humidity}%</div>
                <span className="text-[11px] text-slate-500">Optimal Range</span>
              </div>

              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                <div className="flex items-center gap-2 text-slate-400 text-xs mb-1">
                  <Wind className="w-4 h-4 text-teal-500" />
                  <span>Wind Velocity</span>
                </div>
                <div className="text-2xl font-black text-slate-900">{weather.windSpeed} km/h</div>
                <span className="text-[11px] text-slate-500">Gentle Breeze</span>
              </div>

              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                <div className="flex items-center gap-2 text-slate-400 text-xs mb-1">
                  <Gauge className="w-4 h-4 text-emerald-500" />
                  <span>Soil Moisture</span>
                </div>
                <div className="text-2xl font-black text-slate-900">{weather.soilMoisture}%</div>
                <span className="text-[11px] text-emerald-600 font-semibold">Good at 15cm</span>
              </div>
            </div>

            {/* Spray Suitability Status Banner */}
            <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-5 flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <span className="text-xs font-black uppercase text-emerald-800 tracking-wider">
                  {language === 'hi' ? 'कीटनाशक व खाद छिड़काव उपयुक्तता: सुरक्षित एवं अनुकूल' : 'Spray Suitability: SAFE & RECOMMENDED'}
                </span>
                <p className="text-xs text-emerald-900 leading-relaxed font-medium">
                  {weather.sprayReason}
                </p>
              </div>
            </div>

            {/* 5-Day Forecast Strip */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
                5-Day Agri Weather Forecast & Advisory
              </h4>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-center text-xs">
                {weather.forecast.map((fc, idx) => (
                  <div key={idx} className="bg-slate-50 p-3 rounded-xl border border-slate-100 space-y-1">
                    <span className="font-bold text-slate-700 block">{fc.day}</span>
                    <span className="text-forest-700 font-extrabold text-sm block">{fc.temp}</span>
                    <span className="text-[11px] text-sky-600 block font-medium">Rain: {fc.rainProb}%</span>
                    <p className="text-[10px] text-slate-500 line-clamp-2">{fc.recommendation}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* AI Crop Doctor Promo Card */}
          <div className="bg-gradient-to-br from-indigo-900 to-slate-900 text-white rounded-3xl p-6 sm:p-8 flex flex-col justify-between shadow-lg">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-indigo-600 text-white flex items-center justify-center">
                <Camera className="w-6 h-6 text-harvest-300" />
              </div>

              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-300">
                  Instant Plant Pathology
                </span>
                <h3 className="text-2xl font-black font-display text-white mt-1">
                  {language === 'hi' ? 'एआई फसल डॉक्टर' : 'AI Crop Doctor'}
                </h3>
              </div>

              <p className="text-xs text-indigo-100 leading-relaxed">
                {language === 'hi'
                  ? 'फसल की पत्ती पर कोई दाग, पीलापन या कीट दिखे? अपने फोन से फोटो लें। हमारा एआई मॉडल तुरंत रोग की पहचान कर रासायनिक व जैविक समाधान बताएगा।'
                  : 'Notice leaf spots, yellowing rust, or caterpillar bites? Scan leaf photos with instant AI matching against 150,000+ certified university cases.'}
              </p>

              <div className="space-y-2 text-xs text-indigo-200">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Yellow Rust, Sheath Blight, Red Rot detection</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Exact chemical dosage per acre</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Natural organic & cow-urine bio remedies</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => setIsCropDoctorOpen(true)}
              className="mt-6 w-full py-3 bg-indigo-500 hover:bg-indigo-600 text-white font-bold text-xs rounded-xl shadow-lg transition-all"
            >
              {language === 'hi' ? 'स्कैनर शुरू करें' : 'Open AI Diagnostic Tool'}
            </button>
          </div>
        </div>

        {/* Smart Irrigation Calculator Section */}
        <div className="mb-10">
          <IrrigationCalculator />
        </div>

      </div>

      {/* AI Doctor Modal */}
      <CropDoctorModal
        isOpen={isCropDoctorOpen}
        onClose={() => setIsCropDoctorOpen(false)}
      />
    </div>
  );
};
