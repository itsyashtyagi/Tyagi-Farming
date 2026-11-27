import { CropGuide } from '../types';

export const CROPS_DATA: CropGuide[] = [
  {
    id: 'crop-wheat',
    name: 'Wheat (Gehun)',
    hindiName: 'गेहूं (Wheat)',
    category: 'Cereal',
    season: 'Rabi',
    sowingPeriod: 'October - November',
    harvestPeriod: 'March - April',
    durationDays: '110 - 130 Days',
    idealSoil: 'Well-drained fertile loamy to clay-loam soil (pH 6.0 - 7.5)',
    idealTemperature: '15°C - 25°C',
    waterRequirement: 'Moderate',
    expectedYield: '45 - 55 Quintals / Hectare',
    image: '/images/farmer-wheat-sunlight.jpg',
    shortDesc: 'Premier staple cereal crop cultivated extensively during Rabi season across Northern and Central India.',
    marketDemand: 'Surging',
    detailedSteps: [
      {
        stage: 'Field Preparation',
        description: 'Deep ploughing followed by 2-3 harrowings. Add 10-15 tonnes of well-decomposed FYM (Farm Yard Manure) per hectare.',
        tips: ['Ensure fine tilth for uniform seed germination', 'Apply Trichoderma viride to prevent root rot']
      },
      {
        stage: 'Seed Sowing & Treatment',
        description: 'Sow at depth of 4-5 cm with row spacing of 20-22.5 cm. Treat seeds with Carbendazim @ 2g/kg seed.',
        tips: ['Use certified varieties like HD-2967, PBW-343, or Shriram Super 303', 'Maintain seed rate of 100-125 kg/ha']
      },
      {
        stage: 'Irrigation Management',
        description: 'Crucial irrigation at Crown Root Initiation (CRI) stage (20-25 days after sowing), followed by flowering and grain filling.',
        tips: ['Avoid waterlogging during vegetative stages', 'Provide light irrigation during milking stage']
      },
      {
        stage: 'Harvesting & Threshing',
        description: 'Harvest when leaves turn golden yellow and grains contain around 14-16% moisture.',
        tips: ['Use combine harvester during clear sunny days', 'Dry grains below 12% moisture before storage']
      }
    ],
    commonPests: [
      {
        pest: 'Yellow Rust (Stripe Rust)',
        symptoms: 'Yellow pustules arranged in linear stripes on leaf blades.',
        remedy: 'Spray Propiconazole 25% EC (Tilt) @ 1 ml/litre of water immediately upon detection.'
      },
      {
        pest: 'Aphids (Mahun)',
        symptoms: 'Tiny green insects sucking sap from leaves and earheads.',
        remedy: 'Spray Imidacloprid 17.8% SL @ 0.5 ml/litre during early morning or evening.'
      }
    ]
  },
  {
    id: 'crop-paddy',
    name: 'Basmati Rice (Dhan)',
    hindiName: 'बासमती धान (Paddy)',
    category: 'Cereal',
    season: 'Kharif',
    sowingPeriod: 'May - June (Nursery), July (Transplanting)',
    harvestPeriod: 'October - November',
    durationDays: '135 - 150 Days',
    idealSoil: 'Clayey or clay loam with high water-holding capacity',
    idealTemperature: '22°C - 34°C',
    waterRequirement: 'High',
    expectedYield: '40 - 50 Quintals / Hectare',
    image: 'https://images.unsplash.com/photo-1536304993881-ff6e9eefa2a6?auto=format&fit=crop&w=1000&q=80',
    shortDesc: 'Aromatic long-grain rice commanding superior domestic and global export value.',
    marketDemand: 'High',
    detailedSteps: [
      {
        stage: 'Nursery Raising',
        description: 'Soak seeds in water with Bavistin for 24 hours. Broadcast pre-germinated seeds in raised nursery bed.',
        tips: ['Nursery area should be 1/10th of main field', 'Transplant seedlings when 21-25 days old (3-4 leaf stage)']
      },
      {
        stage: 'Puddling & Transplanting',
        description: 'Puddle field 2-3 times with water. Transplant 2-3 seedlings per hill at 20x15 cm spacing.',
        tips: ['Maintain 2-3 cm standing water during transplanting', 'Dip seedling roots in biofertilizer slurry (Azospirillum)']
      },
      {
        stage: 'Nutrient Management',
        description: 'Apply balanced NPK (120:60:40 kg/ha) along with 25 kg Zinc Sulphate at final puddling.',
        tips: ['Apply nitrogen in 3 split doses: basal, tillering, and panicle initiation', 'Apply neem-coated urea for better efficiency']
      },
      {
        stage: 'Harvesting',
        description: 'Harvest when 80-85% grains in panicles turn straw yellow.',
        tips: ['Do not delay harvest to prevent grain shattering and milling breakage']
      }
    ],
    commonPests: [
      {
        pest: 'Stem Borer (Tana Chhedak)',
        symptoms: 'Dead heart during vegetative phase, white head during flowering.',
        remedy: 'Apply Chlorantraniliprole 0.4% GR (Ferterra) @ 4 kg/acre or Cartap Hydrochloride.'
      },
      {
        pest: 'Bacterial Leaf Blight (BLB)',
        symptoms: 'Water-soaked wavy lesions from leaf tips turning grayish-white.',
        remedy: 'Spray Streptocycline @ 6g + Copper Oxychloride @ 500g in 200L water per acre.'
      }
    ]
  },
  {
    id: 'crop-mustard',
    name: 'Mustard (Sarson)',
    hindiName: 'पीली/काली सरसों (Mustard)',
    category: 'Oilseed',
    season: 'Rabi',
    sowingPeriod: 'September - October',
    harvestPeriod: 'February - March',
    durationDays: '105 - 120 Days',
    idealSoil: 'Light to heavy loamy soil with good drainage',
    idealTemperature: '10°C - 25°C',
    waterRequirement: 'Low',
    expectedYield: '20 - 28 Quintals / Hectare',
    image: 'https://images.unsplash.com/photo-1508873696983-2df5293cb32f?auto=format&fit=crop&w=1000&q=80',
    shortDesc: 'Vital oilseed crop requiring minimal irrigation, producing high edible oil content (38-42%).',
    marketDemand: 'Surging',
    detailedSteps: [
      {
        stage: 'Sowing Time & Method',
        description: 'Sow in October when day temperatures dip below 30°C. Maintain row-to-row spacing of 30 cm and plant-to-plant 10 cm.',
        tips: ['Seed rate: 1.5 - 2 kg per acre', 'Thinning is compulsory at 15-20 days after sowing']
      },
      {
        stage: 'Sulphur Application',
        description: 'Mustard responds remarkably to Sulphur. Apply 20-25 kg elemental Sulphur or 200 kg Gypsum per hectare.',
        tips: ['Increases oil percentage by 2-3%', 'Boosts resistance against cold waves (pala)']
      },
      {
        stage: 'Irrigation',
        description: 'Requires only 2 irrigations: First at pre-flowering stage (30-35 DAS), second at siliqua development stage (60-65 DAS).',
        tips: ['Avoid flood irrigation; sprinkler irrigation is highly effective']
      }
    ],
    commonPests: [
      {
        pest: 'Mustard Aphid (Chetpa)',
        symptoms: 'Colonies of tiny insects smothering flowers and young pods, causing curling.',
        remedy: 'Spray Dimethoate 30% EC (Rogor) @ 1.5 ml/L or Thiamethoxam 25% WG @ 0.3g/L.'
      },
      {
        pest: 'White Rust (Dhaulia)',
        symptoms: 'White powdery blisters on lower leaf surface and floral hypertrophy.',
        remedy: 'Foliar spray of Mancozeb 75% WP @ 2.5 g/L of water at 15-day intervals.'
      }
    ]
  },
  {
    id: 'crop-sugarcane',
    name: 'Sugarcane (Ganna)',
    hindiName: 'गन्ना (Sugarcane)',
    category: 'Cash Crop',
    season: 'Perennial',
    sowingPeriod: 'Spring (Feb-March) / Autumn (Oct)',
    harvestPeriod: 'December - April (after 10-14 months)',
    durationDays: '300 - 360 Days',
    idealSoil: 'Deep rich loamy soil rich in organic matter',
    idealTemperature: '20°C - 35°C',
    waterRequirement: 'High',
    expectedYield: '800 - 1100 Quintals / Hectare',
    image: 'https://images.unsplash.com/photo-1598965675045-45c5e72c7d05?auto=format&fit=crop&w=1000&q=80',
    shortDesc: 'Prime commercial cash crop for sugar mills and jaggery (gur) production with steady MSP support.',
    marketDemand: 'High',
    detailedSteps: [
      {
        stage: 'Sett Selection & Treatment',
        description: 'Use healthy two-budded or three-budded setts from top 1/3rd portion of cane. Treat with Carbendazim.',
        tips: ['Use popular high-sucrose varieties like Co-0238, Co-15023, Co-0118', 'Maintain trench spacing of 4 to 5 feet']
      },
      {
        stage: 'Earthing Up & Tying',
        description: 'Perform light earthing up at 45 days and heavy earthing up in June before monsoon to prevent lodging.',
        tips: ['Tie 3-4 canes together (trash twist) in July-August to withstand strong winds']
      },
      {
        stage: 'Drip Irrigation & Fertigation',
        description: 'Adopt subsurface drip irrigation for 40% water saving and uniform cane thickness.',
        tips: ['Apply potash in split doses to increase sugar recovery index']
      }
    ],
    commonPests: [
      {
        pest: 'Early Shoot Borer',
        symptoms: 'Dead heart in young shoots emitting an offensive odour when pulled out.',
        remedy: 'Apply Chlorpyriphos 20% EC @ 1 litre/acre along irrigation or Cartap GR.'
      },
      {
        pest: 'Red Rot (Lal Sadand)',
        symptoms: 'Third or fourth leaf wilts, cane split reveals red tissues with white cross patches.',
        remedy: 'Use disease-free seed canes; practice crop rotation and treat setts with Trichoderma.'
      }
    ]
  },
  {
    id: 'crop-cotton',
    name: 'Cotton (Kapas)',
    hindiName: 'कपास (White Gold)',
    category: 'Cash Crop',
    season: 'Kharif',
    sowingPeriod: 'April - May (North), June - July (Central/South)',
    harvestPeriod: 'October - January',
    durationDays: '150 - 180 Days',
    idealSoil: 'Black cotton soil (vertisols) or deep fertile alluvium',
    idealTemperature: '21°C - 32°C',
    waterRequirement: 'Moderate',
    expectedYield: '25 - 35 Quintals / Hectare',
    image: 'https://images.unsplash.com/photo-1594489428504-5c0c480a15fd?auto=format&fit=crop&w=1000&q=80',
    shortDesc: 'Leading fiber cash crop of India driving textile industries and rural economy.',
    marketDemand: 'High',
    detailedSteps: [
      {
        stage: 'Sowing & Spacing',
        description: 'Sow Bt-Cotton hybrids on ridges with spacing of 90x60 cm or 120x45 cm.',
        tips: ['Plant refuge crops (non-Bt) along borders to prevent resistance development']
      },
      {
        stage: 'Canopy & Boll Management',
        description: 'Foliar spray of Planofix (NAA) @ 4 ml per 15L water to prevent flower and square drop.',
        tips: ['Apply 2% DAP and 1% Potassium Nitrate (13:0:45) during peak boll formation']
      }
    ],
    commonPests: [
      {
        pest: 'Pink Bollworm (Gulabi Sundi)',
        symptoms: 'Rosetted flowers, punched holes in bolls, stained damaged lint.',
        remedy: 'Install Pheromone traps @ 5/acre. Spray Emamectin Benzoate 5% SG @ 0.5g/L.'
      },
      {
        pest: 'Whitefly (Safed Makhi)',
        symptoms: 'Yellowing of leaves, sooty mould growth, leaf curl virus vector.',
        remedy: 'Spray Diafenthiuron 50% WP @ 1g/L or Pyriproxyfen 10% EC @ 2 ml/L.'
      }
    ]
  },
  {
    id: 'crop-potato',
    name: 'Potato (Aaloo)',
    hindiName: 'आलू (Potato)',
    category: 'Vegetable',
    season: 'Rabi',
    sowingPeriod: 'October - November',
    harvestPeriod: 'January - March',
    durationDays: '90 - 105 Days',
    idealSoil: 'Friable, porous, well-aerated sandy loam rich in humus',
    idealTemperature: '16°C - 22°C (Tuberization optimum at 18°C)',
    waterRequirement: 'Moderate',
    expectedYield: '250 - 350 Quintals / Hectare',
    image: 'https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=1000&q=80',
    shortDesc: 'High-yielding tuber vegetable cultivated as prime cash rotation crop in winter months.',
    marketDemand: 'Surging',
    detailedSteps: [
      {
        stage: 'Seed Tuber Preparation',
        description: 'Use disease-free sprouted seed tubers weighing 40-50g. Cut tubers should be treated with Mancozeb.',
        tips: ['Popular varieties: Kufri Pukhraj, Kufri Jyoti, Kufri Bahar', 'Plant on ridges 60 cm apart and 20 cm plant spacing']
      },
      {
        stage: 'Earthing Up',
        description: 'Mandatory earthing up when plants reach 15-20 cm height to cover growing tubers from sunlight (avoid greening).',
        tips: ['Do not expose tubers to sunlight as it induces toxic solanine']
      }
    ],
    commonPests: [
      {
        pest: 'Late Blight (Pichheti Jhulsa)',
        symptoms: 'Water-soaked black irregular lesions on leaves with white fungal growth underneath in cool humid weather.',
        remedy: 'Prophylactic spray of Mancozeb @ 2.5g/L; curative spray of Cymoxanil + Mancozeb (Curzate).'
      }
    ]
  }
];
