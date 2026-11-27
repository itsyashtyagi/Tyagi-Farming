import React, { useState } from 'react';
import { X, Trash2, ShoppingBag, Plus, Minus, CheckCircle, ArrowRight } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useLanguage } from '../../context/LanguageContext';

export const CartDrawer: React.FC = () => {
  const { cart, removeFromCart, updateQuantity, clearCart, cartCount, totalPrice, isCartOpen, setIsCartOpen } = useCart();
  const { language } = useLanguage();
  const [checkoutSuccess, setCheckoutSuccess] = useState(false);
  const [farmerDetails, setFarmerDetails] = useState({
    name: '',
    phone: '',
    village: '',
    district: '',
    paymentMethod: 'cod'
  });

  if (!isCartOpen) return null;

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!farmerDetails.name || !farmerDetails.phone || !farmerDetails.village) {
      alert(language === 'hi' ? 'कृपया अपना नाम, फोन नंबर और गांव दर्ज करें।' : 'Please enter your Name, Phone Number, and Village.');
      return;
    }
    setCheckoutSuccess(true);
    setTimeout(() => {
      clearCart();
    }, 1500);
  };

  const deliveryCharge = totalPrice > 1999 ? 0 : 99;
  const grandTotal = totalPrice + deliveryCharge;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-slate-900/60 backdrop-blur-sm flex justify-end animate-fade-in">
      <div className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col">
        
        {/* Drawer Header */}
        <div className="p-4 bg-forest-900 text-white flex items-center justify-between border-b border-forest-800">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-harvest-400" />
            <h3 className="font-bold text-lg">
              {language === 'hi' ? 'कृषि कार्ट' : 'Agri Cart'} ({cartCount})
            </h3>
          </div>
          <button
            onClick={() => setIsCartOpen(false)}
            aria-label="Close Cart Drawer"
            className="p-1.5 rounded-lg hover:bg-forest-800 text-forest-200 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {checkoutSuccess ? (
          /* Order Confirmation Screen */
          <div className="flex-1 p-6 flex flex-col items-center justify-center text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center animate-bounce">
              <CheckCircle className="w-10 h-10" />
            </div>
            <h4 className="text-2xl font-bold text-slate-800">
              {language === 'hi' ? 'ऑर्डर सफलतापूर्वक दर्ज हो गया!' : 'Order Placed Successfully!'}
            </h4>
            <p className="text-sm text-slate-600">
              {language === 'hi'
                ? `धन्यवाद ${farmerDetails.name} जी! हमारे एग्री एक्सपर्ट आपके गांव ${farmerDetails.village} में 2-3 दिनों में डिलीवरी करेंगे।`
                : `Thank you ${farmerDetails.name}! Tyagi Farming dispatch hub will deliver your inputs to ${farmerDetails.village} within 2-3 days.`}
            </p>
            <div className="bg-forest-50 border border-forest-200 rounded-xl p-4 text-xs text-forest-800 text-left w-full space-y-1">
              <p><strong>Tracking Order ID:</strong> TYAGI-{Math.floor(100000 + Math.random() * 900000)}</p>
              <p><strong>Payment:</strong> {farmerDetails.paymentMethod === 'cod' ? 'Cash on Delivery (Pay at Farm)' : 'Kisan UPI on Delivery'}</p>
              <p><strong>Total Amount:</strong> ₹{grandTotal.toLocaleString('en-IN')}</p>
            </div>
            <button
              onClick={() => {
                setCheckoutSuccess(false);
                setIsCartOpen(false);
              }}
              className="w-full py-3 bg-forest-600 hover:bg-forest-700 text-white font-bold rounded-xl transition-colors"
            >
              {language === 'hi' ? 'खेती जारी रखें' : 'Continue Shopping'}
            </button>
          </div>
        ) : cart.length === 0 ? (
          /* Empty Cart Screen */
          <div className="flex-1 p-6 flex flex-col items-center justify-center text-center space-y-3">
            <div className="w-16 h-16 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center">
              <ShoppingBag className="w-8 h-8" />
            </div>
            <p className="font-semibold text-slate-700">
              {language === 'hi' ? 'आपकी कार्ट अभी खाली है' : 'Your agri cart is empty'}
            </p>
            <p className="text-xs text-slate-500">
              {language === 'hi'
                ? 'प्रमाणित बीज, इफको नैनो यूरिया या स्प्रेयर उपकरण जोड़ें।'
                : 'Browse verified seeds, nano-fertilizers, or precision sprayers.'}
            </p>
            <button
              onClick={() => setIsCartOpen(false)}
              className="mt-4 px-6 py-2.5 bg-forest-600 text-white text-sm font-semibold rounded-xl hover:bg-forest-700"
            >
              {language === 'hi' ? 'कृषि स्टोर देखें' : 'Explore Agri Store'}
            </button>
          </div>
        ) : (
          /* Cart List & Quick Checkout Form */
          <>
            <div className="flex-1 overflow-y-auto p-4 space-y-3 divide-y divide-slate-100">
              {cart.map(item => (
                <div key={item.product.id} className="pt-3 first:pt-0 flex gap-3 items-center">
                  <img
                    src={item.product.image}
                    alt={item.product.title}
                    className="w-16 h-16 rounded-lg object-cover border border-slate-200 shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <h5 className="text-sm font-semibold text-slate-800 truncate">
                      {language === 'hi' ? item.product.hindiTitle : item.product.title}
                    </h5>
                    <p className="text-xs text-slate-500">{item.product.brand}</p>
                    <div className="flex items-center justify-between mt-2">
                      <span className="font-bold text-forest-700 text-sm">
                        ₹{(item.product.price * item.quantity).toLocaleString('en-IN')}
                      </span>

                      {/* Quantity Controls */}
                      <div className="flex items-center border border-slate-200 rounded-lg overflow-hidden">
                        <button
                          onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                          className="p-1 hover:bg-slate-100 text-slate-600"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="px-2 text-xs font-bold text-slate-800">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                          className="p-1 hover:bg-slate-100 text-slate-600"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <button
                        onClick={() => removeFromCart(item.product.id)}
                        className="text-slate-400 hover:text-red-500 transition-colors p-1"
                        title="Remove"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}

              {/* Farmer Quick Delivery Details */}
              <div className="pt-4 mt-4 space-y-3">
                <h6 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  {language === 'hi' ? 'खेत डिलीवरी पता' : 'Farm Delivery Address'}
                </h6>
                <div className="space-y-2">
                  <input
                    type="text"
                    placeholder={language === 'hi' ? 'किसान का पूरा नाम *' : 'Farmer Full Name *'}
                    value={farmerDetails.name}
                    onChange={e => setFarmerDetails({ ...farmerDetails, name: e.target.value })}
                    className="w-full text-xs p-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-forest-500 focus:outline-none"
                    required
                  />
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="tel"
                      placeholder={language === 'hi' ? 'मोबाइल नंबर *' : 'Mobile Number *'}
                      value={farmerDetails.phone}
                      onChange={e => setFarmerDetails({ ...farmerDetails, phone: e.target.value })}
                      className="w-full text-xs p-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-forest-500 focus:outline-none"
                      required
                    />
                    <input
                      type="text"
                      placeholder={language === 'hi' ? 'गांव / तहसील *' : 'Village / Tehsil *'}
                      value={farmerDetails.village}
                      onChange={e => setFarmerDetails({ ...farmerDetails, village: e.target.value })}
                      className="w-full text-xs p-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-forest-500 focus:outline-none"
                      required
                    />
                  </div>
                  <div className="flex gap-4 text-xs pt-1">
                    <label className="flex items-center gap-1.5 cursor-pointer">
                      <input
                        type="radio"
                        name="pay"
                        value="cod"
                        checked={farmerDetails.paymentMethod === 'cod'}
                        onChange={() => setFarmerDetails({ ...farmerDetails, paymentMethod: 'cod' })}
                      />
                      <span>{language === 'hi' ? 'कैश ऑन डिलीवरी (खेत पर भुगतान)' : 'Cash on Delivery (Pay at Farm)'}</span>
                    </label>
                  </div>
                </div>
              </div>
            </div>

            {/* Drawer Footer & Checkout Button */}
            <div className="p-4 bg-slate-50 border-t border-slate-200 space-y-3">
              <div className="space-y-1 text-xs text-slate-600">
                <div className="flex justify-between">
                  <span>{language === 'hi' ? 'उत्पाद मूल्य' : 'Subtotal'}</span>
                  <span className="font-semibold text-slate-800">₹{totalPrice.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between">
                  <span>{language === 'hi' ? 'खेत डिलीवरी' : 'Farm Delivery'}</span>
                  <span>{deliveryCharge === 0 ? <strong className="text-emerald-600">FREE</strong> : `₹${deliveryCharge}`}</span>
                </div>
                <div className="flex justify-between text-sm font-bold text-slate-900 pt-1 border-t border-slate-200">
                  <span>{language === 'hi' ? 'कुल राशि' : 'Total Amount'}</span>
                  <span className="text-forest-700">₹{grandTotal.toLocaleString('en-IN')}</span>
                </div>
              </div>

              <button
                onClick={handleCheckoutSubmit}
                className="w-full py-3 bg-forest-600 hover:bg-forest-700 text-white font-bold text-sm rounded-xl flex items-center justify-center gap-2 shadow-md hover:shadow-lg transition-all"
              >
                <span>{language === 'hi' ? 'ऑर्डर की पुष्टि करें' : 'Confirm Farm Delivery Order'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </>
        )}

      </div>
    </div>
  );
};
