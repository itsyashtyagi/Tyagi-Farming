export type Language = 'en' | 'hi';

export interface CropGuide {
  id: string;
  name: string;
  hindiName: string;
  category: 'Cereal' | 'Pulse' | 'Cash Crop' | 'Oilseed' | 'Vegetable' | 'Fruit';
  season: 'Kharif' | 'Rabi' | 'Zaid' | 'Perennial';
  sowingPeriod: string;
  harvestPeriod: string;
  durationDays: string;
  idealSoil: string;
  idealTemperature: string;
  waterRequirement: 'Low' | 'Moderate' | 'High';
  expectedYield: string;
  image: string;
  shortDesc: string;
  detailedSteps: {
    stage: string;
    description: string;
    tips: string[];
  }[];
  commonPests: {
    pest: string;
    symptoms: string;
    remedy: string;
  }[];
  marketDemand: 'High' | 'Medium' | 'Surging';
}

export interface MandiPrice {
  id: string;
  cropName: string;
  hindiName: string;
  variety: string;
  marketName: string;
  district: string;
  state: string;
  minPrice: number;
  maxPrice: number;
  modalPrice: number; // Current prevailing price per quintal
  unit: string;
  arrivalQuantity: string;
  date: string;
  changePercent: number; // positive or negative
  history: { date: string; price: number }[];
}

export interface MarketplaceListing {
  id: string;
  farmerName: string;
  farmerPhone: string;
  farmerLocation: string;
  state: string;
  cropName: string;
  variety: string;
  quantityAvailable: string; // e.g. "45 Quintals"
  pricePerUnit: number;
  unit: string; // "Quintal" or "Kg" or "Ton"
  harvestDate: string;
  organicCertified: boolean;
  qualityGrade: 'A+' | 'A' | 'B';
  images: string[];
  description: string;
  verifiedFarmer: boolean;
  negotiable: boolean;
  minOrderQuantity: string;
  createdAt: string;
}

export interface ProductItem {
  id: string;
  title: string;
  hindiTitle: string;
  category: 'Seeds' | 'Fertilizers' | 'Equipment' | 'Pesticides' | 'Irrigation';
  brand: string;
  price: number;
  originalPrice: number;
  discountPercent: number;
  rating: number;
  reviewsCount: number;
  inStock: boolean;
  image: string;
  specifications: Record<string, string>;
  dosageOrUsage?: string;
  description: string;
  suitableCrops: string[];
}

export interface SmartWeatherData {
  location: string;
  state: string;
  temperature: number;
  feelsLike: number;
  condition: string;
  humidity: number;
  windSpeed: number; // km/h
  rainProbability: number;
  uvIndex: number;
  soilMoisture: number; // %
  advisory: string;
  spraySuitable: boolean;
  sprayReason: string;
  forecast: {
    day: string;
    temp: string;
    rainProb: number;
    icon: string;
    recommendation: string;
  }[];
}

export interface CommunityPost {
  id: string;
  authorName: string;
  authorVillage: string;
  authorAvatar: string;
  authorBadge: 'Master Farmer' | 'Agri Expert' | 'Organic Specialist' | 'Progressive Farmer';
  timeAgo: string;
  topic: string;
  category: 'Crop Disease' | 'Farming Tips' | 'Mandi Gossip' | 'Machinery' | 'Success Story';
  content: string;
  images?: string[];
  likesCount: number;
  commentsCount: number;
  sharesCount: number;
  isLiked?: boolean;
  comments: {
    id: string;
    author: string;
    badge?: string;
    text: string;
    time: string;
  }[];
}

export interface CartItem {
  product: ProductItem;
  quantity: number;
}
