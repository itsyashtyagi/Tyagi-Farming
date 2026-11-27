import { MarketplaceListing } from '../types';

export const MARKETPLACE_LISTINGS: MarketplaceListing[] = [
  {
    id: 'list-100',
    farmerName: 'Rekha Tyagi',
    farmerPhone: '+91 98971 63210',
    farmerLocation: 'Muradnagar, Meerut Road',
    state: 'Uttar Pradesh',
    cropName: 'Fresh Organic Farm Vegetables (Vine Tomatoes & Cucumbers)',
    variety: 'Naturally Sun-Ripened Desi & Hybrid Mix',
    quantityAvailable: '45 Crates (1,100 Kg)',
    pricePerUnit: 28,
    unit: 'Kg',
    harvestDate: 'Fresh Morning Pluck',
    organicCertified: true,
    qualityGrade: 'A+',
    images: [
      '/images/female-farmer-vegetables.jpg'
    ],
    description: 'Freshly harvested in early morning with traditional bio-manure (Jeevamrit). Crisp, pest-free, delivered directly to Mandi traders, organic retail chains, or residential bulk buyers.',
    verifiedFarmer: true,
    negotiable: true,
    minOrderQuantity: '5 Crates (125 Kg)',
    createdAt: 'Today, 7 AM'
  },
  {
    id: 'list-101',
    farmerName: 'Rameshwar Tyagi',
    farmerPhone: '+91 98721 44520',
    farmerLocation: 'Muradnagar, Ghaziabad',
    state: 'Uttar Pradesh',
    cropName: 'Organic Basmati Paddy (1509)',
    variety: 'Pusa Basmati 1509 Hand-Sorted',
    quantityAvailable: '120 Quintals',
    pricePerUnit: 4350,
    unit: 'Quintal',
    harvestDate: 'Oct 2026',
    organicCertified: true,
    qualityGrade: 'A+',
    images: [
      'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1536304993881-ff6e9eefa2a6?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Direct from family farm, grown with zero chemical pesticides. Moisture tested at 12.8%. Ready for grain exporters and millers.',
    verifiedFarmer: true,
    negotiable: true,
    minOrderQuantity: '20 Quintals',
    createdAt: '2 days ago'
  },
  {
    id: 'list-102',
    farmerName: 'Sardar Baldev Singh',
    farmerPhone: '+91 98140 22391',
    farmerLocation: 'Samana, Patiala',
    state: 'Punjab',
    cropName: 'HD-2967 Premium Milling Wheat',
    variety: 'HD-2967 Certified Seed Stock',
    quantityAvailable: '350 Quintals',
    pricePerUnit: 2580,
    unit: 'Quintal',
    harvestDate: 'Current Season Stock',
    organicCertified: false,
    qualityGrade: 'A',
    images: [
      'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Machine harvested, cleaned and packed in 50kg standard jute bags. High gluten content, ideal for flour mills.',
    verifiedFarmer: true,
    negotiable: false,
    minOrderQuantity: '50 Quintals',
    createdAt: 'Yesterday'
  },
  {
    id: 'list-103',
    farmerName: 'Vikram Choudhary',
    farmerPhone: '+91 94142 88910',
    farmerLocation: 'Sri Ganganagar',
    state: 'Rajasthan',
    cropName: 'Black Mustard (Sarson)',
    variety: 'Pusa Bold 42% Oil Grade',
    quantityAvailable: '80 Quintals',
    pricePerUnit: 5650,
    unit: 'Quintal',
    harvestDate: 'Recent Harvest',
    organicCertified: true,
    qualityGrade: 'A+',
    images: [
      'https://images.unsplash.com/photo-1508873696983-2df5293cb32f?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Cleaned through aspirator, zero weed seed contamination. Lab test certificate for 42.4% oil yield provided upon request.',
    verifiedFarmer: true,
    negotiable: true,
    minOrderQuantity: '10 Quintals',
    createdAt: '3 days ago'
  },
  {
    id: 'list-104',
    farmerName: 'Shivaji Patil',
    farmerPhone: '+91 98220 54190',
    farmerLocation: 'Pimpalgaon, Nashik',
    state: 'Maharashtra',
    cropName: 'Grade-A Red Onion (Nashik)',
    variety: 'Panchganga Medium-Large Bulbs',
    quantityAvailable: '400 Bags (20 Tonnes)',
    pricePerUnit: 2350,
    unit: 'Quintal',
    harvestDate: 'Fresh harvest November',
    organicCertified: false,
    qualityGrade: 'A',
    images: [
      'https://images.unsplash.com/photo-1618512496248-a07fe83aa8cb?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Uniform sized deep red onions with thick dry outer scales. Ideal for inter-state transport and shelf storage.',
    verifiedFarmer: true,
    negotiable: true,
    minOrderQuantity: '5 Tonnes',
    createdAt: '5 hours ago'
  },
  {
    id: 'list-105',
    farmerName: 'Harpreet Tyagi',
    farmerPhone: '+91 97580 19342',
    farmerLocation: 'Modinagar, Meerut',
    state: 'Uttar Pradesh',
    cropName: 'Organic Jaggery (Desi Gur & Shakkar)',
    variety: 'Pure Co-0238 Sugarcane Extract',
    quantityAvailable: '60 Quintals',
    pricePerUnit: 4100,
    unit: 'Quintal',
    harvestDate: 'Freshly Prepared',
    organicCertified: true,
    qualityGrade: 'A+',
    images: [
      'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Chemical-free clarifies using Bhindi (okra) mucilage. Golden color, rich in iron and minerals.',
    verifiedFarmer: true,
    negotiable: false,
    minOrderQuantity: '5 Quintals',
    createdAt: 'Today, 8 AM'
  }
];
