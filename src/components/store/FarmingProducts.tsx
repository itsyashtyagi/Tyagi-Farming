import React, { useState } from 'react';
import { 
  Store, 
  Search, 
  Filter, 
  ShoppingCart, 
  Star, 
  ShieldCheck, 
  Truck, 
  CheckCircle2, 
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { PRODUCTS_DATA } from '../../data/productsData';
import { ProductItem } from '../../types';
import { useCart } from '../../context/CartContext';
import { useLanguage } from '../../context/LanguageContext';
import { ProductDetailModal } from './ProductDetailModal';

export const FarmingProducts: React.FC = () => {
  const { language } = useLanguage();
  const { addToCart } = useCart();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);

  const categories = ['All', 'Seeds', 'Fertilizers', 'Equipment', 'Irrigation'];

  const filteredProducts = PRODUCTS_DATA.filter(item => {
    const matchesSearch = 
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.hindiTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="py-10 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Module Header Banner */}
        <div className="bg-gradient-to-r from-sky-800 via-forest-800 to-forest-950 text-white rounded-3xl p-8 sm:p-10 mb-10 shadow-xl relative overflow-hidden">
          <div className="absolute -right-20 -bottom-20 w-72 h-72 bg-white/10 rounded-full blur-3xl pointer-events-none"></div>

          <div className="max-w-3xl space-y-4 relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-sky-900/80 text-sky-200 border border-sky-600/40">
              <Store className="w-3.5 h-3.5 text-harvest-300" />
              <span>Module 4 • Certified Farm Inputs & Machinery</span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-extrabold font-display">
              {language === 'hi' ? 'कृषि स्टोर: बीज, उर्वरक व कृषि उपकरण' : 'Farming Products: Seeds, Fertilizers & Equipment'}
            </h1>

            <p className="text-sm sm:text-base text-sky-100 leading-relaxed">
              {language === 'hi'
                ? 'उच्च अंकुरण प्रमाणित बीज, इफको नैनो उर्वरक, आधुनिक 16L स्प्रेयर और ड्रिप सिंचाई उपकरण सीधे अपने खेत के दरवाजे पर मंगवाएं।'
                : '100% genuine agri inputs, subsidized micro-irrigation sets, and bio-nutrients delivered directly to your village farm gate.'}
            </p>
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
                placeholder={language === 'hi' ? 'बीज, इफको, स्प्रेयर या खाद खोजें...' : 'Search seeds, fertilizer, sprayer or equipment...'}
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-forest-500 focus:bg-white focus:outline-none transition-all"
              />
            </div>

            {/* Category Filter Pills */}
            <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-1 md:pb-0">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                    selectedCategory === cat
                      ? 'bg-forest-600 text-white shadow-sm'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {cat === 'All' ? (language === 'hi' ? 'सभी श्रेणियां' : 'All Products') : cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredProducts.map(product => (
            <div
              key={product.id}
              className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group cursor-pointer"
              onClick={() => setSelectedProduct(product)}
            >
              <div>
                {/* Product Image */}
                <div className="relative h-48 w-full overflow-hidden bg-slate-100">
                  <img
                    src={product.image}
                    alt={product.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  {product.discountPercent > 0 && (
                    <span className="absolute top-3 left-3 bg-red-600 text-white text-[10px] font-black px-2 py-0.5 rounded-full shadow">
                      {product.discountPercent}% OFF
                    </span>
                  )}
                  <span className="absolute bottom-3 right-3 bg-white/95 text-slate-800 text-[11px] font-bold px-2 py-0.5 rounded-lg shadow-sm">
                    {product.brand}
                  </span>
                </div>

                {/* Details */}
                <div className="p-5 space-y-2">
                  <div className="flex items-center justify-between text-xs text-slate-400">
                    <span className="font-semibold text-forest-700">{product.category}</span>
                    <div className="flex items-center text-amber-500 font-bold">
                      <Star className="w-3.5 h-3.5 fill-amber-400" />
                      <span className="ml-1 text-slate-700">{product.rating}</span>
                    </div>
                  </div>

                  <h3 className="text-base font-bold text-slate-900 group-hover:text-forest-700 transition-colors font-display line-clamp-1">
                    {language === 'hi' ? product.hindiTitle : product.title}
                  </h3>

                  <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                    {product.description}
                  </p>

                  {/* Price */}
                  <div className="pt-2 flex items-baseline gap-2">
                    <span className="text-xl font-black text-forest-800">
                      ₹{product.price.toLocaleString('en-IN')}
                    </span>
                    {product.originalPrice > product.price && (
                      <span className="text-xs text-slate-400 line-through">
                        ₹{product.originalPrice.toLocaleString('en-IN')}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="p-5 pt-0">
                <button
                  type="button"
                  onClick={e => {
                    e.stopPropagation();
                    addToCart(product, 1);
                  }}
                  className="w-full py-2.5 bg-forest-600 hover:bg-forest-700 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-2 shadow-sm transition-all"
                >
                  <ShoppingCart className="w-4 h-4 text-harvest-300" />
                  <span>{language === 'hi' ? 'कार्ट में जोड़ें' : 'Add to Cart'}</span>
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Product Detail Modal */}
      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </div>
  );
};
