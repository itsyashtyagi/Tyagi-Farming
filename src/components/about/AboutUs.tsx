import React from 'react';
import { 
  HeartHandshake, 
  MapPin, 
  Calendar, 
  Award, 
  ShieldCheck, 
  Sprout, 
  Users, 
  TrendingUp, 
  Quote, 
  CheckCircle2, 
  ArrowRight,
  PhoneCall
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { ActiveTab } from '../common/Navbar';

interface AboutUsProps {
  setActiveTab: (tab: ActiveTab) => void;
}

export const AboutUs: React.FC<AboutUsProps> = ({ setActiveTab }) => {
  const { language } = useLanguage();

  return (
    <div className="py-10 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Hero Banner */}
        <div className="bg-gradient-to-r from-forest-900 via-forest-800 to-forest-950 text-white rounded-3xl p-8 sm:p-12 mb-10 shadow-xl relative overflow-hidden">
          <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-harvest-400/10 rounded-full blur-3xl pointer-events-none"></div>

          <div className="max-w-3xl space-y-4 relative z-10">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold bg-forest-700/80 text-harvest-300 border border-forest-600">
              <HeartHandshake className="w-4 h-4" />
              <span>{language === 'hi' ? 'त्यागी फार्मिंग की पहचान एवं प्रेरणा' : 'Our Heritage & Founding Vision'}</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-black font-display tracking-tight text-white">
              {language === 'hi' ? 'हमारे बारे में: त्यागी फार्मिंग' : 'About Us: Tyagi Farming'}
            </h1>

            <p className="text-base sm:text-lg text-forest-100/90 leading-relaxed font-normal">
              {language === 'hi'
                ? 'संभल (उत्तर प्रदेश) की उपजाऊ मिट्टी से उपजा एक सच्चा किसान संकल्प—भारत के अन्नदाताओं को बिचौलियों से मुक्त कर वैज्ञानिक तकनीक व उचित मूल्य से समृद्ध बनाना।'
                : 'Born from the fertile soils of Sambhal (Uttar Pradesh)—a grassroots mission dedicated to liberating farmers from intermediaries through scientific agronomy, transparency, and collective strength.'}
            </p>
          </div>
        </div>

        {/* Founder Spotlight Card */}
        <div className="bg-white rounded-3xl border border-slate-200/90 shadow-md p-6 sm:p-10 mb-12 relative overflow-hidden">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* Left: Founder Portrait Photo (4 cols) */}
            <div className="lg:col-span-4 flex flex-col items-center">
              <div className="relative group w-full max-w-xs">
                {/* Ambient glow accent */}
                <div className="absolute -inset-1.5 bg-gradient-to-tr from-forest-600 to-harvest-400 rounded-3xl blur-md opacity-40 group-hover:opacity-60 transition duration-300"></div>

                <div className="relative rounded-3xl overflow-hidden bg-slate-100 border-2 border-white shadow-xl aspect-[3/4]">
                  <img
                    src="/images/founder-satypal-singh-tyagi.jpg"
                    alt="Satypal Singh Tyagi - Founder of Tyagi Farming"
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
                  />
                  
                  {/* Floating verification badge */}
                  <div className="absolute bottom-3 left-3 right-3 bg-slate-900/85 backdrop-blur-md text-white p-2.5 rounded-xl text-center border border-white/20">
                    <span className="text-xs font-bold text-harvest-300 block">
                      {language === 'hi' ? 'संस्थापक एवं प्रेरणास्रोत' : 'Founder & Ground Agronomist'}
                    </span>
                    <span className="text-[11px] text-slate-300">
                      {language === 'hi' ? '40+ वर्ष का जमीनी खेती अनुभव' : '40+ Years Hands-on Agriculture'}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Founder Bio & Words (8 cols) */}
            <div className="lg:col-span-8 space-y-6">
              
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span className="px-3 py-1 rounded-full text-xs font-bold bg-forest-100 text-forest-800 border border-forest-200">
                    {language === 'hi' ? 'मुख्य संस्थापक' : 'Chief Founder'}
                  </span>
                  <span className="px-3 py-1 rounded-full text-xs font-bold bg-amber-50 text-amber-800 border border-amber-200 flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{language === 'hi' ? 'आयु: 60 वर्ष' : 'Age: 60 Years'}</span>
                  </span>
                </div>

                <h2 className="text-3xl sm:text-4xl font-black text-slate-900 font-display">
                  {language === 'hi' ? 'सत्यपाल सिंह त्यागी' : 'Satypal Singh Tyagi'}
                </h2>

                <div className="flex items-center gap-2 text-sm text-slate-600 font-semibold mt-1">
                  <MapPin className="w-4 h-4 text-forest-600 shrink-0" />
                  <span>
                    {language === 'hi' 
                      ? 'ग्राम धानशोली, जिला संभल, उत्तर प्रदेश' 
                      : 'Village Dhansholi, District Sambhal, Uttar Pradesh'}
                  </span>
                </div>
              </div>

              {/* Founder's Personal Message Quote */}
              <div className="bg-forest-50/80 p-5 sm:p-6 rounded-2xl border border-forest-200/80 relative">
                <Quote className="w-8 h-8 text-forest-300 absolute top-4 right-4 opacity-50" />
                <p className="text-sm sm:text-base text-forest-950 leading-relaxed font-medium italic relative z-10">
                  {language === 'hi' ? (
                    <>
                      “मैंने अपनी जिंदगी के 60 सालों में संभल के खेतों में पसीना बहाते हुए किसान के दर्द और उसकी मेहनत को बहुत करीब से देखा है। जब फसल पकती है, तो बिचौलिये औने-पौने दामों में लूट लेते हैं, और खाद-बीज के नाम पर नकली उत्पाद थमा दिए जाते हैं।<br/><br/>
                      <strong>त्यागी फार्मिंग</strong> की नींव मैंने इसीलिए रखी ताकि हमारे देश का कोई भी किसान खुद को अकेला या लाचार न समझे। अपनी फसल का मूल्य किसान खुद तय करेगा, बिना किसी दलाली के सीधे खरीदार को बेचेगा, और वैज्ञानिक तकनीक से हर एकड़ में भरपूर पैदावार लेगा।”
                    </>
                  ) : (
                    <>
                      “Over my 60 years walking the furrows of Sambhal, I have lived the struggles of our farmers firsthand—middlemen buying our sweat and toil at throwaway rates, counterfeit inputs flooding the market, and lack of real-time market transparency.<br/><br/>
                      I founded <strong>Tyagi Farming</strong> from our home in village Dhansholi with one unshakeable conviction: India’s farmer is the foundation of the nation and deserves direct market power, genuine agri supplies, and modern scientific guidance at zero commission.”
                    </>
                  )}
                </p>
                <div className="mt-4 pt-3 border-t border-forest-200/60 flex items-center justify-between text-xs font-bold text-forest-800">
                  <span>— सत्यपाल सिंह त्यागी (संस्थापक, त्यागी फार्मिंग)</span>
                  <span className="text-forest-600">ग्राम धानशोली (संभल)</span>
                </div>
              </div>

              {/* Founder Key Metrics */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
                <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200">
                  <span className="text-[11px] text-slate-500 font-semibold block">
                    {language === 'hi' ? 'जन्मस्थान व कर्मभूमि' : 'Home Village'}
                  </span>
                  <span className="text-sm font-bold text-slate-900 block truncate">
                    धानशोली (Dhansholi)
                  </span>
                  <span className="text-[10px] text-slate-500">संभल, उत्तर प्रदेश</span>
                </div>

                <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200">
                  <span className="text-[11px] text-slate-500 font-semibold block">
                    {language === 'hi' ? 'खेती विशेषज्ञता' : 'Core Crops'}
                  </span>
                  <span className="text-sm font-bold text-forest-800 block truncate">
                    गेहूं, गन्ना, सरसों व दालें
                  </span>
                  <span className="text-[10px] text-slate-500">जैविक व आधुनिक विधि</span>
                </div>

                <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 col-span-2 sm:col-span-1">
                  <span className="text-[11px] text-slate-500 font-semibold block">
                    {language === 'hi' ? 'लक्ष्य व मिशन' : 'Platform Mission'}
                  </span>
                  <span className="text-sm font-bold text-amber-700 block truncate">
                    0% दलाली • 100% पारदर्शिता
                  </span>
                  <span className="text-[10px] text-slate-500">किसान समृद्धि अभियान</span>
                </div>
              </div>

            </div>
          </div>
        </div>

        {/* 3 Core Pillars of Tyagi Farming */}
        <div className="mb-14">
          <div className="text-center max-w-2xl mx-auto mb-8 space-y-2">
            <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-display">
              {language === 'hi' ? 'त्यागी फार्मिंग के तीन मूल सिद्धांत' : 'The Three Core Principles We Live By'}
            </h3>
            <p className="text-xs sm:text-sm text-slate-600">
              {language === 'hi' 
                ? 'संस्थापक सत्यपाल सिंह त्यागी जी के जीवन मूल्यों पर आधारित पारदर्शी व्यवस्था'
                : 'Guiding values derived from founder Satypal Singh Tyagi’s lifelong farming practice'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-forest-100 text-forest-700 flex items-center justify-center font-bold">
                <Sprout className="w-6 h-6 text-forest-700" />
              </div>
              <h4 className="text-lg font-bold text-slate-900 font-display">
                {language === 'hi' ? '1. मिट्टी से जुड़ा प्रामाणिक ज्ञान' : '1. Ground-Rooted Agronomy'}
              </h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                {language === 'hi'
                  ? 'हमारी हर फसल संदर्शिका और सलाह वातानुकूलित कमरों में नहीं, बल्कि धानशोली और पश्चिमी उत्तर प्रदेश के खेतों में धूप और मिट्टी के बीच परखी गई है।'
                  : 'Every cultivation guide and disease remedy is tested on actual farms in Dhansholi, Sambhal, combining traditional wisdom with ICAR scientific protocols.'}
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center font-bold">
                <TrendingUp className="w-6 h-6 text-amber-700" />
              </div>
              <h4 className="text-lg font-bold text-slate-900 font-display">
                {language === 'hi' ? '2. शून्य बिचौलिया (0% Commission)' : '2. Zero Middlemen Realization'}
              </h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                {language === 'hi'
                  ? 'किसान अपनी उपज का मूल्य स्वयं निर्धारित करता है और मिलर्स व थोक खरीदारों से सीधे जुड़ता है। कोई आढ़त नहीं, कोई छिपा शुल्क नहीं।'
                  : 'Empowering growers to fix their own selling rates and connect directly with rice mills, exporters, and processors without broker cuts.'}
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold">
                <Users className="w-6 h-6 text-emerald-700" />
              </div>
              <h4 className="text-lg font-bold text-slate-900 font-display">
                {language === 'hi' ? '3. परस्पर सहयोग व किसान एकता' : '3. Agricultural Brotherhood'}
              </h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                {language === 'hi'
                  ? 'किसान चौपाल के माध्यम से 50,000 से अधिक किसान एक दूसरे के सुख-दुख, रोग निदान और सफलता के नुस्खे साझा करते हैं।'
                  : 'Fostering peer-to-peer farmer cooperation through Kisan Charcha where 50,000+ growers solve field challenges collectively.'}
              </p>
            </div>

          </div>
        </div>

        {/* CTA to Connect with Platform */}
        <div className="bg-gradient-to-r from-forest-800 to-forest-950 text-white rounded-3xl p-8 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="space-y-2 text-center md:text-left">
            <h3 className="text-2xl font-bold font-display text-white">
              {language === 'hi' ? 'सत्यपाल सिंह त्यागी जी के मिशन से जुड़ें' : 'Join Satypal Singh Tyagi’s Mission for Indian Agriculture'}
            </h3>
            <p className="text-xs sm:text-sm text-forest-200 max-w-xl">
              {language === 'hi'
                ? 'क्या आप अपनी फसल का सही मूल्य पाना चाहते हैं या आधुनिक खेती सीखना चाहते हैं? आज ही त्यागी फार्मिंग परिवार का हिस्सा बनें।'
                : 'Looking to get the right price for your harvest or adopt precision farming? Become part of the Tyagi Farming movement today.'}
            </p>
          </div>

          <div className="flex flex-wrap gap-3 shrink-0">
            <button
              onClick={() => setActiveTab('marketplace')}
              className="px-6 py-3 bg-gradient-to-r from-harvest-500 to-harvest-600 hover:from-harvest-600 hover:to-harvest-700 text-slate-950 font-bold text-xs uppercase tracking-wide rounded-xl shadow-md transition-all hover:scale-105"
            >
              {language === 'hi' ? 'फसल बिक्री शुरू करें' : 'Sell Produce Now'}
            </button>
            <button
              onClick={() => setActiveTab('community')}
              className="px-6 py-3 bg-forest-700 hover:bg-forest-600 text-white font-semibold text-xs rounded-xl border border-forest-600 transition-colors"
            >
              {language === 'hi' ? 'किसान चौपाल में जुड़ें' : 'Join Community'}
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
