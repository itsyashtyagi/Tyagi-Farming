import React, { useState } from 'react';
import { X, Bell, CheckCircle2, Smartphone, ShieldCheck } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

interface SetAlertModalProps {
  cropName: string;
  mandiName: string;
  isOpen: boolean;
  onClose: () => void;
}

export const SetAlertModal: React.FC<SetAlertModalProps> = ({ cropName, mandiName, isOpen, onClose }) => {
  const { language } = useLanguage();
  const [phone, setPhone] = useState('');
  const [targetPrice, setTargetPrice] = useState('');
  const [channel, setChannel] = useState<'sms' | 'whatsapp'>('whatsapp');
  const [success, setSuccess] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!phone) return;
    setSuccess(true);
    setTimeout(() => {
      setSuccess(false);
      onClose();
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in">
      <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-200">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-forest-100 text-forest-700 flex items-center justify-center">
              <Bell className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 text-base">
                {language === 'hi' ? 'दैनिक भाव अलर्ट लगाएं' : 'Set Free Price Alert'}
              </h3>
              <p className="text-xs text-slate-500">
                {cropName || 'Selected Crop'} • {mandiName || 'Local Mandi'}
              </p>
            </div>
          </div>
          <button onClick={onClose} className="p-1 rounded-lg text-slate-400 hover:text-slate-600">
            <X className="w-5 h-5" />
          </button>
        </div>

        {success ? (
          <div className="py-8 text-center space-y-3">
            <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h4 className="text-lg font-bold text-slate-800">
              {language === 'hi' ? 'अलर्ट सफलतापूर्वक सक्रिय!' : 'Mandi Alert Activated!'}
            </h4>
            <p className="text-xs text-slate-600">
              {language === 'hi'
                ? `आपके नंबर +91 ${phone} पर प्रतिदिन सुबह 10:00 बजे भाव अपडेट भेजा जाएगा।`
                : `Daily morning mandi rate report will be sent to +91 ${phone}.`}
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="pt-4 space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                {language === 'hi' ? 'मोबाइल नंबर (SMS / WhatsApp)' : 'Mobile Number'}
              </label>
              <div className="relative">
                <Smartphone className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="tel"
                  placeholder="e.g. 98721 44520"
                  value={phone}
                  onChange={e => setPhone(e.target.value)}
                  className="w-full pl-9 pr-4 py-2.5 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-forest-500 focus:outline-none"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                {language === 'hi' ? 'अपेक्षित न्यूनतम विक्रय दर (₹ प्रति कुंतल)' : 'Target Alert Price (₹ / Quintal)'}
              </label>
              <input
                type="number"
                placeholder="e.g. 2700"
                value={targetPrice}
                onChange={e => setTargetPrice(e.target.value)}
                className="w-full px-4 py-2.5 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-forest-500 focus:outline-none"
              />
              <span className="text-[11px] text-slate-400 mt-1 block">
                {language === 'hi' ? 'भाव इस स्तर से ऊपर जाते ही आपको तुरंत संदेश मिलेगा।' : 'Get instant ping when mandi crossing this target.'}
              </span>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-2">
                {language === 'hi' ? 'सूचना माध्यम' : 'Notification Channel'}
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setChannel('whatsapp')}
                  className={`py-2 text-xs font-bold rounded-xl border flex items-center justify-center gap-1.5 ${
                    channel === 'whatsapp'
                      ? 'bg-emerald-50 border-emerald-500 text-emerald-800'
                      : 'border-slate-200 text-slate-600'
                  }`}
                >
                  <span>WhatsApp</span>
                </button>
                <button
                  type="button"
                  onClick={() => setChannel('sms')}
                  className={`py-2 text-xs font-bold rounded-xl border flex items-center justify-center gap-1.5 ${
                    channel === 'sms'
                      ? 'bg-forest-50 border-forest-500 text-forest-800'
                      : 'border-slate-200 text-slate-600'
                  }`}
                >
                  <span>Free SMS</span>
                </button>
              </div>
            </div>

            <div className="bg-slate-50 p-3 rounded-xl flex items-center gap-2 text-[11px] text-slate-500">
              <ShieldCheck className="w-4 h-4 text-forest-600 shrink-0" />
              <span>100% Free Service by Tyagi Farming. Zero Spam Guarantee.</span>
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-forest-600 hover:bg-forest-700 text-white font-bold text-xs rounded-xl shadow-md transition-colors"
            >
              {language === 'hi' ? 'निशुल्क मंडी अलर्ट शुरू करें' : 'Activate Free Mandi Alert'}
            </button>
          </form>
        )}

      </div>
    </div>
  );
};
