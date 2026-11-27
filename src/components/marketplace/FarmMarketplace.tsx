import React, { useState } from 'react';
import { 
  ShoppingBag, 
  Search, 
  Filter, 
  MapPin, 
  ShieldCheck, 
  Phone, 
  MessageSquare, 
  Plus, 
  Tag, 
  Calendar,
  CheckCircle2,
  Sparkles
} from 'lucide-react';
import { MARKETPLACE_LISTINGS } from '../../data/marketplaceData';
import { MarketplaceListing } from '../../types';
import { useLanguage } from '../../context/LanguageContext';
import { CropListingModal } from './CropListingModal';
import { DirectContactModal } from './DirectContactModal';

export const FarmMarketplace: React.FC = () => {
  const { language } = useLanguage();
  const [listings, setListings] = useState<MarketplaceListing[]>(MARKETPLACE_LISTINGS);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterOrganicOnly, setFilterOrganicOnly] = useState(false);
  const [selectedState, setSelectedState] = useState('All');
  const [isAddListingOpen, setIsAddListingOpen] = useState(false);
  const [contactModalListing, setContactModalListing] = useState<MarketplaceListing | null>(null);

  const states = ['All', 'Uttar Pradesh', 'Punjab', 'Haryana', 'Rajasthan', 'Maharashtra'];

  const filteredListings = listings.filter(item => {
    const matchesSearch = 
      item.cropName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.variety.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.farmerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.farmerLocation.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesOrganic = !filterOrganicOnly || item.organicCertified;
    const matchesState = selectedState === 'All' || item.state === selectedState;

    return matchesSearch && matchesOrganic && matchesState;
  });

  const handleAddNewListing = (newListing: MarketplaceListing) => {
    setListings(prev => [newListing, ...prev]);
  };

  return (
    <div className="py-10 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Module Header Banner */}
        <div className="bg-gradient-to-r from-forest-800 via-forest-900 to-forest-950 text-white rounded-3xl p-8 sm:p-10 mb-10 shadow-xl relative overflow-hidden">
          <div className="absolute -right-20 -bottom-20 w-72 h-72 bg-harvest-400/10 rounded-full blur-3xl pointer-events-none"></div>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
            <div className="max-w-2xl space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-forest-700 text-harvest-300 border border-forest-600">
                <ShoppingBag className="w-3.5 h-3.5" />
                <span>Module 3 • Farm Direct Marketplace</span>
              </div>

              <h1 className="text-3xl sm:text-4xl font-extrabold font-display">
                {language === 'hi' ? 'किसान डायरेक्ट मंडी (फसल सीधे बेचें)' : 'Farm Marketplace (Sell Crops Directly)'}
              </h1>

              <p className="text-sm sm:text-base text-forest-100/90 leading-relaxed">
                {language === 'hi'
                  ? 'बिना किसी आढ़त या दलाली के सीधे मिलर्स, निर्यातकों व व्यापारियों को अपनी फसल बेचें। अपना मूल्य खुद तय करें।'
                  : 'Empowering farmers to sell harvested crops directly to bulk food processors, flour mills, and grain exporters at zero commission.'}
              </p>
            </div>

            {/* Post Crop CTA */}
            <button
              onClick={() => setIsAddListingOpen(true)}
              className="flex items-center gap-2.5 px-6 py-3.5 bg-gradient-to-r from-harvest-500 to-harvest-600 hover:from-harvest-600 hover:to-harvest-700 text-forest-950 font-bold text-sm rounded-xl shadow-lg shadow-harvest-600/30 transition-all hover:scale-105 shrink-0 self-start md:self-center"
            >
              <Plus className="w-5 h-5" />
              <span>{language === 'hi' ? '+ अपनी फसल लिस्ट करें' : '+ Post Crop for Sale'}</span>
            </button>
          </div>
        </div>

        {/* Filter & Search Bar */}
        <div className="bg-white p-4 sm:p-6 rounded-2xl shadow-sm border border-slate-200 mb-8 space-y-4">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            {/* Search Input */}
            <div className="relative w-full md:w-96">
              <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder={language === 'hi' ? 'फसल, किसान या स्थान खोजें...' : 'Search crop, farmer name or location...'}
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-forest-500 focus:bg-white focus:outline-none transition-all"
              />
            </div>

            {/* Organic Toggle & State Pills */}
            <div className="flex items-center gap-3 overflow-x-auto w-full md:w-auto pb-1 md:pb-0">
              <label className="flex items-center gap-2 cursor-pointer text-xs font-bold text-slate-700 bg-slate-100 px-3 py-2 rounded-xl border border-slate-200 select-none shrink-0">
                <input
                  type="checkbox"
                  checked={filterOrganicOnly}
                  onChange={e => setFilterOrganicOnly(e.target.checked)}
                  className="rounded text-forest-600 focus:ring-forest-500"
                />
                <span>{language === 'hi' ? 'केवल जैविक (Organic)' : 'Organic Only'}</span>
              </label>

              <div className="flex items-center gap-1.5 shrink-0">
                {states.map(st => (
                  <button
                    key={st}
                    onClick={() => setSelectedState(st)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                      selectedState === st
                        ? 'bg-forest-600 text-white'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {st === 'All' ? (language === 'hi' ? 'सभी राज्य' : 'All States') : st}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Listings Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredListings.map(item => (
            <div
              key={item.id}
              className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                {/* Crop Image */}
                <div className="relative h-48 w-full overflow-hidden bg-slate-100">
                  <img
                    src={item.images[0]}
                    alt={item.cropName}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-3 left-3 flex gap-2">
                    {item.organicCertified && (
                      <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-emerald-700 text-white shadow-sm flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3" />
                        <span>Organic Certified</span>
                      </span>
                    )}
                    <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-white/95 text-slate-800 shadow-sm">
                      Grade {item.qualityGrade}
                    </span>
                  </div>

                  <div className="absolute bottom-3 right-3 bg-slate-900/80 backdrop-blur-sm text-harvest-400 font-extrabold text-sm px-3 py-1 rounded-lg">
                    ₹{item.pricePerUnit.toLocaleString('en-IN')} / {item.unit}
                  </div>
                </div>

                {/* Body Content */}
                <div className="p-5 space-y-3">
                  <div className="flex items-center justify-between text-xs text-slate-400">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{item.createdAt}</span>
                    </span>
                    <span className="font-semibold text-slate-600">Available: {item.quantityAvailable}</span>
                  </div>

                  <h3 className="text-xl font-bold text-slate-900 group-hover:text-forest-700 transition-colors font-display">
                    {item.cropName}
                  </h3>

                  <p className="text-xs text-slate-500 font-medium">
                    {item.variety}
                  </p>

                  <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                    {item.description}
                  </p>

                  {/* Farmer Info Strip */}
                  <div className="bg-forest-50/70 p-3 rounded-xl border border-forest-100 flex items-center justify-between">
                    <div>
                      <div className="flex items-center gap-1 text-xs font-bold text-slate-800">
                        <span>{item.farmerName}</span>
                        {item.verifiedFarmer && (
                          <ShieldCheck className="w-3.5 h-3.5 text-forest-600" />
                        )}
                      </div>
                      <div className="text-[11px] text-slate-500 flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-slate-400" />
                        <span>{item.farmerLocation}</span>
                      </div>
                    </div>
                    {item.negotiable && (
                      <span className="text-[10px] font-bold text-amber-700 bg-amber-100 px-2 py-0.5 rounded">
                        Negotiable
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="p-5 pt-0">
                <button
                  onClick={() => setContactModalListing(item)}
                  className="w-full py-2.5 bg-forest-600 hover:bg-forest-700 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-2 shadow-sm transition-all"
                >
                  <Phone className="w-4 h-4 text-harvest-300" />
                  <span>{language === 'hi' ? 'सीधा संपर्क / खरीद प्रस्ताव' : 'Contact Farmer & Make Offer'}</span>
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Modals */}
      <CropListingModal
        isOpen={isAddListingOpen}
        onClose={() => setIsAddListingOpen(false)}
        onAddListing={handleAddNewListing}
      />

      <DirectContactModal
        listing={contactModalListing}
        onClose={() => setContactModalListing(null)}
      />
    </div>
  );
};
