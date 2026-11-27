import React, { useState } from 'react';
import { X, Phone, MessageSquare, CheckCircle2, ShieldCheck, Tag } from 'lucide-react';
import { MarketplaceListing } from '../../types';
import { useLanguage } from '../../context/LanguageContext';

interface DirectContactModalProps {
  listing: MarketplaceListing | null;
  onClose: () => void;
}

export const DirectContactModal: React.FC<DirectContactModalProps> = ({ listing, onClose }) => {
  const { language } = useLanguage();
  const [buyerName, setBuyerName] = useState('');
  const [buyerPhone, setBuyerPhone] = useState('');
  const [offerPrice, setOfferPrice] = useState('');
  const [offerSent, setOfferSent] = useState(false);

  if (!listing) return null;

  const handleSendOffer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!buyerName || !buyerPhone) return;
    setOfferSent(true);
    setTimeout(() => {
      setOfferSent(false);
      onClose();
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in">
      <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-200">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-forest-600">
              Direct Farmer Connect
            </span>
            <h3 className="text-xl font-black text-slate-900 font-display">
              {listing.cropName}
            </h3>
          </div>
          <button onClick={onClose} className="p-1 rounded-lg text-slate-400 hover:text-slate-600">
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Farmer Info Box */}
        <div className="my-5 p-4 rounded-2xl bg-forest-50/70 border border-forest-100 space-y-2">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-xs text-slate-500 font-semibold">Farmer</p>
              <h4 className="font-bold text-slate-900 text-sm flex items-center gap-1.5">
                <span>{listing.farmerName}</span>
                {listing.verifiedFarmer && (
                  <span title="Verified Farmer">
                    <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  </span>
                )}
              </h4>
              <p className="text-xs text-slate-500">{listing.farmerLocation}, {listing.state}</p>
            </div>
            <div className="text-right">
              <span className="text-xs text-slate-500 block">Asking Rate</span>
              <span className="text-lg font-black text-forest-800">
                ₹{listing.pricePerUnit}
              </span>
              <span className="text-[10px] text-slate-500 block">per {listing.unit}</span>
            </div>
          </div>

          <div className="pt-2 border-t border-forest-100 flex items-center justify-between text-xs text-forest-900 font-semibold">
            <span>Quantity: {listing.quantityAvailable}</span>
            <span>Grade: {listing.qualityGrade}</span>
          </div>
        </div>

        {offerSent ? (
          <div className="py-8 text-center space-y-3">
            <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h4 className="text-lg font-bold text-slate-800">
              {language === 'hi' ? 'खरीद प्रस्ताव किसान को भेजा गया!' : 'Offer Dispatched to Farmer!'}
            </h4>
            <p className="text-xs text-slate-600">
              {language === 'hi'
                ? `${listing.farmerName} जी को आपका फोन नंबर व रेट प्रस्ताव SMS द्वारा भेज दिया गया है।`
                : `Your buying offer of ₹${offerPrice || listing.pricePerUnit} has been notified to ${listing.farmerName}.`}
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {/* Quick Direct Calling Action Buttons */}
            <div className="grid grid-cols-2 gap-3">
              <a
                href={`tel:${listing.farmerPhone}`}
                className="py-3 px-4 bg-forest-600 hover:bg-forest-700 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-2 transition-all shadow"
              >
                <Phone className="w-4 h-4" />
                <span>{language === 'hi' ? 'सीधा कॉल करें' : 'Call Farmer Now'}</span>
              </a>

              <a
                href={`https://wa.me/${listing.farmerPhone.replace(/[^0-9]/g, '')}?text=Namaste%20${encodeURIComponent(listing.farmerName)},%20I%20am%20interested%20in%20buying%20your%20${encodeURIComponent(listing.cropName)}%20listed%20on%20Tyagi%20Farming.`}
                target="_blank"
                rel="noreferrer"
                className="py-3 px-4 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-2 transition-all shadow"
              >
                <MessageSquare className="w-4 h-4" />
                <span>WhatsApp</span>
              </a>
            </div>

            <div className="relative flex py-2 items-center">
              <div className="flex-grow border-t border-slate-200"></div>
              <span className="flex-shrink mx-3 text-[11px] uppercase tracking-wider text-slate-400 font-bold">
                {language === 'hi' ? 'या खरीद ऑफर भेजें' : 'Or Make Buying Offer'}
              </span>
              <div className="flex-grow border-t border-slate-200"></div>
            </div>

            {/* Negotiation Form */}
            <form onSubmit={handleSendOffer} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  {language === 'hi' ? 'खरीदार / मिलर का नाम *' : 'Your Name / Business Name *'}
                </label>
                <input
                  type="text"
                  placeholder="e.g. Vardhman Flour Mill or Sharma Traders"
                  value={buyerName}
                  onChange={e => setBuyerName(e.target.value)}
                  className="w-full text-xs p-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-forest-500 focus:outline-none"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    {language === 'hi' ? 'मोबाइल नंबर *' : 'Mobile Number *'}
                  </label>
                  <input
                    type="tel"
                    placeholder="e.g. 98110 54321"
                    value={buyerPhone}
                    onChange={e => setBuyerPhone(e.target.value)}
                    className="w-full text-xs p-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-forest-500 focus:outline-none"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    {language === 'hi' ? 'ऑफर दर (₹ / इकाई)' : 'Your Offer Rate (₹)'}
                  </label>
                  <input
                    type="number"
                    placeholder={`e.g. ${listing.pricePerUnit - 50}`}
                    value={offerPrice}
                    onChange={e => setOfferPrice(e.target.value)}
                    className="w-full text-xs p-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-forest-500 focus:outline-none"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-xl shadow transition-colors"
              >
                {language === 'hi' ? 'किसान को खरीद ऑफर भेजें' : 'Send Offer to Farmer'}
              </button>
            </form>
          </div>
        )}

      </div>
    </div>
  );
};
