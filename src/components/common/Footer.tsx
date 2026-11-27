import React from 'react';
import { 
  Sprout, 
  Phone, 
  Mail, 
  MapPin, 
  ShieldCheck, 
  Heart, 
  ExternalLink,
  Award
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { ActiveTab } from './Navbar';

interface FooterProps {
  setActiveTab: (tab: ActiveTab) => void;
}

export const Footer: React.FC<FooterProps> = ({ setActiveTab }) => {
  const { language } = useLanguage();

  const handleTabClick = (tab: ActiveTab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-forest-950 text-forest-200 pt-16 pb-8 border-t border-forest-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main 4-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          
          {/* Col 1: Brand & Mission */}
          <div className="space-y-4">
            <div className="flex flex-col items-start gap-3">
              <div className="bg-white p-2.5 rounded-2xl shadow-md border border-slate-100 inline-block">
                <img
                  src="/logo.jpg"
                  alt="Tyagi Farming - Grow • Learn • Prosper"
                  className="h-16 w-auto object-contain rounded-lg"
                />
              </div>
              <div>
                <span className="text-xl font-black text-white font-display">
                  Tyagi <span className="text-forest-400">Farming</span>
                </span>
                <p className="text-[11px] font-bold text-harvest-400 tracking-wider uppercase">
                  Grow • Learn • Prosper
                </p>
              </div>
            </div>
            <p className="text-sm text-forest-300 leading-relaxed">
              {language === 'hi'
                ? 'त्यागी फार्मिंग किसानों को वैज्ञानिक खेती तकनीक, लाइव मंडी भाव, सीधी फसल बिक्री और असली कृषि उत्पादों से सशक्त बनाने का राष्ट्रव्यापी मिशन है।'
                : 'Dedicated to empowering rural growers across India with real-time APMC mandi analytics, scientific crop guides, direct buyer marketplace and verified farm inputs.'}
            </p>
            <div className="flex items-center gap-2 text-xs text-harvest-400 bg-forest-900/80 p-2.5 rounded-lg border border-forest-800">
              <ShieldCheck className="w-4 h-4 shrink-0 text-harvest-400" />
              <span>Certified AgriTech & Progressive Farmer Network</span>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="space-y-3">
            <h4 className="text-white font-bold text-base tracking-wide uppercase text-sm border-b border-forest-800 pb-2">
              {language === 'hi' ? 'प्रमुख मॉड्यूल' : 'Core Modules'}
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <button 
                  onClick={() => handleTabClick('knowledge')} 
                  className="hover:text-white transition-colors flex items-center gap-2 text-forest-300"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-forest-500"></span>
                  {language === 'hi' ? 'फसल ज्ञान व गाइड' : 'Crop Guides & Tutorials'}
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleTabClick('mandi')} 
                  className="hover:text-white transition-colors flex items-center gap-2 text-forest-300"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-forest-500"></span>
                  {language === 'hi' ? 'दैनिक मंडी भाव व ग्राफ' : 'Daily Mandi Rates & Trends'}
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleTabClick('marketplace')} 
                  className="hover:text-white transition-colors flex items-center gap-2 text-forest-300"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-forest-500"></span>
                  {language === 'hi' ? 'किसान डायरेक्ट मंडी' : 'Sell Produce to Direct Buyers'}
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleTabClick('products')} 
                  className="hover:text-white transition-colors flex items-center gap-2 text-forest-300"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-forest-500"></span>
                  {language === 'hi' ? 'बीज, खाद व कृषि यंत्र' : 'Seeds, Nano-Fertilizers & Tools'}
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleTabClick('smart')} 
                  className="hover:text-white transition-colors flex items-center gap-2 text-forest-300"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-forest-500"></span>
                  {language === 'hi' ? 'स्मार्ट मौसम व एआई डॉक्टर' : 'Smart Weather & AI Crop Doctor'}
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleTabClick('community')} 
                  className="hover:text-white transition-colors flex items-center gap-2 text-forest-300"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-forest-500"></span>
                  {language === 'hi' ? 'किसान चौपाल चर्चा' : 'Farmer Community Forum'}
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleTabClick('about')} 
                  className="hover:text-white transition-colors flex items-center gap-2 text-harvest-300 font-bold"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-harvest-400"></span>
                  {language === 'hi' ? 'संस्थापक एवं हमारे बारे में (About Us)' : 'About Us & Founder'}
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Government Portals & Schemes */}
          <div className="space-y-3">
            <h4 className="text-white font-bold text-base tracking-wide uppercase text-sm border-b border-forest-800 pb-2">
              {language === 'hi' ? 'सरकारी कृषि पोर्टल' : 'Official Agri Portals'}
            </h4>
            <ul className="space-y-2 text-sm text-forest-300">
              <li>
                <a 
                  href="https://enam.gov.in" 
                  target="_blank" 
                  rel="noreferrer"
                  className="flex items-center justify-between hover:text-harvest-300 transition-colors group"
                >
                  <span>e-NAM (National Agriculture Market)</span>
                  <ExternalLink className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100" />
                </a>
              </li>
              <li>
                <a 
                  href="https://pmkisan.gov.in" 
                  target="_blank" 
                  rel="noreferrer"
                  className="flex items-center justify-between hover:text-harvest-300 transition-colors group"
                >
                  <span>PM-Kisan Samman Nidhi</span>
                  <ExternalLink className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100" />
                </a>
              </li>
              <li>
                <a 
                  href="https://soilhealth.dac.gov.in" 
                  target="_blank" 
                  rel="noreferrer"
                  className="flex items-center justify-between hover:text-harvest-300 transition-colors group"
                >
                  <span>Soil Health Card Portal</span>
                  <ExternalLink className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100" />
                </a>
              </li>
              <li>
                <a 
                  href="https://agricoop.nic.in" 
                  target="_blank" 
                  rel="noreferrer"
                  className="flex items-center justify-between hover:text-harvest-300 transition-colors group"
                >
                  <span>Ministry of Agriculture & Farmers Welfare</span>
                  <ExternalLink className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100" />
                </a>
              </li>
            </ul>

            <div className="pt-2">
              <span className="text-xs bg-forest-800 text-emerald-300 px-3 py-1.5 rounded-lg inline-flex items-center gap-1.5">
                <Award className="w-3.5 h-3.5 text-harvest-400" />
                Approved Agri-Advisory Partner
              </span>
            </div>
          </div>

          {/* Col 4: Contact & Hub Locations */}
          <div className="space-y-3">
            <h4 className="text-white font-bold text-base tracking-wide uppercase text-sm border-b border-forest-800 pb-2">
              {language === 'hi' ? 'संपर्क व केंद्र' : 'Agri Center & Contact'}
            </h4>
            <div className="space-y-3 text-sm text-forest-300">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-forest-400 shrink-0 mt-1" />
                <div>
                  <strong className="block text-white text-xs">Origin & Research Farm:</strong>
                  <span>Village Dhansholi, District Sambhal, Uttar Pradesh - 244302</span>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-forest-400 shrink-0 mt-1" />
                <div>
                  <strong className="block text-white text-xs">Agri Complex:</strong>
                  <span>Delhi-Meerut Expressway, Muradnagar, U.P. - 201206</span>
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-forest-400 shrink-0" />
                <span>+91 98721 44520 / 1800-180-1551</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-forest-400 shrink-0" />
                <span>contact@tyagifarming.com</span>
              </div>
            </div>

            <div className="pt-2">
              <div className="bg-forest-900 border border-forest-800 p-3 rounded-xl text-xs text-forest-300">
                <p className="font-semibold text-white mb-1">⏰ Field Support Timings</p>
                <p>Monday - Sunday: 06:00 AM - 08:00 PM</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Attribution */}
        <div className="border-t border-forest-900 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-forest-400">
          <p>
            © {new Date().getFullYear()} <span className="text-forest-200 font-semibold">Tyagi Farming</span>. All rights reserved. Built for Indian Farmers.
          </p>
          <p className="flex items-center gap-1.5">
            <span>Cultivated with pride</span>
            <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500" />
            <span>for the Annadata of India</span>
          </p>
        </div>

      </div>
    </footer>
  );
};
