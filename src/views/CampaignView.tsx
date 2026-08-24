import React, { useState } from 'react';
import { Customer, ActiveTab, CampaignType } from '../types';
import {
  Send,
  Sparkles,
  Target,
  Gift,
  ArrowUpRight,
  Filter,
  CheckCircle2,
  Percent,
  TrendingUp,
  Tag,
  Sliders,
  ChevronRight,
  Award,
  Zap,
  Users
} from 'lucide-react';

interface CampaignViewProps {
  customers: Customer[];
  selectedCustomer: Customer;
  onSelectCustomer: (customer: Customer) => void;
  onNavigate: (tab: ActiveTab) => void;
}

const CAMPAIGN_COLORS: Record<string, string> = {
  'VIP Win-Back': 'from-red-600 to-rose-600 border-red-500/40 text-red-300',
  'Win-Back Re-Activation': 'from-orange-600 to-amber-600 border-orange-500/40 text-orange-300',
  'VIP Exclusive Preview': 'from-amber-500 to-yellow-600 border-amber-500/40 text-amber-300',
  'Loyalty Reward Campaign': 'from-indigo-600 to-blue-600 border-indigo-500/40 text-indigo-300',
  'Personalized Discount Campaign': 'from-cyan-600 to-teal-600 border-cyan-500/40 text-cyan-300',
  'Re-Engagement Campaign': 'from-purple-600 to-violet-600 border-purple-500/40 text-purple-300',
  'Festive Special Offer': 'from-pink-600 to-rose-600 border-pink-500/40 text-pink-300'
};

