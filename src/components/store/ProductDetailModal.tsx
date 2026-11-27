import React, { useState } from 'react';
import { X, Star, ShoppingCart, ShieldCheck, Truck, RotateCcw, CheckCircle2 } from 'lucide-react';
import { ProductItem } from '../../types';
import { useCart } from '../../context/CartContext';
import { useLanguage } from '../../context/LanguageContext';

interface ProductDetailModalProps {
  product: ProductItem | null;
  onClose: () => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({ product, onClose }) => {
  const { language } = useLanguage();
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);

  if (!product) return null;

  const handleAddToCart = () => {
    addToCart(product, quantity);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-fade-in">
      <div className="bg-white rounded-3xl max-w-3xl w-full p-6 sm:p-8 shadow-2xl border border-slate-200 max-h-[90vh] overflow-y-auto">
        
        {/* Header */}
        <div className="flex justify-between items-start pb-4 border-b border-slate-100">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-forest-600">
              {product.brand}
            </span>
            <h3 className="text-xl sm:text-2xl font-black text-slate-900 font-display">
              {language === 'hi' ? product.hindiTitle : product.title}
            </h3>
          </div>
          <button onClick={onClose} className="p-1 rounded-lg text-slate-400 hover:text-slate-600">
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Product Details Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-6">
          {/* Image */}
          <div className="relative rounded-2xl overflow-hidden bg-slate-100 h-64 border border-slate-200">
            <img
              src={product.image}
              alt={product.title}
              className="w-full h-full object-cover"
            />
            {product.discountPercent > 0 && (
              <span className="absolute top-3 left-3 bg-red-600 text-white text-xs font-black px-2.5 py-1 rounded-full shadow">
                {product.discountPercent}% OFF
              </span>
            )}
          </div>

          {/* Pricing & Description */}
          <div className="space-y-4 flex flex-col justify-between">
            <div>
              {/* Rating */}
              <div className="flex items-center gap-1.5 mb-2">
                <div className="flex items-center text-amber-500">
                  <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                  <span className="ml-1 text-xs font-bold text-slate-800">{product.rating}</span>
                </div>
                <span className="text-xs text-slate-400">({product.reviewsCount} verified reviews)</span>
              </div>

              {/* Price */}
              <div className="flex items-baseline gap-2 mb-3">
                <span className="text-3xl font-black text-forest-800">
                  ₹{product.price.toLocaleString('en-IN')}
                </span>
                {product.originalPrice > product.price && (
                  <span className="text-sm text-slate-400 line-through">
                    ₹{product.originalPrice.toLocaleString('en-IN')}
                  </span>
                )}
              </div>

              <p className="text-xs text-slate-600 leading-relaxed">
                {product.description}
              </p>

              {/* Dosage / Usage info */}
              {product.dosageOrUsage && (
                <div className="mt-3 p-3 rounded-xl bg-forest-50 border border-forest-100 text-xs text-forest-900">
                  <strong className="block font-bold mb-0.5">🌾 Application Dosage / Usage:</strong>
                  <span>{product.dosageOrUsage}</span>
                </div>
              )}
            </div>

            {/* Quantity Selector & Add to Cart */}
            <div className="pt-4 border-t border-slate-100 space-y-3">
              <div className="flex items-center gap-3">
                <span className="text-xs font-bold text-slate-700">Quantity:</span>
                <div className="flex items-center border border-slate-200 rounded-xl overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-xs font-bold"
                  >
                    -
                  </button>
                  <span className="px-4 text-xs font-bold text-slate-800">{quantity}</span>
                  <button
                    type="button"
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-xs font-bold"
                  >
                    +
                  </button>
                </div>
              </div>

              <button
                onClick={handleAddToCart}
                className="w-full py-3 bg-forest-600 hover:bg-forest-700 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-2 shadow-md transition-all hover:scale-[1.02]"
              >
                <ShoppingCart className="w-4 h-4 text-harvest-300" />
                <span>{language === 'hi' ? 'कार्ट में जोड़ें' : 'Add to Agri Cart'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Specifications Table */}
        <div className="border-t border-slate-100 pt-5">
          <h4 className="text-sm font-bold text-slate-900 mb-3 font-display">
            {language === 'hi' ? 'तकनीकी विनिर्देश' : 'Product Technical Specifications'}
          </h4>
          <div className="grid grid-cols-2 gap-2 text-xs">
            {Object.entries(product.specifications).map(([key, val]) => (
              <div key={key} className="bg-slate-50 p-2.5 rounded-lg border border-slate-100 flex justify-between">
                <span className="text-slate-500 font-medium">{key}</span>
                <span className="text-slate-800 font-bold">{val}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Trust Badges */}
        <div className="grid grid-cols-3 gap-3 mt-6 pt-4 border-t border-slate-100 text-center text-[11px] text-slate-500">
          <div className="flex flex-col items-center gap-1">
            <ShieldCheck className="w-5 h-5 text-emerald-600" />
            <span>100% Genuine Certified</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <Truck className="w-5 h-5 text-forest-600" />
            <span>Direct Farm Delivery</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <RotateCcw className="w-5 h-5 text-blue-600" />
            <span>7 Days Replacement</span>
          </div>
        </div>

      </div>
    </div>
  );
};
