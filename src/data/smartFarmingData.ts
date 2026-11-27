import { SmartWeatherData } from '../types';

export const INITIAL_WEATHER_DATA: SmartWeatherData = {
  location: 'Meerut - NCR Agro Zone',
  state: 'Uttar Pradesh',
  temperature: 24,
  feelsLike: 25,
  condition: 'Sunny & Favorable for Sowing',
  humidity: 58,
  windSpeed: 8,
  rainProbability: 5,
  uvIndex: 4,
  soilMoisture: 42,
  advisory: 'Excellent conditions for Rabi wheat and mustard vegetative growth. Ideal time for first top-dressing of urea or nano-urea spray.',
  spraySuitable: true,
  sprayReason: 'Low wind velocity (8 km/h) and minimal rain probability (<10%) make morning 8 AM - 11 AM ideal for foliar nutrition and pest spraying.',
  forecast: [
    { day: 'Today', temp: '24° / 12°', rainProb: 5, icon: 'sun', recommendation: 'Safe for spraying & irrigation' },
    { day: 'Tomorrow', temp: '25° / 13°', rainProb: 10, icon: 'sun', recommendation: 'Good for weed removal & field hoeing' },
    { day: 'Thursday', temp: '23° / 11°', rainProb: 20, icon: 'cloud-sun', recommendation: 'Moderate breeze; spray early morning' },
    { day: 'Friday', temp: '22° / 10°', rainProb: 15, icon: 'sun', recommendation: 'Optimal for nitrogen top-dressing' },
    { day: 'Saturday', temp: '21° / 9°', rainProb: 35, icon: 'cloud-rain', recommendation: 'Hold heavy irrigation; light rain possible' },
  ]
};

export interface CropDiseaseModel {
  id: string;
  crop: string;
  name: string;
  hindiName: string;
  severity: 'Low' | 'Moderate' | 'Critical';
  image: string;
  symptoms: string[];
  cause: string;
  chemicalControl: string;
  organicRemedy: string;
}

export const CROP_DISEASES: CropDiseaseModel[] = [
  {
    id: 'dis-1',
    crop: 'Wheat',
    name: 'Yellow Rust / Stripe Rust',
    hindiName: 'पीला रतुआ (गेहूं)',
    severity: 'Critical',
    image: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=600&q=80',
    symptoms: [
      'Bright yellow powdery pustules forming parallel stripes on leaf blades',
      'Chlorotic streaks withering foliage prematurely',
      'Severely shriveled grains if untreated during flowering'
    ],
    cause: 'Fungus Puccinia striiformis favored by high humidity and temperatures between 10°C - 20°C.',
    chemicalControl: 'Foliar spray with Propiconazole 25% EC (Tilt) @ 1 ml/L or Tebuconazole @ 1 ml/L in 200L water/acre.',
    organicRemedy: 'Spray 5% sour buttermilk (khatti chhaachh) mixed with copper vessel extract, or Trichoderma viride @ 5g/L.'
  },
  {
    id: 'dis-2',
    crop: 'Paddy / Rice',
    name: 'Sheath Blight',
    hindiName: 'शीथ ब्लाइट (धान का झुलसा)',
    severity: 'Moderate',
    image: 'https://images.unsplash.com/photo-1536304993881-ff6e9eefa2a6?auto=format&fit=crop&w=600&q=80',
    symptoms: [
      'Oval or irregular greenish-gray spots with dark brown margins on leaf sheaths near water line',
      'Lesions coalesce and spread to upper leaves causing lodging'
    ],
    cause: 'Rhizoctonia solani soil-borne fungus surviving in crop debris and stagnant warm water.',
    chemicalControl: 'Spray Hexaconazole 5% SC (Contaf) @ 2 ml/L or Azoxystrobin + Difenoconazole @ 1 ml/L.',
    organicRemedy: 'Drain standing water for 48 hours to aerate soil. Apply Pseudomonas fluorescens @ 10g/L.'
  },
  {
    id: 'dis-3',
    crop: 'Mustard',
    name: 'White Rust & Downy Mildew',
    hindiName: 'सफेद रोली व डाउनी मिल्ड्यू (सरसों)',
    severity: 'Moderate',
    image: 'https://images.unsplash.com/photo-1508873696983-2df5293cb32f?auto=format&fit=crop&w=600&q=80',
    symptoms: [
      'White blister-like pustules on under-surface of leaves',
      'Staghead malformation on floral parts preventing seed formation'
    ],
    cause: 'Albugo candida obligate biotrophic oomycete favored by moist foggy mornings.',
    chemicalControl: 'Foliar spray of Metalaxyl 8% + Mancozeb 64% WP (Ridomil MZ) @ 2.5 g/L.',
    organicRemedy: 'Foliar spray of 10% cow urine solution fermented with neem leaves.'
  },
  {
    id: 'dis-4',
    crop: 'Sugarcane',
    name: 'Red Rot',
    hindiName: 'लाल सड़न (गन्ना कैंसर)',
    severity: 'Critical',
    image: 'https://images.unsplash.com/photo-1598965675045-45c5e72c7d05?auto=format&fit=crop&w=600&q=80',
    symptoms: [
      'Yellowing and drooping of crown leaves followed by complete drying',
      'Internal stalk turns blood red with characteristic white horizontal patches',
      'Alcoholic fermented sour smell when cane is split'
    ],
    cause: 'Colletotrichum falcatum fungal pathogen transmitted through infected setts.',
    chemicalControl: 'Sett dip treatment with Carbendazim 50% WP @ 1g/L for 15 minutes before planting.',
    organicRemedy: 'Crop rotation with green manure crops (Dhaincha/Sanai) for at least 2 seasons. Uproot and burn diseased clumps.'
  }
];
