import { ProductItem } from '../types';

export const PRODUCTS_DATA: ProductItem[] = [
  {
    id: 'prod-eq-tractor-1',
    title: 'Mahindra Novo 605 DI 60HP Tractor & High-Torque Rotavator',
    hindiTitle: 'महिंद्रा नोवो 605 डीआई 60 एचपी ट्रैक्टर एवं रोटावेटर',
    category: 'Equipment',
    brand: 'Mahindra & Mahindra',
    price: 845000,
    originalPrice: 920000,
    discountPercent: 8,
    rating: 4.9,
    reviewsCount: 88,
    inStock: true,
    image: '/images/tractor-tilling-field.jpg',
    description: 'Heavy duty 4-cylinder CRDe engine delivering superior traction, fuel efficiency, and seamless field tilling for Wheat, Sugarcane, and Paddy.',
    specifications: {
      'Engine Power': '60 HP @ 2100 RPM',
      'PTO Power': '53.5 HP',
      'Hydraulic Lift': '2,200 kg capacity',
      'Transmission': '15 Forward + 15 Reverse Synchromesh'
    },
    dosageOrUsage: 'Subsidized under Sub-Mission on Agricultural Mechanization (SMAM) with DBT credit.',
    suitableCrops: ['All Field Crops', 'Wheat', 'Sugarcane', 'Paddy']
  },
  {
    id: 'prod-eq-smart-1',
    title: 'Smart Precision Hydraulic Boom Sprayer (40ft Coverage)',
    hindiTitle: 'स्मार्ट प्रिसिजन हाइड्रोलिक बूम स्प्रेयर (40 फीट छिड़काव)',
    category: 'Equipment',
    brand: 'Tyagi Precision AgroTech',
    price: 185000,
    originalPrice: 220000,
    discountPercent: 15,
    rating: 4.9,
    reviewsCount: 42,
    inStock: true,
    image: '/images/precision-tractor-smart.jpg',
    description: 'High-clearance precision tractor mounted spray rig covering up to 40 acres a day with anti-drift ceramic induction nozzles.',
    specifications: {
      'Boom Span': '12 Meters (40 Feet) with hydraulic folding',
      'Tank Capacity': '600 Litres UV-stabilized Polyethylene',
      'Nozzle Type': 'Tri-jet ceramic air-induction anti-drift nozzles',
      'Pump': 'Imported 4-diaphragm pump 120 L/min'
    },
    dosageOrUsage: 'Connects to 45HP+ tractors via 3-point hitch and 540 RPM PTO.',
    suitableCrops: ['Wheat', 'Mustard', 'Cotton', 'Soybean', 'Vegetables']
  },
  {
    id: 'prod-seed-1',
    title: 'Certified Wheat Seed - Shriram Super 303',
    hindiTitle: 'प्रमाणित गेहूं बीज - श्रीराम सुपर 303',
    category: 'Seeds',
    brand: 'Shriram Farm Solutions',
    price: 1850,
    originalPrice: 2200,
    discountPercent: 16,
    rating: 4.8,
    reviewsCount: 342,
    inStock: true,
    image: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=600&q=80',
    description: 'Top-selling high-yield certified wheat seed variety with remarkable lodging resistance and disease tolerance.',
    specifications: {
      'Net Weight': '40 Kg Bag',
      'Germination Rate': '98% Minimum',
      'Maturity Duration': '125-130 Days',
      'Grain Quality': 'Bold, Amber, Lustrous'
    },
    dosageOrUsage: 'Use 40 kg per acre under timely sown irrigated conditions.',
    suitableCrops: ['Wheat', 'Cereals']
  },
  {
    id: 'prod-fert-1',
    title: 'IFFCO Nano Urea Liquid (500 ml)',
    hindiTitle: 'इफको नैनो यूरिया तरल खाद (500 ml)',
    category: 'Fertilizers',
    brand: 'IFFCO',
    price: 225,
    originalPrice: 240,
    discountPercent: 6,
    rating: 4.9,
    reviewsCount: 1240,
    inStock: true,
    image: 'https://images.unsplash.com/photo-1628352081506-83c43123ed6d?auto=format&fit=crop&w=600&q=80',
    description: 'Revolutionary nanotechnology-based foliar fertilizer replacing 1 bag of conventional granular urea while improving soil ecology.',
    specifications: {
      'Volume': '500 ml Bottle',
      'Nitrogen Content': '4.0% w/v',
      'Target Application': 'Foliar Spray',
      'Efficiency': '80% Nutrient Absorption'
    },
    dosageOrUsage: 'Mix 2-4 ml per litre of clean water. First spray at active tillering/branching stage.',
    suitableCrops: ['Wheat', 'Paddy', 'Mustard', 'Sugarcane', 'Cotton', 'Vegetables']
  },
  {
    id: 'prod-fert-2',
    title: 'Premium Organic Vermicompost (Khad)',
    hindiTitle: 'जैविक केंचुआ खाद (शुद्ध वर्मीकम्पोस्ट)',
    category: 'Fertilizers',
    brand: 'Tyagi Agro Naturals',
    price: 599,
    originalPrice: 850,
    discountPercent: 30,
    rating: 4.7,
    reviewsCount: 185,
    inStock: true,
    image: 'https://images.unsplash.com/photo-1585314062340-f1a5a7c9328d?auto=format&fit=crop&w=600&q=80',
    description: 'Enriched with beneficial mycorrhiza, earthworm castings and humic acid to rejuvenate degraded soil structure.',
    specifications: {
      'Weight': '50 Kg Bag',
      'Moisture': '15-20%',
      'Organic Carbon': '> 18%',
      'C:N Ratio': '< 20:1'
    },
    dosageOrUsage: 'Apply 2-3 bags per acre during basal field preparation or ring method around fruit trees.',
    suitableCrops: ['All Crops', 'Horticulture', 'Vegetables']
  },
  {
    id: 'prod-eq-1',
    title: 'Heavy Duty 16L Battery Operated Knapsack Sprayer',
    hindiTitle: '16 लीटर बैटरी चालित स्वचालित कृषि स्प्रेयर',
    category: 'Equipment',
    brand: 'KisanKranti Pro',
    price: 2899,
    originalPrice: 4200,
    discountPercent: 31,
    rating: 4.6,
    reviewsCount: 520,
    inStock: true,
    image: 'https://images.unsplash.com/photo-1589923188900-85dae523342b?auto=format&fit=crop&w=600&q=80',
    description: '12V 12Ah lithium rechargeable battery pump delivering up to 6 hours of continuous misting with pressure regulator.',
    specifications: {
      'Tank Capacity': '16 Litres',
      'Battery': '12V 12Ah Lead/Lithium Compatible',
      'Lance': 'Telescopic Stainless Steel Lance',
      'Nozzles': 'Set of 4 brass and plastic nozzles included'
    },
    dosageOrUsage: 'Ideal for pesticide, weedicide and liquid nutrient spraying in field crops and orchards.',
    suitableCrops: ['All Crops']
  },
  {
    id: 'prod-eq-2',
    title: 'Smart Agricultural IoT Soil Moisture & pH Sensor',
    hindiTitle: 'स्मार्ट मिट्टी नमी और पीएच डिजिटल सेंसर',
    category: 'Equipment',
    brand: 'AgriTech NextGen',
    price: 3499,
    originalPrice: 4999,
    discountPercent: 30,
    rating: 4.8,
    reviewsCount: 94,
    inStock: true,
    image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=600&q=80',
    description: 'Wireless Bluetooth + LoRa probe providing real-time soil moisture percentage, EC, pH, and root-zone temperature to phone.',
    specifications: {
      'Battery Life': '18 Months with replaceable AA cells',
      'Waterproof': 'IP68 Submersible probe',
      'Connectivity': 'Bluetooth 5.0 & Mobile App Sync',
      'Depth': 'Up to 30 cm root zone'
    },
    dosageOrUsage: 'Insert into crop root zone, sync via Tyagi Farming mobile dashboard.',
    suitableCrops: ['Horticulture', 'Drip Irrigated Farms', 'Greenhouse', 'Sugarcane']
  },
  {
    id: 'prod-irrig-1',
    title: 'Complete Drip Irrigation Kit for 1 Acre',
    hindiTitle: '1 एकड़ संपूर्ण ड्रिप सिंचाई किट',
    category: 'Irrigation',
    brand: 'Jain Precision Drip',
    price: 14500,
    originalPrice: 19999,
    discountPercent: 27,
    rating: 4.9,
    reviewsCount: 215,
    inStock: true,
    image: 'https://images.unsplash.com/photo-1563514227147-6d2ff665a6a0?auto=format&fit=crop&w=600&q=80',
    description: 'Includes ISI marked 16mm inline drip laterals, disc filter, screen filter, venturi injector, and ball valves.',
    specifications: {
      'Lateral Size': '16 mm Inline with 40 cm dripper spacing',
      'Flow Rate': '2.2 LPH drippers',
      'Coverage': '1 Acre (Vegetables / Orchards / Cotton)',
      'Warranty': '3 Years Field Warranty'
    },
    dosageOrUsage: 'Connects directly to 1-3 HP pump line for micro fertigation and water conservation.',
    suitableCrops: ['Sugarcane', 'Cotton', 'Vegetables', 'Orchards']
  }
];
