import { CommunityPost } from '../types';

export const COMMUNITY_POSTS_DATA: CommunityPost[] = [
  {
    id: 'post-coop-1',
    authorName: 'Shakuntala Tyagi & Mahila Kisan SHG',
    authorVillage: 'Muradnagar / Modinagar, Western UP',
    authorAvatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80',
    authorBadge: 'Organic Specialist',
    timeAgo: '1 hour ago',
    topic: 'Cooperative Success: 85 crates of fresh leafy greens harvested & sold directly to Delhi Mandi',
    category: 'Success Story',
    content: 'Our 14-member women farmer self-help group harvested 85 crates of chemical-free coriander, spinach, and fresh salad greens today morning! By bypassing local village brokers and listing directly on Tyagi Farming Marketplace, our collective earnings increased by 38% per crate. United farming is true prosperity for Annadatas!',
    images: [
      '/images/farmers-community-harvest.jpg'
    ],
    likesCount: 384,
    commentsCount: 52,
    sharesCount: 46,
    isLiked: true,
    comments: [
      {
        id: 'c-shg-1',
        author: 'Dharmendra Tyagi',
        badge: 'Master Farmer',
        text: 'Bohat shandar prayas! Women farmers setting real benchmarks for collective agricultural bargaining.',
        time: '35 mins ago'
      },
      {
        id: 'c-shg-2',
        author: 'Kavita Chaudhary',
        badge: 'Progressive Farmer',
        text: 'Kudos didi! Are you using cold storage transport for Delhi supply?',
        time: '20 mins ago'
      }
    ]
  },
  {
    id: 'post-1',
    authorName: 'Surendra Tyagi',
    authorVillage: 'Muradnagar, Ghaziabad',
    authorAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
    authorBadge: 'Master Farmer',
    timeAgo: '2 hours ago',
    topic: 'Switched from flood irrigation to drip in sugarcane - 42% water saved!',
    category: 'Success Story',
    content: 'Namaste Kisan Bhaiyon! Last season we installed subsurface drip lines for 3.5 acres of sugarcane (Co-0238). Not only did our electricity and diesel pump bill drop by nearly half, but cane girth and sucrose levels are noticeably higher. Sugarcane mill recorded 11.4% recovery. Happy to share design schematics and subsidy paperwork tips if anyone wants.',
    images: [
      'https://images.unsplash.com/photo-1598965675045-45c5e72c7d05?auto=format&fit=crop&w=800&q=80'
    ],
    likesCount: 142,
    commentsCount: 28,
    sharesCount: 19,
    isLiked: true,
    comments: [
      {
        id: 'c-1',
        author: 'Jaswant Singh',
        badge: 'Progressive Farmer',
        text: 'Bohot badiya Surendra ji! What was the total cost after government subsidy per acre?',
        time: '1 hour ago'
      },
      {
        id: 'c-2',
        author: 'Surendra Tyagi',
        badge: 'Master Farmer',
        text: 'Total cost was approx ₹55,000/acre, but UP Horticulture portal gave 55% direct DBT subsidy within 45 days.',
        time: '45 mins ago'
      }
    ]
  },
  {
    id: 'post-2',
    authorName: 'Dr. Virendra Sharma',
    authorVillage: 'Agri Science Center, Karnal',
    authorAvatar: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=150&q=80',
    authorBadge: 'Agri Expert',
    timeAgo: '4 hours ago',
    topic: 'Alert: Early signs of Yellow Rust in Western UP & Haryana border areas',
    category: 'Crop Disease',
    content: 'Farmers in Karnal, Saharanpur and Shamli districts should regularly inspect early sown wheat fields (HD-2967, PBW-550). Morning dew and current 12-22°C temperatures favor fungal spores. Look for powdery yellow streaks on upper leaves. If you see more than 2 spots per plant, spray Propiconazole 25% EC @ 1ml per litre immediately. Do not delay!',
    likesCount: 285,
    commentsCount: 64,
    sharesCount: 88,
    isLiked: false,
    comments: [
      {
        id: 'c-3',
        author: 'Mohit Kumar',
        badge: 'Progressive Farmer',
        text: 'Thank you doctor sahab! Saw two leaves in my field today morning, spraying Tilt right away.',
        time: '2 hours ago'
      }
    ]
  },
  {
    id: 'post-3',
    authorName: 'Sunita Devi',
    authorVillage: 'Alwar, Rajasthan',
    authorAvatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80',
    authorBadge: 'Organic Specialist',
    timeAgo: 'Yesterday',
    topic: 'How we prepare Jeevamrit & Neemastra on farm with zero chemical purchase',
    category: 'Farming Tips',
    content: 'Sharing our recipe for 1 acre Jeevamrit: 10 kg Desi Cow dung, 10 litres Cow urine, 2 kg Jaggery, 2 kg Besan (chickpea flour), and a handful of fertile soil from under a banyan tree. Ferment in shade for 48 hours stirring clockwise twice daily. Soil earthworm activity increases 5-fold within 3 weeks!',
    images: [
      'https://images.unsplash.com/photo-1585314062340-f1a5a7c9328d?auto=format&fit=crop&w=800&q=80'
    ],
    likesCount: 310,
    commentsCount: 42,
    sharesCount: 71,
    isLiked: false,
    comments: [
      {
        id: 'c-4',
        author: 'Rajveer Tyagi',
        badge: 'Master Farmer',
        text: 'Can we apply Jeevamrit directly through drip irrigation filters?',
        time: '18 hours ago'
      },
      {
        id: 'c-5',
        author: 'Sunita Devi',
        badge: 'Organic Specialist',
        text: 'Yes Rajveer ji, but strain it thoroughly through a double-layered muslin cloth so it does not choke emitters.',
        time: '16 hours ago'
      }
    ]
  },
  {
    id: 'post-4',
    authorName: 'Harish Choudhary',
    authorVillage: 'Khatauli, Muzaffarnagar',
    authorAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80',
    authorBadge: 'Progressive Farmer',
    timeAgo: '2 days ago',
    topic: 'Mandi rates for Basmati 1509 crossing ₹4,200 in Western UP mandis',
    category: 'Mandi Gossip',
    content: 'Mandi arrivals are steady. Private export buyers and millers from Sonipat and Delhi are aggressively bidding for moisture below 13%. Don’t panic sell at throwaway prices to local village middlemen. Hold your stock if you have clean dry storage.',
    likesCount: 198,
    commentsCount: 35,
    sharesCount: 41,
    isLiked: true,
    comments: []
  }
];
