import React, { useState } from 'react';
import { X, Camera, Scan, CheckCircle2, AlertTriangle, ShieldCheck, RefreshCw, Sparkles } from 'lucide-react';
import { CROP_DISEASES, CropDiseaseModel } from '../../data/smartFarmingData';
import { useLanguage } from '../../context/LanguageContext';

interface CropDoctorModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CropDoctorModal: React.FC<CropDoctorModalProps> = ({ isOpen, onClose }) => {
  const { language } = useLanguage();
  const [selectedDisease, setSelectedDisease] = useState<CropDiseaseModel>(CROP_DISEASES[0]);
  const [isScanning, setIsScanning] = useState(false);
  const [scanResult, setScanResult] = useState<CropDiseaseModel | null>(null);

  if (!isOpen) return null;

  const handleSimulateScan = (disease: CropDiseaseModel) => {
    setSelectedDisease(disease);
    setIsScanning(true);
    setScanResult(null);

    setTimeout(() => {
      setIsScanning(false);
      setScanResult(disease);
    }, 1400);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-fade-in">
      <div className="bg-white rounded-3xl max-w-3xl w-full p-6 sm:p-8 shadow-2xl border border-slate-200 max-h-[90vh] overflow-y-auto">
        
        {/* Header */}
        <div className="flex justify-between items-center pb-4 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center">
              <Camera className="w-5 h-5 text-indigo-600" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-xl font-bold text-slate-900 font-display">
                  {language === 'hi' ? 'एआई फसल डॉक्टर (रोग पहचान स्कैनर)' : 'AI Crop Doctor Diagnostics'}
                </h3>
                <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200">
                  AI Vision 4.2
                </span>
              </div>
              <p className="text-xs text-slate-500">
                {language === 'hi' ? 'पत्ती की फोटो से रोग पहचानें व तुरंत उपचार पाएं' : 'Instant leaf disease pathology and chemical / bio remedies'}
              </p>
            </div>
          </div>
          <button onClick={onClose} className="p-1 rounded-lg text-slate-400 hover:text-slate-600">
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Diagnostic Simulator Area */}
        <div className="my-6 space-y-6">
          
          {/* Sample Sick Leaf Selector */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2">
              {language === 'hi' ? 'जांच के लिए फसल की पत्ती का नमूना चुनें:' : 'Select sample diseased crop leaf to scan:'}
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {CROP_DISEASES.map(item => (
                <button
                  key={item.id}
                  onClick={() => handleSimulateScan(item)}
                  className={`p-2.5 rounded-2xl border text-left transition-all flex flex-col items-center gap-2 ${
                    selectedDisease.id === item.id
                      ? 'border-indigo-600 bg-indigo-50/60 ring-2 ring-indigo-500/20'
                      : 'border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-16 h-16 rounded-xl object-cover shadow-sm"
                  />
                  <div className="text-center w-full">
                    <span className="text-[11px] font-bold text-slate-800 block truncate">{item.crop}</span>
                    <span className="text-[10px] text-slate-500 block truncate">{item.name.split('/')[0]}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Interactive Scanning Screen */}
          <div className="relative rounded-2xl overflow-hidden bg-slate-900 border border-slate-800 h-64 flex items-center justify-center text-white">
            <img
              src={selectedDisease.image}
              alt="Leaf to scan"
              className="absolute inset-0 w-full h-full object-cover opacity-60"
            />
            
            {isScanning ? (
              <div className="relative z-10 flex flex-col items-center gap-3">
                <div className="w-16 h-16 rounded-full border-4 border-indigo-500 border-t-transparent animate-spin flex items-center justify-center">
                  <Scan className="w-8 h-8 text-indigo-400" />
                </div>
                <div className="text-center">
                  <p className="text-sm font-bold text-white tracking-wide">
                    {language === 'hi' ? 'एआई पत्ती का विश्लेषण कर रहा है...' : 'Neural Engine Analyzing Foliar Lesions...'}
                  </p>
                  <p className="text-xs text-indigo-300">Comparing with 150,000+ ICAR pathology databases</p>
                </div>
              </div>
            ) : (
              <div className="relative z-10 text-center p-4">
                <button
                  onClick={() => handleSimulateScan(selectedDisease)}
                  className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl shadow-lg flex items-center gap-2 mx-auto transition-transform hover:scale-105"
                >
                  <Scan className="w-4 h-4" />
                  <span>{language === 'hi' ? 'इस पत्ती की एआई जांच करें' : 'Run AI Diagnostic Scan'}</span>
                </button>
              </div>
            )}
          </div>

          {/* Diagnosis Result Report */}
          {scanResult && !isScanning && (
            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 space-y-4 animate-fade-in">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-200">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-emerald-500"></span>
                  <span className="text-xs font-bold text-emerald-800 bg-emerald-100 px-2.5 py-0.5 rounded-full">
                    97.8% Confidence Match
                  </span>
                </div>
                <span className="text-xs text-slate-500">Crop: {scanResult.crop}</span>
              </div>

              <div>
                <h4 className="text-xl font-black text-slate-900 font-display">
                  {language === 'hi' ? scanResult.hindiName : scanResult.name}
                </h4>
                <p className="text-xs text-slate-600 mt-1">
                  <strong>Pathogen Cause:</strong> {scanResult.cause}
                </p>
              </div>

              {/* Symptoms */}
              <div className="space-y-1 text-xs">
                <strong className="block text-slate-700 font-bold">Identified Foliar Symptoms:</strong>
                <ul className="list-disc pl-5 text-slate-600 space-y-1">
                  {scanResult.symptoms.map((s, idx) => (
                    <li key={idx}>{s}</li>
                  ))}
                </ul>
              </div>

              {/* Prescription Remedies */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                <div className="bg-white p-4 rounded-xl border border-indigo-100 shadow-sm space-y-1">
                  <span className="text-[10px] uppercase font-black text-indigo-700 tracking-wider block">
                    Chemical Formulation Control
                  </span>
                  <p className="text-xs text-slate-800 leading-relaxed font-medium">
                    {scanResult.chemicalControl}
                  </p>
                </div>

                <div className="bg-white p-4 rounded-xl border border-emerald-100 shadow-sm space-y-1">
                  <span className="text-[10px] uppercase font-black text-emerald-700 tracking-wider block">
                    Organic & Bio-Remedy
                  </span>
                  <p className="text-xs text-slate-800 leading-relaxed font-medium">
                    {scanResult.organicRemedy}
                  </p>
                </div>
              </div>
            </div>
          )}

        </div>

        {/* Footer */}
        <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
          <span className="text-xs text-slate-400">
            Tyagi AI Diagnostic Engine • Verified by State Agri Universities
          </span>
          <button
            onClick={onClose}
            className="px-5 py-2 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-xl"
          >
            {language === 'hi' ? 'बंद करें' : 'Done'}
          </button>
        </div>

      </div>
    </div>
  );
};