export const CampaignView: React.FC<CampaignViewProps> = ({
  customers,
  selectedCustomer,
  onSelectCustomer,
  onNavigate
}) => {
  const [filterType, setFilterType] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Group campaigns by type
  const campaignCounts: Record<string, number> = {};
  customers.forEach(c => {
    campaignCounts[c.recommendedCampaign] = (campaignCounts[c.recommendedCampaign] || 0) + 1;
  });

  // Filtered customer recommendations
  const filteredRecommendations = customers.filter(c => {
    const matchType = filterType === 'All' || c.recommendedCampaign === filterType;
    const matchSearch =
      !searchQuery ||
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.favoriteCategory.toLowerCase().includes(searchQuery.toLowerCase());
    return matchType && matchSearch;
  });

  return (
    <div className="space-y-6 pb-12 animate-in fade-in duration-200">
      {/* Module Title */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200/60 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="rounded-lg bg-indigo-50 px-2.5 py-0.5 text-xs font-semibold text-indigo-700 border border-indigo-200">
              Module 4
            </span>
            <h1 className="font-display text-2xl font-bold text-slate-800">
              AI Campaign Recommendation Engine
            </h1>
          </div>
          <p className="text-xs text-slate-500 mt-1 font-normal">
            Synthesizes 360° behavioral signals, CLV tiers, and churn probabilities into precision marketing actions.
          </p>
        </div>

        <button
          onClick={() => onNavigate('simulator')}
          className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-4 py-2 text-xs font-bold text-white shadow-xs hover:from-indigo-500 hover:to-violet-500 transition-all cursor-pointer"
        >
          <Sliders className="h-4 w-4" />
          Test Impact in What-If Simulator
        </button>
      </div>

      {/* Strategy Summary Catalog Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {Object.entries(campaignCounts).map(([type, count]) => {
          const isSelected = filterType === type;
          return (
            <div
              key={type}
              onClick={() => setFilterType(isSelected ? 'All' : type)}
              className={`cursor-pointer rounded-2xl border p-4 transition-all shadow-xs backdrop-blur-xl ${
                isSelected
                  ? 'border-indigo-500 bg-indigo-50/80 shadow-md shadow-indigo-500/10'
                  : 'border-white/80 bg-white/70 hover:border-slate-300 hover:bg-white/90'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-slate-800 truncate max-w-[200px]">
                  {type}
                </span>
                <span className="rounded-full bg-indigo-100/80 px-2.5 py-0.5 text-xs font-bold text-indigo-700">
                  {count} Targets
                </span>
              </div>
              <div className="text-[11px] text-slate-500 line-clamp-2 mb-2 font-normal">
                {type === 'VIP Win-Back' && 'High-CLV customers at risk. Protects key revenue via dedicated cashback & concierge.'}
                {type === 'VIP Exclusive Preview' && 'Champion buyers. Rewards advocacy with festive early-access passes.'}
                {type === 'Loyalty Reward Campaign' && 'Frequent Indian shoppers. Points bonuses incentivize higher basket sizes.'}
                {type === 'Win-Back Re-Activation' && 'Dormant accounts. Reactivates shopping habits with time-bound discounts.'}
                {type === 'Personalized Discount Campaign' && 'Potential loyalists. Category discounts convert one-off buyers to regulars.'}
                {type === 'Re-Engagement Campaign' && 'Low-activity users. Re-introduces catalog and localized trending items.'}
              </div>
              <div className="flex items-center justify-between text-[11px] text-indigo-600 font-semibold border-t border-slate-100 pt-2">
                <span>{isSelected ? 'Filtering Active' : 'Filter by this Strategy'}</span>
                <ChevronRight className="h-3 w-3" />
              </div>
            </div>
          );
        })}
      </div>

      {/* Featured Highlight Recommendation: For Currently Selected Customer */}
      <div className="rounded-3xl border border-indigo-200/80 bg-gradient-to-br from-indigo-50/90 via-white/80 to-purple-50/60 p-6 shadow-xs backdrop-blur-xl relative overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
          <div className="space-y-2 max-w-3xl">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-indigo-600" />
              <span className="text-xs font-bold uppercase tracking-wider text-indigo-800">
                Active Customer Precision Recommendation
              </span>
            </div>

            <h2 className="font-display text-xl md:text-2xl font-bold text-slate-800">
              {selectedCustomer.recommendedCampaign} → {selectedCustomer.name}
            </h2>

            <p className="text-xs md:text-sm text-slate-600 leading-relaxed font-normal">
              <strong className="text-slate-800">Strategy Logic:</strong> {selectedCustomer.recommendationReason}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <div className="rounded-xl bg-white/90 border border-indigo-100 px-3 py-1.5 text-xs text-indigo-900 shadow-2xs">
                <strong className="text-indigo-950">Suggested Offer:</strong> {selectedCustomer.suggestedOffer}
              </div>
              <div className="rounded-xl bg-amber-50 border border-amber-200 px-3 py-1.5 text-xs text-amber-900 shadow-2xs">
                <strong>Category Target:</strong> {selectedCustomer.favoriteCategory}
              </div>
              <div className="rounded-xl bg-white/90 border border-slate-200 px-3 py-1.5 text-xs text-slate-700 shadow-2xs">
                <strong>Location:</strong> {selectedCustomer.city}, {selectedCustomer.state}
              </div>
            </div>
          </div>

          {/* Priority Score Meter */}
          <div className="flex flex-col items-center justify-center rounded-2xl border border-amber-200 bg-amber-50/80 p-4 text-center min-w-[140px] shadow-xs">
            <div className="text-[10px] font-bold uppercase tracking-wider text-amber-800">
              Campaign Priority
            </div>
            <div className="font-display text-3xl font-black text-amber-900 my-1">
              {selectedCustomer.campaignPriority}/100
            </div>
            <div className="h-2 w-24 rounded-full bg-slate-200 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-amber-500 to-emerald-500"
                style={{ width: `${selectedCustomer.campaignPriority}%` }}
              ></div>
            </div>
          </div>
        </div>
      </div>

      {/* Recommendations Feed & Filter Table */}
      <div className="rounded-3xl border border-white/80 bg-white/70 p-5 backdrop-blur-xl shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
          <div>
            <h2 className="text-sm font-bold text-slate-800">Target Audience Recommendations</h2>
            <p className="text-[11px] text-slate-500">
              Showing {filteredRecommendations.length} recommended customer actions
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <input
              type="text"
              placeholder="Search customer, city, or offer..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="rounded-xl border border-slate-200 bg-white/90 px-3 py-1.5 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-indigo-500 shadow-xs"
            />

            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="rounded-xl border border-slate-200 bg-white/90 px-2.5 py-1.5 text-xs text-slate-700 focus:outline-none shadow-xs"
            >
              <option value="All">All Campaign Types</option>
              {Object.keys(campaignCounts).map((k) => (
                <option key={k} value={k}>{k}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredRecommendations.slice(0, 16).map((c) => (
            <div
              key={c.id}
              className="rounded-2xl border border-slate-100 bg-white/80 p-4 space-y-3 hover:border-indigo-200 hover:shadow-xs transition-all"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-sm text-slate-800">{c.name}</span>
                    <span className="font-mono text-[10px] text-slate-400">({c.id})</span>
                  </div>
                  <div className="text-[11px] text-slate-500">
                    {c.city}, {c.state} • CLV: <strong className="text-amber-700">₹{c.clv.toLocaleString('en-IN')}</strong>
                  </div>
                </div>

                <div className="text-right">
                  <span className="text-[10px] font-bold text-amber-800 bg-amber-50 px-2 py-0.5 rounded-full border border-amber-200">
                    Priority: {c.campaignPriority}/100
                  </span>
                </div>
              </div>

              {/* Campaign Type Pill */}
              <div className="rounded-xl bg-indigo-50/60 border border-indigo-100 p-2.5">
                <div className="text-[10px] font-bold uppercase tracking-wider text-indigo-700">
                  Recommended Campaign
                </div>
                <div className="text-xs font-bold text-slate-800 mt-0.5">
                  {c.recommendedCampaign}
                </div>
                <p className="text-[11px] text-slate-600 mt-1 leading-snug font-normal">
                  {c.recommendationReason}
                </p>
              </div>

              {/* Suggested Offer */}
              <div className="flex items-center justify-between text-xs border-t border-slate-100 pt-2">
                <div className="text-emerald-700 font-semibold truncate max-w-[240px]">
                  🎁 {c.suggestedOffer}
                </div>
                <button
                  onClick={() => {
                    onSelectCustomer(c);
                    onNavigate('customer_360');
                  }}
                  className="text-[11px] font-bold text-indigo-600 hover:text-indigo-700 flex items-center gap-1"
                >
                  View Profile <ChevronRight className="h-3 w-3" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
