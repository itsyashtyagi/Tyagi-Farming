import React from 'react';
import { 
  X, 
  Calendar, 
  Clock, 
  Droplets, 
  Award, 
  Thermometer, 
  Layers, 
  Bug, 
  CheckCircle2, 
  AlertCircle,
  Printer,
  Sparkles
} from 'lucide-react';
import { CropGuide } from '../../types';
import { useLanguage } from '../../context/LanguageContext';

interface CropDetailModalProps {
  crop: CropGuide | null;
  onClose: () => void;
}

export const CropDetailModal: React.FC<CropDetailModalProps> = ({ crop, onClose }) => {
  const { language } = useLanguage();

  if (!crop) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-fade-in">
      <div className="bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200">
        
        {/* Header Hero Image */}
        <div className="relative h-64 sm:h-72 w-full overflow-hidden rounded-t-3xl">
          <img
            src={crop.image}
            alt={crop.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent"></div>

          {/* Close button */}
          <button
            onClick={onClose}
            aria-label="Close Crop Guide"
            className="absolute top-4 right-4 p-2 rounded-full bg-slate-900/60 hover:bg-slate-900 text-white transition-colors"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Title and Badges */}
          <div className="absolute bottom-5 left-6 right-6 text-white space-y-2">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-forest-600 text-white border border-forest-400">
                {crop.season} Season
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-slate-800/80 text-harvest-300 border border-slate-700">
                {crop.category}
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/80 text-white">
                Demand: {crop.marketDemand}
              </span>
            </div>

            <h3 className="text-2xl sm:text-3xl font-black font-display">
              {language === 'hi' ? crop.hindiName : crop.name}
            </h3>
            <p className="text-xs sm:text-sm text-slate-200 line-clamp-2 max-w-2xl">
              {crop.shortDesc}
            </p>
          </div>
        </div>

        {/* Quick Parameters Strip */}
        <div className="bg-forest-50 p-4 sm:p-6 border-b border-forest-100 grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-forest-600 text-white">
              <Calendar className="w-5 h-5 text-harvest-300" />
            </div>
            <div>
              <p className="text-[11px] text-slate-500 font-semibold">{language === 'hi' ? 'बुवाई का समय' : 'Sowing Period'}</p>
              <p className="text-xs font-bold text-slate-800">{crop.sowingPeriod}</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-forest-600 text-white">
              <Clock className="w-5 h-5 text-harvest-300" />
            </div>
            <div>
              <p className="text-[11px] text-slate-500 font-semibold">{language === 'hi' ? 'फसल अवधि' : 'Duration'}</p>
              <p className="text-xs font-bold text-slate-800">{crop.durationDays}</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-forest-600 text-white">
              <Droplets className="w-5 h-5 text-harvest-300" />
            </div>
            <div>
              <p className="text-[11px] text-slate-500 font-semibold">{language === 'hi' ? 'पानी की आवश्यकता' : 'Water Need'}</p>
              <p className="text-xs font-bold text-slate-800">{crop.waterRequirement}</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-forest-600 text-white">
              <Award className="w-5 h-5 text-harvest-300" />
            </div>
            <div>
              <p className="text-[11px] text-slate-500 font-semibold">{language === 'hi' ? 'अनुमानित पैदावार' : 'Expected Yield'}</p>
              <p className="text-xs font-bold text-slate-800">{crop.expectedYield}</p>
            </div>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6 space-y-8">
          
          {/* Soil & Climate Requirements */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200">
              <div className="flex items-center gap-2 mb-2 font-bold text-slate-800 text-sm">
                <Layers className="w-4 h-4 text-forest-600" />
                <span>{language === 'hi' ? 'उपयुक्त मिट्टी' : 'Ideal Soil Conditions'}</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">{crop.idealSoil}</p>
            </div>

            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200">
              <div className="flex items-center gap-2 mb-2 font-bold text-slate-800 text-sm">
                <Thermometer className="w-4 h-4 text-forest-600" />
                <span>{language === 'hi' ? 'उपयुक्त तापमान' : 'Ideal Temperature Range'}</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">{crop.idealTemperature}</p>
            </div>
          </div>

          {/* Step-by-Step Cultivation Guide */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="w-5 h-5 text-forest-600" />
              <h4 className="text-lg font-bold text-slate-900 font-display">
                {language === 'hi' ? 'वैज्ञानिक खेती की चरणबद्ध विधि' : 'Step-by-Step Scientific Cultivation'}
              </h4>
            </div>

            <div className="space-y-4">
              {crop.detailedSteps.map((step, idx) => (
                <div key={idx} className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-forest-600 text-white text-xs font-bold flex items-center justify-center shrink-0">
                      {idx + 1}
                    </span>
                    <h5 className="font-bold text-slate-900 text-sm">{step.stage}</h5>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed pl-8">
                    {step.description}
                  </p>
                  {step.tips && step.tips.length > 0 && (
                    <div className="pl-8 pt-1 flex flex-wrap gap-2">
                      {step.tips.map((tip, tIdx) => (
                        <span key={tIdx} className="inline-flex items-center gap-1 text-[11px] font-medium bg-emerald-50 text-emerald-800 px-2.5 py-1 rounded-lg border border-emerald-200">
                          <CheckCircle2 className="w-3 h-3 text-emerald-600 shrink-0" />
                          <span>{tip}</span>
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Common Pests & Remedies */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Bug className="w-5 h-5 text-red-600" />
              <h4 className="text-lg font-bold text-slate-900 font-display">
                {language === 'hi' ? 'प्रमुख कीट व रोग पहचान एवं रोकथाम' : 'Pest & Disease Identification & Cure'}
              </h4>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {crop.commonPests.map((pest, pIdx) => (
                <div key={pIdx} className="bg-red-50/50 p-4 rounded-2xl border border-red-200 space-y-2">
                  <div className="flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
                    <h5 className="font-bold text-slate-900 text-sm">{pest.pest}</h5>
                  </div>
                  <p className="text-xs text-slate-700">
                    <strong>Symptoms:</strong> {pest.symptoms}
                  </p>
                  <div className="bg-white p-2.5 rounded-xl border border-red-100 text-xs text-slate-800">
                    <strong className="text-forest-700">Remedy:</strong> {pest.remedy}
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Modal Footer */}
        <div className="p-4 sm:p-6 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4 rounded-b-3xl">
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>Verified by ICAR & State Agriculture Universities Advisory</span>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => window.print()}
              className="flex items-center gap-1.5 px-4 py-2 border border-slate-300 hover:bg-slate-100 text-slate-700 text-xs font-semibold rounded-xl transition-colors"
            >
              <Printer className="w-4 h-4" />
              <span>{language === 'hi' ? 'प्रिंट / सेव करें' : 'Print / Save PDF'}</span>
            </button>
            <button
              onClick={onClose}
              className="px-6 py-2 bg-forest-600 hover:bg-forest-700 text-white text-xs font-bold rounded-xl transition-colors"
            >
              {language === 'hi' ? 'बंद करें' : 'Close Guide'}
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
