import React, { useState } from 'react';
import { Customer, ActiveTab, CLVTier } from '../types';
import {
  TrendingUp,
  Award,
  DollarSign,
  IndianRupee,
  Calculator,
  ArrowUpDown,
  Filter,
  Download,
  Search,
  ChevronRight,
  Sparkles,
  MapPin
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
  Cell
} from 'recharts';
import { exportToCSV } from '../data/indianDataGenerator';

interface CLVViewProps {
  customers: Customer[];
  onSelectCustomer: (customer: Customer) => void;
  onNavigate: (tab: ActiveTab) => void;
}

const TIER_COLORS: Record<CLVTier, string> = {
  'VIP': '#f59e0b', // amber-500
  'High Value': '#8b5cf6', // purple-500
  'Medium Value': '#3b82f6', // blue-500
  'Low Value': '#64748b' // slate-500
};

export const CLVView: React.FC<CLVViewProps> = ({
  customers,
  onSelectCustomer,
  onNavigate
}) => {
  const [filterCity, setFilterCity] = useState<string>('All');
  const [filterSegment, setFilterSegment] = useState<string>('All');
  const [filterTier, setFilterTier] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortField, setSortField] = useState<'clv' | 'spending' | 'orders'>('clv');
  const [sortAsc, setSortAsc] = useState<boolean>(false);

  // Filtered dataset
  const filteredCustomers = customers.filter((c) => {
    const matchCity = filterCity === 'All' || c.city === filterCity;
    const matchSegment = filterSegment === 'All' || c.segment === filterSegment;
    const matchTier = filterTier === 'All' || c.clvTier === filterTier;
    const matchSearch =
      !searchQuery ||
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.city.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCity && matchSegment && matchTier && matchSearch;
  });

  // Sorted list
  const sortedCustomers = [...filteredCustomers].sort((a, b) => {
    let diff = 0;
    if (sortField === 'clv') diff = a.clv - b.clv;
    if (sortField === 'spending') diff = a.totalSpending - b.totalSpending;
    if (sortField === 'orders') diff = a.totalOrders - b.totalOrders;
    return sortAsc ? diff : -diff;
  });

  // Calculate CLV Statistics
  const clvValues = customers.map(c => c.clv).sort((a, b) => a - b);
  const totalCount = customers.length;
  const avgCLV = Math.round(customers.reduce((sum, c) => sum + c.clv, 0) / Math.max(1, totalCount));
  const medianCLV = totalCount > 0 ? clvValues[Math.floor(totalCount / 2)] : 0;
  const highestCLV = totalCount > 0 ? clvValues[totalCount - 1] : 0;
  const lowestCLV = totalCount > 0 ? clvValues[0] : 0;

  const vipCustomers = customers.filter(c => c.clvTier === 'VIP');
  const vipTotalValue = vipCustomers.reduce((sum, c) => sum + c.clv, 0);

  // Tier breakdown data for pie
  const tierCounts: Record<CLVTier, number> = {
    'VIP': 0,
    'High Value': 0,
    'Medium Value': 0,
    'Low Value': 0
  };
  customers.forEach(c => {
    tierCounts[c.clvTier] = (tierCounts[c.clvTier] || 0) + 1;
  });

  const tierChartData = Object.entries(tierCounts).map(([tier, count]) => ({
    name: tier,
    value: count,
    pct: Math.round((count / Math.max(1, totalCount)) * 100)
  }));

  // City-wise Average CLV
  const cityCLVMap: Record<string, { totalCLV: number; count: number }> = {};
  customers.forEach(c => {
    if (!cityCLVMap[c.city]) cityCLVMap[c.city] = { totalCLV: 0, count: 0 };
    cityCLVMap[c.city].totalCLV += c.clv;
    cityCLVMap[c.city].count += 1;
  });

  const cityCLVData = Object.entries(cityCLVMap)
    .map(([city, data]) => ({
      city,
      avgCLV: Math.round(data.totalCLV / Math.max(1, data.count))
    }))
    .sort((a, b) => b.avgCLV - a.avgCLV)
    .slice(0, 8);

  // Segment CLV
  const segmentCLVMap: Record<string, { totalCLV: number; count: number }> = {};
  customers.forEach(c => {
    if (!segmentCLVMap[c.segment]) segmentCLVMap[c.segment] = { totalCLV: 0, count: 0 };
    segmentCLVMap[c.segment].totalCLV += c.clv;
    segmentCLVMap[c.segment].count += 1;
  });

  const segmentCLVData = Object.entries(segmentCLVMap).map(([segment, data]) => ({
    segment,
    avgCLV: Math.round(data.totalCLV / Math.max(1, data.count))
  }));

  const handleDownload = () => {
    const csv = exportToCSV(sortedCustomers);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `MarketMind_CLV_Report_${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
  };

  return (
    <div className="space-y-6 pb-12 animate-in fade-in duration-200">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200/60 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="rounded-lg bg-amber-50 px-2.5 py-0.5 text-xs font-semibold text-amber-700 border border-amber-200">
              Module 2
            </span>
            <h1 className="font-display text-2xl font-bold text-slate-800">
              Customer Lifetime Value (CLV) Engine
            </h1>
          </div>
          <p className="text-xs text-slate-500 mt-1 font-normal">
            Predictive equity modeling and cohort value tiering for Indian consumer shopping behaviors.
          </p>
        </div>

        <button
          onClick={handleDownload}
          className="flex items-center gap-2 rounded-xl border border-white/80 bg-white/80 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-white transition-colors shadow-xs"
        >
          <Download className="h-3.5 w-3.5 text-amber-600" />
          Export CLV Table (CSV)
        </button>
      </div>

      {/* CLV Transparent Methodology Formula Banner */}
      <div className="rounded-3xl border border-amber-200/80 bg-gradient-to-r from-amber-50/70 via-white/80 to-amber-50/50 p-5 shadow-xs backdrop-blur-xl">
        <div className="flex items-center gap-2 mb-2">
          <Calculator className="h-4 w-4 text-amber-600" />
          <h3 className="text-xs font-bold uppercase tracking-wider text-amber-800">
            Explainable CLV Calculation Methodology
          </h3>
        </div>
        <div className="bg-white/90 border border-amber-100 rounded-2xl p-3.5 font-mono text-xs md:text-sm text-amber-800 overflow-x-auto shadow-xs">
          CLV = Average Order Value (₹) × Purchase Frequency (Annual) × Expected Lifespan (Years) × Retention Factor
        </div>
        <p className="text-xs text-slate-600 mt-2 font-normal">
          Calculated using historical order frequency, Indian festive basket sizes, and retention probabilities calibrated across RFM segments.
        </p>
      </div>

      {/* 5 KPI Metric Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5">
        <div className="rounded-2xl border border-white/80 bg-white/70 p-4 shadow-xs backdrop-blur-lg">
          <div className="text-xs text-slate-500 font-medium">Average CLV</div>
          <div className="text-2xl font-bold text-amber-700 mt-1">
            ₹{avgCLV.toLocaleString('en-IN')}
          </div>
          <div className="text-[11px] text-slate-400 mt-0.5">Across entire base</div>
        </div>

        <div className="rounded-2xl border border-white/80 bg-white/70 p-4 shadow-xs backdrop-blur-lg">
          <div className="text-xs text-slate-500 font-medium">Median CLV</div>
          <div className="text-2xl font-bold text-slate-800 mt-1">
            ₹{medianCLV.toLocaleString('en-IN')}
          </div>
          <div className="text-[11px] text-slate-400 mt-0.5">50th percentile</div>
        </div>

        <div className="rounded-2xl border border-white/80 bg-white/70 p-4 shadow-xs backdrop-blur-lg">
          <div className="text-xs text-slate-500 font-medium">Highest Customer CLV</div>
          <div className="text-2xl font-bold text-emerald-700 mt-1">
            ₹{highestCLV.toLocaleString('en-IN')}
          </div>
          <div className="text-[11px] text-slate-400 mt-0.5">Top champion record</div>
        </div>

        <div className="rounded-2xl border border-white/80 bg-white/70 p-4 shadow-xs backdrop-blur-lg">
          <div className="text-xs text-slate-500 font-medium">Lowest Customer CLV</div>
          <div className="text-2xl font-bold text-slate-600 mt-1">
            ₹{lowestCLV.toLocaleString('en-IN')}
          </div>
          <div className="text-[11px] text-slate-400 mt-0.5">Entry-level baseline</div>
        </div>

        <div className="rounded-2xl border border-amber-200 bg-amber-50/80 p-4 shadow-xs backdrop-blur-lg">
          <div className="text-xs text-amber-800 font-semibold">VIP Cohort Total</div>
          <div className="text-2xl font-bold text-amber-900 mt-1">
            ₹{(vipTotalValue / 10000000).toFixed(2)} Cr
          </div>
          <div className="text-[11px] text-amber-700 mt-0.5">{vipCustomers.length} VIP Customers</div>
        </div>
      </div>

      {/* CLV Visualizations Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Tier Distribution Pie (4 cols) */}
        <div className="lg:col-span-4 rounded-3xl border border-white/80 bg-white/70 p-5 backdrop-blur-xl shadow-xs">
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-sm font-bold text-slate-800">CLV Value Tiers</h2>
            <span className="text-[11px] text-slate-500">Customer Proportion</span>
          </div>

          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={tierChartData}
                  cx="50%"
                  cy="50%"
                  innerRadius={45}
                  outerRadius={75}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {tierChartData.map((entry) => (
                    <Cell key={entry.name} fill={TIER_COLORS[entry.name as CLVTier] || '#6366f1'} />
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

          <div className="space-y-1.5 pt-2 border-t border-slate-100">
            {tierChartData.map((t) => (
              <div key={t.name} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: TIER_COLORS[t.name as CLVTier] }}
                  ></span>
                  <span className="text-slate-600">{t.name}</span>
                </div>
                <span className="font-bold text-slate-800">
                  {t.value.toLocaleString('en-IN')} ({t.pct}%)
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* City-wise Average CLV (8 cols) */}
        <div className="lg:col-span-8 rounded-3xl border border-white/80 bg-white/70 p-5 backdrop-blur-xl shadow-xs">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-amber-600" />
              <div>
                <h2 className="text-sm font-bold text-slate-800">Average CLV by Metropolitan Region</h2>
                <p className="text-[11px] text-slate-500">Comparison across primary Indian cities (in ₹ INR)</p>
              </div>
            </div>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={cityCLVData} margin={{ top: 10, right: 10, left: 10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                <XAxis dataKey="city" stroke="#64748b" tick={{ fontSize: 11 }} />
                <YAxis stroke="#64748b" tick={{ fontSize: 11 }} />
                <Tooltip
                  formatter={(value: any) => [`₹${Number(value).toLocaleString('en-IN')}`, 'Average CLV']}
                  contentStyle={{ backgroundColor: 'rgba(255, 255, 255, 0.95)', borderColor: '#e2e8f0', borderRadius: '12px', fontSize: '12px', color: '#1e293b', boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.08)' }}
                />
                <Bar dataKey="avgCLV" name="Average CLV" fill="#f59e0b" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Customer CLV Interactive Table */}
      <div className="rounded-3xl border border-white/80 bg-white/70 p-5 backdrop-blur-xl shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
          <div>
            <h2 className="text-sm font-bold text-slate-800">Customer CLV Ranking & Tiers</h2>
            <p className="text-[11px] text-slate-500">
              Showing {sortedCustomers.length} filtered customer records
            </p>
          </div>

          {/* Filters */}
          <div className="flex flex-wrap items-center gap-2">
            <input
              type="text"
              placeholder="Filter customer or ID..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="rounded-xl border border-slate-200 bg-white/90 px-3 py-1.5 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-indigo-500 shadow-xs"
            />

            <select
              value={filterTier}
              onChange={(e) => setFilterTier(e.target.value)}
              className="rounded-xl border border-slate-200 bg-white/90 px-2.5 py-1.5 text-xs text-slate-700 focus:outline-none shadow-xs"
            >
              <option value="All">All Tiers</option>
              <option value="VIP">VIP</option>
              <option value="High Value">High Value</option>
              <option value="Medium Value">Medium Value</option>
              <option value="Low Value">Low Value</option>
            </select>

            <select
              value={filterSegment}
              onChange={(e) => setFilterSegment(e.target.value)}
              className="rounded-xl border border-slate-200 bg-white/90 px-2.5 py-1.5 text-xs text-slate-700 focus:outline-none shadow-xs"
            >
              <option value="All">All Segments</option>
              <option value="Champions">Champions</option>
              <option value="Loyal Customers">Loyal Customers</option>
              <option value="Potential Loyalists">Potential Loyalists</option>
              <option value="At Risk">At Risk</option>
              <option value="Lost Customers">Lost Customers</option>
            </select>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-100 text-slate-400">
                <th className="pb-3 font-semibold">Customer</th>
                <th className="pb-3 font-semibold">City & State</th>
                <th 
                  onClick={() => {
                    if (sortField === 'orders') setSortAsc(!sortAsc);
                    else { setSortField('orders'); setSortAsc(false); }
                  }}
                  className="pb-3 font-semibold text-right cursor-pointer hover:text-slate-800"
                >
                  <div className="flex items-center justify-end gap-1">
                    Orders <ArrowUpDown className="h-3 w-3" />
                  </div>
                </th>
                <th 
                  onClick={() => {
                    if (sortField === 'spending') setSortAsc(!sortAsc);
                    else { setSortField('spending'); setSortAsc(false); }
                  }}
                  className="pb-3 font-semibold text-right cursor-pointer hover:text-slate-800"
                >
                  <div className="flex items-center justify-end gap-1">
                    Spending (₹) <ArrowUpDown className="h-3 w-3" />
                  </div>
                </th>
                <th 
                  onClick={() => {
                    if (sortField === 'clv') setSortAsc(!sortAsc);
                    else { setSortField('clv'); setSortAsc(false); }
                  }}
                  className="pb-3 font-semibold text-right cursor-pointer hover:text-amber-800 text-amber-700"
                >
                  <div className="flex items-center justify-end gap-1">
                    Predicted CLV (₹) <ArrowUpDown className="h-3 w-3" />
                  </div>
                </th>
                <th className="pb-3 font-semibold text-center">Tier</th>
                <th className="pb-3 font-semibold text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {sortedCustomers.slice(0, 25).map((c) => (
                <tr key={c.id} className="hover:bg-slate-50/60 transition-colors">
                  <td className="py-3">
                    <div className="flex items-center gap-2">
                      <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-indigo-50 font-bold text-xs text-indigo-700">
                        {c.name.charAt(0)}
                      </div>
                      <div>
                        <div className="font-semibold text-slate-800">{c.name}</div>
                        <div className="font-mono text-[10px] text-slate-400">{c.id}</div>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 text-slate-500">
                    {c.city}, {c.state}
                  </td>
                  <td className="py-3 text-right font-medium">{c.totalOrders}</td>
                  <td className="py-3 text-right font-medium">
                    ₹{c.totalSpending.toLocaleString('en-IN')}
                  </td>
                  <td className="py-3 text-right font-bold text-amber-800">
                    ₹{c.clv.toLocaleString('en-IN')}
                  </td>
                  <td className="py-3 text-center">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${
                      c.clvTier === 'VIP' ? 'bg-amber-50 text-amber-800 border-amber-200' :
                      c.clvTier === 'High Value' ? 'bg-purple-50 text-purple-800 border-purple-200' :
                      c.clvTier === 'Medium Value' ? 'bg-blue-50 text-blue-800 border-blue-200' :
                      'bg-slate-100 text-slate-600 border-slate-200'
                    }`}>
                      {c.clvTier}
                    </span>
                  </td>
                  <td className="py-3 text-right">
                    <button
                      onClick={() => {
                        onSelectCustomer(c);
                        onNavigate('customer_360');
                      }}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:text-indigo-700"
                    >
                      360° Profile <ChevronRight className="h-3 w-3" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
