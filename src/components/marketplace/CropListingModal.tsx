import React, { useState } from 'react';
import { X, Upload, CheckCircle2, Sprout, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { MarketplaceListing } from '../../types';
import { useLanguage } from '../../context/LanguageContext';

interface CropListingModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddListing: (newListing: MarketplaceListing) => void;
}

export const CropListingModal: React.FC<CropListingModalProps> = ({ isOpen, onClose, onAddListing }) => {
  const { language } = useLanguage();
  const [farmerName, setFarmerName] = useState('');
  const [farmerPhone, setFarmerPhone] = useState('');
  const [farmerLocation, setFarmerLocation] = useState('');
  const [state, setState] = useState('Uttar Pradesh');
  const [cropName, setCropName] = useState('');
  const [variety, setVariety] = useState('');
  const [quantityAvailable, setQuantityAvailable] = useState('');
  const [pricePerUnit, setPricePerUnit] = useState('');
  const [unit, setUnit] = useState('Quintal');
  const [organicCertified, setOrganicCertified] = useState(false);
  const [negotiable, setNegotiable] = useState(true);
  const [description, setDescription] = useState('');
  const [success, setSuccess] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!farmerName || !farmerPhone || !cropName || !pricePerUnit) return;

    const newListing: MarketplaceListing = {
      id: `list-${Date.now()}`,
      farmerName,
      farmerPhone,
      farmerLocation,
      state,
      cropName,
      variety: variety || 'Standard Quality Grade',
      quantityAvailable: `${quantityAvailable} ${unit}s`,
      pricePerUnit: Number(pricePerUnit),
      unit,
      harvestDate: 'Current Season Stock',
      organicCertified,
      qualityGrade: 'A+',
      images: [
        'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=800&q=80'
      ],
      description: description || 'Fresh farm harvest stored in clean bags. Moisture tested and ready for immediate loading.',
      verifiedFarmer: true,
      negotiable,
      minOrderQuantity: '10 Quintals',
      createdAt: 'Just now'
    };

    onAddListing(newListing);
    setSuccess(true);
    setTimeout(() => {
      setSuccess(false);
      onClose();
    }, 1800);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-fade-in">
      <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl border border-slate-200 max-h-[90vh] overflow-y-auto">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-forest-100 text-forest-700 flex items-center justify-center">
              <Sprout className="w-6 h-6 text-forest-600" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-slate-900 font-display">
                {language === 'hi' ? 'अपनी फसल बिक्री हेतु जोड़ें' : 'List Harvest for Direct Sale'}
              </h3>
              <p className="text-xs text-slate-500">
                {language === 'hi' ? '0% दलाली • सीधे व्यापारियों व मिलर्स से संपर्क' : 'Zero Middlemen Commission • Direct Buyer Inquiries'}
              </p>
            </div>
          </div>
          <button onClick={onClose} className="p-1 rounded-lg text-slate-400 hover:text-slate-600">
            <X className="w-6 h-6" />
          </button>
        </div>

        {success ? (
          <div className="py-12 text-center space-y-4">
            <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h4 className="text-2xl font-bold text-slate-800">
              {language === 'hi' ? 'फसल सफलतापूर्वक लिस्ट हो गई!' : 'Crop Listed Successfully!'}
            </h4>
            <p className="text-sm text-slate-600 max-w-md mx-auto">
              {language === 'hi'
                ? 'आपकी फसल अब त्यागी फार्मिंग डायरेक्ट मार्केटप्लेस पर लाइव है। इच्छुक खरीदार आपसे सीधे संपर्क करेंगे।'
                : 'Your crop is now live on Tyagi Farming direct marketplace. Buyers can contact you directly.'}
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="pt-6 space-y-4">
            {/* Farmer Details */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  {language === 'hi' ? 'किसान का नाम *' : 'Farmer Full Name *'}
                </label>
                <input
                  type="text"
                  placeholder="e.g. Rameshwar Tyagi"
                  value={farmerName}
                  onChange={e => setFarmerName(e.target.value)}
                  className="w-full text-xs p-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-forest-500 focus:outline-none"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  {language === 'hi' ? 'फोन नंबर (कॉल/व्हाट्सएप) *' : 'Contact Phone Number *'}
                </label>
                <input
                  type="tel"
                  placeholder="e.g. +91 98721 44520"
                  value={farmerPhone}
                  onChange={e => setFarmerPhone(e.target.value)}
                  className="w-full text-xs p-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-forest-500 focus:outline-none"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  {language === 'hi' ? 'गांव / तहसील स्थान *' : 'Village / Farm Location *'}
                </label>
                <input
                  type="text"
                  placeholder="e.g. Muradnagar, Ghaziabad"
                  value={farmerLocation}
                  onChange={e => setFarmerLocation(e.target.value)}
                  className="w-full text-xs p-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-forest-500 focus:outline-none"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  {language === 'hi' ? 'राज्य' : 'State'}
                </label>
                <select
                  value={state}
                  onChange={e => setState(e.target.value)}
                  className="w-full text-xs p-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-forest-500 focus:outline-none"
                >
                  <option>Uttar Pradesh</option>
                  <option>Haryana</option>
                  <option>Punjab</option>
                  <option>Rajasthan</option>
                  <option>Madhya Pradesh</option>
                  <option>Maharashtra</option>
                  <option>Gujarat</option>
                </select>
              </div>
            </div>

            {/* Crop Details */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-slate-100">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  {language === 'hi' ? 'फसल का नाम *' : 'Crop / Commodity *'}
                </label>
                <input
                  type="text"
                  placeholder="e.g. Basmati Rice (1121) or Wheat"
                  value={cropName}
                  onChange={e => setCropName(e.target.value)}
                  className="w-full text-xs p-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-forest-500 focus:outline-none"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  {language === 'hi' ? 'किस्म / वैरायटी' : 'Variety / Grade'}
                </label>
                <input
                  type="text"
                  placeholder="e.g. Pusa 1121 Hand Cleaned"
                  value={variety}
                  onChange={e => setVariety(e.target.value)}
                  className="w-full text-xs p-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-forest-500 focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  {language === 'hi' ? 'उपलब्ध मात्रा *' : 'Quantity *'}
                </label>
                <input
                  type="number"
                  placeholder="e.g. 50"
                  value={quantityAvailable}
                  onChange={e => setQuantityAvailable(e.target.value)}
                  className="w-full text-xs p-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-forest-500 focus:outline-none"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  {language === 'hi' ? 'इकाई' : 'Unit'}
                </label>
                <select
                  value={unit}
                  onChange={e => setUnit(e.target.value)}
                  className="w-full text-xs p-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-forest-500 focus:outline-none"
                >
                  <option>Quintal</option>
                  <option>Tonne</option>
                  <option>Kg</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  {language === 'hi' ? 'अपेक्षित मूल्य (₹) *' : 'Price / Unit (₹) *'}
                </label>
                <input
                  type="number"
                  placeholder="e.g. 2650"
                  value={pricePerUnit}
                  onChange={e => setPricePerUnit(e.target.value)}
                  className="w-full text-xs p-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-forest-500 focus:outline-none"
                  required
                />
              </div>
            </div>

            <div className="flex items-center gap-6 pt-2">
              <label className="flex items-center gap-2 cursor-pointer text-xs font-medium text-slate-700">
                <input
                  type="checkbox"
                  checked={organicCertified}
                  onChange={e => setOrganicCertified(e.target.checked)}
                  className="rounded text-forest-600 focus:ring-forest-500"
                />
                <span>{language === 'hi' ? 'जैविक प्रमाणित (Organic Certified)' : '100% Organic Certified'}</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer text-xs font-medium text-slate-700">
                <input
                  type="checkbox"
                  checked={negotiable}
                  onChange={e => setNegotiable(e.target.checked)}
                  className="rounded text-forest-600 focus:ring-forest-500"
                />
                <span>{language === 'hi' ? 'मूल्य पर बातचीत संभव (Negotiable)' : 'Price Negotiable'}</span>
              </label>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                {language === 'hi' ? 'फसल विवरण (नमी, भंडारण, बैग्स)' : 'Description & Harvest Quality Notes'}
              </label>
              <textarea
                rows={2}
                placeholder="e.g. Cleaned stock, packed in 50kg standard jute bags, moisture under 12.5%."
                value={description}
                onChange={e => setDescription(e.target.value)}
                className="w-full text-xs p-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-forest-500 focus:outline-none"
              ></textarea>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                className="w-full py-3 bg-forest-600 hover:bg-forest-700 text-white font-bold text-xs rounded-xl shadow-md transition-colors"
              >
                {language === 'hi' ? 'फसल अभी लाइव पोस्ट करें' : 'Post Crop Listing for Buyers'}
              </button>
            </div>
          </form>
        )}

      </div>
    </div>
  );
};
