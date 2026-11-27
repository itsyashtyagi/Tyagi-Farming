import React from 'react';
import { TrendingUp, ArrowUpRight, ArrowDownRight } from 'lucide-react';

interface PriceTrendChartProps {
  cropName: string;
  history: { date: string; price: number }[];
  unit: string;
}

export const PriceTrendChart: React.FC<PriceTrendChartProps> = ({ cropName, history, unit }) => {
  if (!history || history.length === 0) return null;

  const minPrice = Math.min(...history.map(h => h.price));
  const maxPrice = Math.max(...history.map(h => h.price));
  const priceRange = maxPrice - minPrice || 1;

  // Calculate SVG polyline points
  const width = 360;
  const height = 120;
  const padding = 20;

  const points = history.map((item, index) => {
    const x = padding + (index / (history.length - 1)) * (width - 2 * padding);
    const normalizedY = (item.price - minPrice) / priceRange;
    const y = height - padding - normalizedY * (height - 2 * padding);
    return `${x},${y}`;
  }).join(' ');

  const firstPrice = history[0].price;
  const lastPrice = history[history.length - 1].price;
  const isUp = lastPrice >= firstPrice;

  return (
    <div className="bg-slate-900 text-white rounded-2xl p-5 border border-slate-800 shadow-lg space-y-3">
      <div className="flex items-center justify-between">
        <div>
          <span className="text-xs text-slate-400 font-semibold block">7-Day Trend Analysis</span>
          <h4 className="text-base font-bold text-white flex items-center gap-2">
            <span>{cropName}</span>
            <span className={`text-xs px-2 py-0.5 rounded-full font-bold flex items-center gap-1 ${
              isUp ? 'bg-emerald-900/60 text-emerald-400' : 'bg-red-900/60 text-red-400'
            }`}>
              {isUp ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
              {isUp ? `+₹${lastPrice - firstPrice}` : `-₹${firstPrice - lastPrice}`}
            </span>
          </h4>
        </div>

        <div className="text-right">
          <span className="text-xs text-slate-400 block">Latest Rate</span>
          <span className="text-lg font-black text-harvest-400">
            ₹{lastPrice.toLocaleString('en-IN')}
          </span>
        </div>
      </div>

      {/* SVG Chart Graphic */}
      <div className="relative pt-2">
        <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-24 overflow-visible">
          {/* Subtle Grid Lines */}
          <line x1={padding} y1={padding} x2={width - padding} y2={padding} stroke="#334155" strokeDasharray="3,3" />
          <line x1={padding} y1={height / 2} x2={width - padding} y2={height / 2} stroke="#334155" strokeDasharray="3,3" />
          <line x1={padding} y1={height - padding} x2={width - padding} y2={height - padding} stroke="#334155" strokeDasharray="3,3" />

          {/* Polyline Path */}
          <polyline
            fill="none"
            stroke={isUp ? '#10b981' : '#f43f5e'}
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            points={points}
          />

          {/* Data Points */}
          {history.map((item, index) => {
            const x = padding + (index / (history.length - 1)) * (width - 2 * padding);
            const normalizedY = (item.price - minPrice) / priceRange;
            const y = height - padding - normalizedY * (height - 2 * padding);
            return (
              <circle
                key={index}
                cx={x}
                cy={y}
                r="4"
                fill="#0f172a"
                stroke={isUp ? '#10b981' : '#f43f5e'}
                strokeWidth="2.5"
              />
            );
          })}
        </svg>

        {/* X-Axis Day Labels */}
        <div className="flex justify-between text-[11px] text-slate-400 px-2 mt-1">
          {history.map((item, idx) => (
            <span key={idx}>{item.date}</span>
          ))}
        </div>
      </div>
    </div>
  );
};
