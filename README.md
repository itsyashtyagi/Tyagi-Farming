# 🌾 Tyagi Farming - Digital Agriculture & Mandi Ecosystem

> **Empowering Indian Farmers with Smart Technology, Transparent Mandi Bhav & Direct Farm-to-Buyer Marketplace**

A production-ready, top-class React & TypeScript application built following industry standard code architecture, modular design principles, and responsive UI.

---

## 🌟 The 6 Core Modules

| Module | Purpose & Features |
| :--- | :--- |
| **1. Farming Knowledge** | Comprehensive crop manuals for **Wheat, Basmati Paddy, Mustard, Sugarcane, Cotton, and Potato**. Sowing periods, irrigation schedules, fertilizer doses, expected yield, and common pests/disease remedies with step-by-step guidance. |
| **2. Market Prices (Mandi Bhav)** | Real-time APMC mandi price tracking across Delhi, Uttar Pradesh, Haryana, Madhya Pradesh, Maharashtra, Gujarat, and Karnataka. 7-day interactive SVG price trend graphs, modal vs min/max rates, and free SMS/WhatsApp rate alert registration. |
| **3. Farm Marketplace** | Direct crop selling module connecting verified farmers directly to grain millers, wholesalers, and exporters at 0% commission. Includes **"+ List Crop for Sale"** modal, organic certification tags, and instant WhatsApp / phone negotiation. |
| **4. Farming Products** | Certified agri-inputs e-store covering **certified seeds, IFFCO Nano Urea, vermicompost, 16L battery sprayers, and drip irrigation kits**. Features technical specifications, application dosages, star reviews, and a sliding farm delivery cart with Cash on Delivery (COD). |
| **5. Smart Farming** | Hyperlocal IoT weather forecasting, spray safety advisory window, soil moisture monitoring, an interactive **AI Crop Doctor Diagnostics Scanner** (with confidence score, cause, chemical formulation & organic cures), and a **Smart Irrigation Calculator** (Liters/day & pump run hours). |
| **6. Farmer Community** | *Kisan Charcha* forum connecting 50,000+ growers across India. Discuss crop diseases, success stories, and machinery tips with live likes, replies, category filters, and an **"+ Ask Question / Share Experience"** modal. |

---

## 🛠️ Tech Stack & Architecture

- **Core Framework:** React 18 + TypeScript (Strict typing for all agricultural domains)
- **Bundler & Tooling:** Vite 5 (Lightning-fast HMR and optimized production build)
- **Styling & Design System:** Tailwind CSS with custom agricultural palette (`forest`, `harvest`, `earth`)
- **Iconography:** Lucide React icons
- **State Management:**
  - `LanguageContext`: Seamless real-time bilingual switching between **English** and **हिन्दी (Hindi)**
  - `CartContext`: Persistent local storage cart for agri products and farm delivery order placement
- **Typography:** Inter & Plus Jakarta Sans via Google Fonts

---

## 📁 Project Directory Structure

```text
Tyagi-Farming/
├── public/
│   ├── favicon.svg             # Agricultural sprout brand icon
│   └── ...
├── src/
│   ├── components/
│   │   ├── common/             # TopTicker, Navbar, Footer, CartDrawer
│   │   ├── home/               # HeroBanner, LiveMandiTicker, AdvisoryBanner, QuickStats, ModuleCardGrid
│   │   ├── knowledge/          # FarmingKnowledge, CropDetailModal
│   │   ├── mandi/              # MarketPrices, PriceTrendChart, SetAlertModal
│   │   ├── marketplace/        # FarmMarketplace, CropListingModal, DirectContactModal
│   │   ├── store/              # FarmingProducts, ProductDetailModal
│   │   ├── smart/              # SmartFarming, CropDoctorModal, IrrigationCalculator
│   │   └── community/          # FarmerCommunity, AskQuestionModal
│   ├── context/
│   │   ├── LanguageContext.tsx  # Dual-language toggle (English / Hindi)
│   │   └── CartContext.tsx      # Agricultural cart state & farm delivery
│   ├── data/
│   │   ├── cropsData.ts         # Kharif, Rabi, Zaid crop encyclopedias
│   │   ├── mandiData.ts         # Daily mandi prices & 7-day history
│   │   ├── marketplaceData.ts   # Farmer harvest listings
│   │   ├── productsData.ts      # Certified seeds, fertilizers, machinery
│   │   ├── smartFarmingData.ts  # Weather data & plant pathology database
│   │   ├── communityData.ts     # Farmer posts & discussions
│   │   └── translations.ts      # Dual-language dictionary
│   ├── types/
│   │   └── index.ts             # Domain interfaces
│   ├── App.tsx                 # Root application with module routing
│   ├── main.tsx                # Entry point
│   └── index.css               # Tailwind directives & design tokens
├── index.html
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── vite.config.ts
```

---

## 🚀 Getting Started

### 1. Install dependencies:
```bash
npm install
```

### 2. Start development server:
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Build for production:
```bash
npm run build
```
Creates an optimized production bundle in the `dist/` directory.

---

## 🌾 Brand Promise - Tyagi Farming
Dedicated to empowering the Annadata (farmers) of India from soil preparation to profitable market realization.
