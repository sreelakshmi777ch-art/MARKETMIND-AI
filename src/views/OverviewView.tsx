import React from 'react';
import { Customer, ActiveTab } from '../types';
import {
  Users,
  TrendingUp,
  AlertTriangle,
  Send,
  IndianRupee,
  ArrowUpRight,
  ShieldAlert,
  Sparkles,
  MapPin,
  ShoppingBag,
  Target
} from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend
} from 'recharts';

interface OverviewViewProps {
  customers: Customer[];
  onNavigate: (tab: ActiveTab) => void;
  onSelectCustomer: (customer: Customer) => void;
}

const CHURN_COLORS: Record<string, string> = {
  'Low Risk': '#10b981', // emerald-500
  'Medium Risk': '#f59e0b', // amber-500
  'High Risk': '#f97316', // orange-500
  'Critical Risk': '#ef4444' // red-500
};

const SEGMENT_COLORS: Record<string, string> = {
  'Champions': '#6366f1',
  'Loyal Customers': '#3b82f6',
  'Potential Loyalists': '#06b6d4',
  'At Risk': '#f97316',
  'Lost Customers': '#ef4444'
};

export const OverviewView: React.FC<OverviewViewProps> = ({
  customers,
  onNavigate,
  onSelectCustomer
}) => {
  const totalCount = customers.length;
  
  // Total Spending & Average Order Value
  const totalRevenue = customers.reduce((sum, c) => sum + c.totalSpending, 0);
  const totalOrders = customers.reduce((sum, c) => sum + c.totalOrders, 0);
  const avgOrderValue = Math.round(totalRevenue / Math.max(1, totalOrders));
  
  // CLV Stats
  const totalCLV = customers.reduce((sum, c) => sum + c.clv, 0);
  const avgCLV = Math.round(totalCLV / Math.max(1, totalCount));

  // Churn Stats
  const highRiskCustomers = customers.filter(
    c => c.churnRisk === 'High Risk' || c.churnRisk === 'Critical Risk'
  );
  const highRiskPct = Math.round((highRiskCustomers.length / Math.max(1, totalCount)) * 100);

  // VIP Count
  const vipCustomers = customers.filter(c => c.clvTier === 'VIP');
  const vipCount = vipCustomers.length;

  // Churn distribution data for Pie
  const churnRiskCounts = {
    'Low Risk': customers.filter(c => c.churnRisk === 'Low Risk').length,
    'Medium Risk': customers.filter(c => c.churnRisk === 'Medium Risk').length,
    'High Risk': customers.filter(c => c.churnRisk === 'High Risk').length,
    'Critical Risk': customers.filter(c => c.churnRisk === 'Critical Risk').length
  };

  const churnPieData = Object.entries(churnRiskCounts).map(([name, value]) => ({
    name,
    value,
    pct: Math.round((value / Math.max(1, totalCount)) * 100)
  }));

  // Segment distribution data
  const segmentCounts: Record<string, number> = {};
  customers.forEach(c => {
    segmentCounts[c.segment] = (segmentCounts[c.segment] || 0) + 1;
  });

  const segmentBarData = Object.entries(segmentCounts).map(([name, count]) => ({
    name,
    count,
    revenue: Math.round(
      customers
        .filter(c => c.segment === name)
        .reduce((sum, c) => sum + c.totalSpending, 0) / 1000
    ) // in thousands ₹
  }));

  // City-wise statistics (Top 8 cities)
  const cityMap: Record<string, { count: number; spend: number; avgCLV: number }> = {};
  customers.forEach(c => {
    if (!cityMap[c.city]) {
      cityMap[c.city] = { count: 0, spend: 0, avgCLV: 0 };
    }
    cityMap[c.city].count += 1;
    cityMap[c.city].spend += c.totalSpending;
    cityMap[c.city].avgCLV += c.clv;
  });

  const cityBarData = Object.entries(cityMap)
    .map(([city, data]) => ({
      city,
      customers: data.count,
      avgCLV: Math.round(data.avgCLV / Math.max(1, data.count)),
      revenueLakhs: Math.round((data.spend / 100000) * 10) / 10
    }))
    .sort((a, b) => b.customers - a.customers)
    .slice(0, 7);

  // Category Preferences
  const categoryMap: Record<string, { count: number; spend: number }> = {};
  customers.forEach(c => {
    if (!categoryMap[c.favoriteCategory]) {
      categoryMap[c.favoriteCategory] = { count: 0, spend: 0 };
    }
    categoryMap[c.favoriteCategory].count += 1;
    categoryMap[c.favoriteCategory].spend += c.totalSpending;
  });

  const categoryData = Object.entries(categoryMap).map(([category, d]) => ({
    category: category.split('&')[0].trim(),
    fullName: category,
    buyers: d.count,
    spendLakhs: Math.round((d.spend / 100000) * 10) / 10
  }));

  // Priority critical customers requiring immediate intervention
  const priorityActionCustomers = customers
    .filter(c => c.clvTier === 'VIP' && (c.churnRisk === 'Critical Risk' || c.churnRisk === 'High Risk'))
    .slice(0, 4);

  return (
    <div className="space-y-6 pb-12 animate-in fade-in duration-200">
      {/* Welcome Banner / Overview Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 rounded-3xl border border-white/80 bg-white/75 p-6 shadow-[0_8px_32px_0_rgba(31,38,135,0.06)] backdrop-blur-xl">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="inline-flex items-center gap-1 rounded-lg bg-indigo-50 px-2.5 py-0.5 text-xs font-semibold text-indigo-700 border border-indigo-100">
              <Sparkles className="h-3 w-3 text-indigo-600" /> Executive Marketing Summary
            </span>
            <span className="text-xs text-slate-500 font-medium">Indian Consumer Demographics</span>
          </div>
          <h1 className="font-display text-2xl md:text-3xl font-extrabold text-slate-800 tracking-tight">
            MarketMind-AI Intelligence Dashboard
          </h1>
          <p className="text-xs md:text-sm text-slate-600 mt-1 max-w-2xl font-normal leading-relaxed">
            Real-time customer segmentation, lifetime value forecasting, churn risk signals, and AI campaign recommendations tailored for Indian e-commerce.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => onNavigate('simulator')}
            className="flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-xs font-bold text-white shadow-md shadow-indigo-600/25 hover:bg-indigo-700 transition-all cursor-pointer"
          >
            <span>Launch What-If Simulator</span>
            <ArrowUpRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Top 5 KPI Cards in Indian Rupee (₹) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {/* Total Customers */}
        <div 
          onClick={() => onNavigate('customer_360')}
          className="group cursor-pointer rounded-2xl border border-white/80 bg-white/70 p-4 transition-all hover:bg-white hover:shadow-md shadow-xs backdrop-blur-lg"
        >
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-semibold">Total Customers</span>
            <div className="rounded-xl bg-indigo-50 p-2 text-indigo-600 group-hover:bg-indigo-100 transition-colors">
              <Users className="h-4 w-4" />
            </div>
          </div>
          <div className="font-display text-2xl font-bold text-slate-800">
            {totalCount.toLocaleString('en-IN')}
          </div>
          <div className="mt-1 flex items-center gap-1.5 text-[11px] text-emerald-600 font-medium">
            <span>100% Indian Profiles</span>
            <span className="text-slate-400">•</span>
            <span className="text-slate-500">15 Cities</span>
          </div>
        </div>

        {/* Average CLV */}
        <div 
          onClick={() => onNavigate('clv')}
          className="group cursor-pointer rounded-2xl border border-white/80 bg-white/70 p-4 transition-all hover:bg-white hover:shadow-md shadow-xs backdrop-blur-lg"
        >
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-semibold">Average CLV</span>
            <div className="rounded-xl bg-amber-50 p-2 text-amber-600 group-hover:bg-amber-100 transition-colors">
              <TrendingUp className="h-4 w-4" />
            </div>
          </div>
          <div className="font-display text-2xl font-bold text-amber-700">
            ₹{avgCLV.toLocaleString('en-IN')}
          </div>
          <div className="mt-1 flex items-center gap-1.5 text-[11px] text-slate-500">
            <span className="text-amber-700 font-semibold">{vipCount} VIPs</span>
            <span>(&gt; ₹75k CLV)</span>
          </div>
        </div>

        {/* High Churn Risk Customers */}
        <div 
          onClick={() => onNavigate('churn')}
          className="group cursor-pointer rounded-2xl border border-white/80 bg-white/70 p-4 transition-all hover:bg-white hover:shadow-md shadow-xs backdrop-blur-lg"
        >
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-semibold">High Churn Risk</span>
            <div className="rounded-xl bg-red-50 p-2 text-red-600 group-hover:bg-red-100 transition-colors">
              <AlertTriangle className="h-4 w-4" />
            </div>
          </div>
          <div className="font-display text-2xl font-bold text-red-600">
            {highRiskCustomers.length.toLocaleString('en-IN')}
          </div>
          <div className="mt-1 flex items-center gap-1.5 text-[11px] text-red-600">
            <span>{highRiskPct}% of total base</span>
            <span className="text-slate-400">•</span>
            <span className="font-semibold text-red-700">Action Required</span>
          </div>
        </div>

        {/* Recommended Campaigns */}
        <div 
          onClick={() => onNavigate('campaign')}
          className="group cursor-pointer rounded-2xl border border-white/80 bg-white/70 p-4 transition-all hover:bg-white hover:shadow-md shadow-xs backdrop-blur-lg"
        >
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-semibold">Recommended Campaigns</span>
            <div className="rounded-xl bg-purple-50 p-2 text-purple-600 group-hover:bg-purple-100 transition-colors">
              <Send className="h-4 w-4" />
            </div>
          </div>
          <div className="font-display text-2xl font-bold text-purple-700">
            {totalCount.toLocaleString('en-IN')}
          </div>
          <div className="mt-1 flex items-center gap-1.5 text-[11px] text-purple-600 font-medium">
            <span>6 Targeted Strategies</span>
          </div>
        </div>

        {/* Average Customer Order Value */}
        <div 
          onClick={() => onNavigate('clv')}
          className="group cursor-pointer rounded-2xl border border-white/80 bg-white/70 p-4 transition-all hover:bg-white hover:shadow-md shadow-xs backdrop-blur-lg"
        >
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-semibold">Average Order Value (AOV)</span>
            <div className="rounded-xl bg-emerald-50 p-2 text-emerald-600 group-hover:bg-emerald-100 transition-colors">
              <IndianRupee className="h-4 w-4" />
            </div>
          </div>
          <div className="font-display text-2xl font-bold text-emerald-700">
            ₹{avgOrderValue.toLocaleString('en-IN')}
          </div>
          <div className="mt-1 flex items-center gap-1.5 text-[11px] text-slate-500">
            <span>₹{(totalRevenue / 10000000).toFixed(2)} Cr Total Volume</span>
          </div>
        </div>
      </div>

      {/* Main Visualizations Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Churn Risk Distribution (4 cols) */}
        <div className="lg:col-span-4 rounded-3xl border border-white/80 bg-white/70 p-5 backdrop-blur-xl shadow-xs">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-sm font-bold text-slate-800">Churn Risk Distribution</h2>
              <p className="text-[11px] text-slate-500">AI ML-calibrated probability segments</p>
            </div>
            <button
              onClick={() => onNavigate('churn')}
              className="text-xs font-semibold text-indigo-600 hover:text-indigo-700 flex items-center gap-1"
            >
              Details <ArrowUpRight className="h-3 w-3" />
            </button>
          </div>

          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={churnPieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={75}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {churnPieData.map((entry) => (
                    <Cell key={entry.name} fill={CHURN_COLORS[entry.name] || '#6366f1'} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(value: any, name: any) => [
                    `${Number(value).toLocaleString('en-IN')} customers`,
                    name
                  ]}
                  contentStyle={{ backgroundColor: 'rgba(255, 255, 255, 0.95)', borderColor: '#e2e8f0', borderRadius: '12px', fontSize: '12px', color: '#1e293b', boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.08)' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="grid grid-cols-2 gap-2 mt-2 pt-3 border-t border-slate-200/60">
            {churnPieData.map((item) => (
              <div key={item.name} className="flex items-center gap-2">
                <span
                  className="h-2.5 w-2.5 rounded-full flex-shrink-0"
                  style={{ backgroundColor: CHURN_COLORS[item.name] }}
                ></span>
                <span className="text-[11px] text-slate-600 truncate">{item.name}</span>
                <span className="text-[11px] font-bold text-slate-800 ml-auto">{item.pct}%</span>
              </div>
            ))}
          </div>
        </div>

        {/* Customer RFM Segment Distribution (8 cols) */}
        <div className="lg:col-span-8 rounded-3xl border border-white/80 bg-white/70 p-5 backdrop-blur-xl shadow-xs">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-sm font-bold text-slate-800">Customer RFM Behavioral Segments</h2>
              <p className="text-[11px] text-slate-500">Headcount vs Revenue Contribution (₹ in Thousands)</p>
            </div>
            <button
              onClick={() => onNavigate('customer_360')}
              className="text-xs font-semibold text-indigo-600 hover:text-indigo-700 flex items-center gap-1"
            >
              Explore 360° <ArrowUpRight className="h-3 w-3" />
            </button>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={segmentBarData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                <XAxis dataKey="name" stroke="#64748b" tick={{ fontSize: 11 }} />
                <YAxis stroke="#64748b" tick={{ fontSize: 11 }} />
                <Tooltip
                  formatter={(value: any, name: any) => [
                    name === 'count' ? `${Number(value).toLocaleString('en-IN')} customers` : `₹${Number(value).toLocaleString('en-IN')}k Revenue`,
                    name === 'count' ? 'Customers' : 'Total Revenue'
                  ]}
                  contentStyle={{ backgroundColor: 'rgba(255, 255, 255, 0.95)', borderColor: '#e2e8f0', borderRadius: '12px', fontSize: '12px', color: '#1e293b', boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.08)' }}
                />
                <Bar dataKey="count" name="Customers" fill="#6366f1" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Second Visualizations Grid: Top Indian Cities & Category Performance */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Top Indian Cities by Customer Base & CLV (7 cols) */}
        <div className="lg:col-span-7 rounded-3xl border border-white/80 bg-white/70 p-5 backdrop-blur-xl shadow-xs">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-indigo-600" />
              <div>
                <h2 className="text-sm font-bold text-slate-800">Top Indian Metropolitan Hubs</h2>
                <p className="text-[11px] text-slate-500">Customer distribution & Average CLV (₹)</p>
              </div>
            </div>
            <button
              onClick={() => onNavigate('clv')}
              className="text-xs font-semibold text-indigo-600 hover:text-indigo-700"
            >
              City Breakdown
            </button>
          </div>

          <div className="h-60 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={cityBarData} layout="vertical" margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" horizontal={false} />
                <XAxis type="number" stroke="#64748b" tick={{ fontSize: 11 }} />
                <YAxis dataKey="city" type="category" stroke="#475569" tick={{ fontSize: 11 }} width={80} />
                <Tooltip
                  formatter={(value: any, name: any) => [
                    name === 'customers' ? `${value} Customers` : `₹${Number(value).toLocaleString('en-IN')} Avg CLV`,
                    name === 'customers' ? 'Customer Base' : 'Avg CLV'
                  ]}
                  contentStyle={{ backgroundColor: 'rgba(255, 255, 255, 0.95)', borderColor: '#e2e8f0', borderRadius: '12px', fontSize: '12px', color: '#1e293b', boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.08)' }}
                />
                <Bar dataKey="customers" name="customers" fill="#3b82f6" radius={[0, 6, 6, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Product Category Breakdown (5 cols) */}
        <div className="lg:col-span-5 rounded-3xl border border-white/80 bg-white/70 p-5 backdrop-blur-xl shadow-xs">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <ShoppingBag className="h-4 w-4 text-emerald-600" />
              <div>
                <h2 className="text-sm font-bold text-slate-800">Product Category Engagement</h2>
                <p className="text-[11px] text-slate-500">Total spending across Indian product lines</p>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            {categoryData.map((cat, idx) => (
              <div key={idx} className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="font-semibold text-slate-700">{cat.fullName}</span>
                  <span className="font-bold text-amber-700">₹{cat.spendLakhs} Lakhs</span>
                </div>
                <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-violet-500"
                    style={{ width: `${Math.min(100, (cat.buyers / (totalCount * 0.25)) * 100)}%` }}
                  ></div>
                </div>
                <div className="text-[10px] text-slate-500 flex justify-between">
                  <span>{cat.buyers.toLocaleString('en-IN')} primary buyers</span>
                  <span>Avg basket ₹{(cat.spendLakhs * 100000 / Math.max(1, cat.buyers)).toFixed(0)}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Immediate Attention Callout: High-CLV Customers at Critical Churn Risk */}
      <div className="rounded-3xl border border-red-200/80 bg-gradient-to-r from-red-50/70 via-white/80 to-red-50/50 p-5 shadow-xs backdrop-blur-xl">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2.5">
            <div className="rounded-xl bg-red-100 p-2 text-red-600 border border-red-200">
              <ShieldAlert className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-800">High-Priority VIP Churn Intervention</h2>
              <p className="text-xs text-slate-600">
                These high-value Indian customers are currently showing elevated churn signals. Immediate automated campaigns recommended.
              </p>
            </div>
          </div>
          <button
            onClick={() => onNavigate('campaign')}
            className="flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:text-indigo-700"
          >
            View All Campaigns <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {priorityActionCustomers.map((cust) => (
            <div
              key={cust.id}
              onClick={() => {
                onSelectCustomer(cust);
                onNavigate('customer_360');
              }}
              className="group cursor-pointer rounded-2xl border border-white/80 bg-white/80 p-3.5 hover:bg-white hover:shadow-md transition-all shadow-xs backdrop-blur-md"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-slate-800 group-hover:text-indigo-600 transition-colors">
                  {cust.name}
                </span>
                <span className="rounded-lg bg-red-50 px-1.5 py-0.5 text-[10px] font-bold text-red-700 border border-red-200">
                  {Math.round(cust.churnProbability * 100)}% Churn
                </span>
              </div>
              <div className="text-[11px] text-slate-500 mb-2">
                {cust.city} • {cust.daysSinceLastPurchase} days dormant
              </div>
              <div className="flex items-center justify-between text-xs border-t border-slate-100 pt-2">
                <span className="text-slate-500">CLV:</span>
                <span className="font-bold text-amber-700">₹{cust.clv.toLocaleString('en-IN')}</span>
              </div>
              <div className="mt-2 text-[10px] font-medium text-indigo-700 bg-indigo-50/80 rounded-lg p-1.5 border border-indigo-100 truncate">
                Offer: {cust.suggestedOffer}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
