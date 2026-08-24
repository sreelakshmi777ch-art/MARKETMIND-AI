import React, { useState } from 'react';
import { Customer, ActiveTab } from '../types';
import {
  User,
  MapPin,
  Mail,
  Phone,
  Calendar,
  IndianRupee,
  ShoppingBag,
  TrendingUp,
  AlertTriangle,
  Send,
  Sparkles,
  CheckCircle2,
  Clock,
  Tag,
  Sliders,
  ChevronRight,
  Filter,
  Layers
} from 'lucide-react';
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from 'recharts';

interface Customer360ViewProps {
  customers: Customer[];
  selectedCustomer: Customer;
  onSelectCustomer: (customer: Customer) => void;
  onNavigate: (tab: ActiveTab) => void;
}

export const Customer360View: React.FC<Customer360ViewProps> = ({
  customers,
  selectedCustomer,
  onSelectCustomer,
  onNavigate
}) => {
  const [filterSegment, setFilterSegment] = useState<string>('All');
  const [filterCity, setFilterCity] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Filtered customer list for the left sidebar selector
  const filteredCustomers = customers.filter(c => {
    const matchesSegment = filterSegment === 'All' || c.segment === filterSegment || (filterSegment === 'VIP' && c.clvTier === 'VIP') || (filterSegment === 'HighRisk' && (c.churnRisk === 'High Risk' || c.churnRisk === 'Critical Risk'));
    const matchesCity = filterCity === 'All' || c.city === filterCity;
    const matchesSearch = !searchQuery || 
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
      c.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.city.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSegment && matchesCity && matchesSearch;
  });

  const cust = selectedCustomer;

  const segmentBadgeColor: Record<string, string> = {
    'Champions': 'bg-indigo-50 text-indigo-700 border-indigo-200',
    'Loyal Customers': 'bg-blue-50 text-blue-700 border-blue-200',
    'Potential Loyalists': 'bg-cyan-50 text-cyan-700 border-cyan-200',
    'At Risk': 'bg-amber-50 text-amber-800 border-amber-200',
    'Lost Customers': 'bg-red-50 text-red-700 border-red-200'
  };

  const riskBadgeColor: Record<string, string> = {
    'Low Risk': 'bg-emerald-50 text-emerald-700 border-emerald-200',
    'Medium Risk': 'bg-amber-50 text-amber-700 border-amber-200',
    'High Risk': 'bg-orange-50 text-orange-700 border-orange-200',
    'Critical Risk': 'bg-red-50 text-red-700 border-red-200'
  };

  return (
    <div className="space-y-6 pb-12 animate-in fade-in duration-200">
      {/* Module Title */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200/60 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="rounded-lg bg-indigo-50 px-2.5 py-0.5 text-xs font-semibold text-indigo-700 border border-indigo-100">
              Module 1
            </span>
            <h1 className="font-display text-2xl font-bold text-slate-800">
              Customer 360° Profile
            </h1>
          </div>
          <p className="text-xs text-slate-500 mt-1 font-normal">
            Complete omnichannel intelligence, behavioral history, and personalized signals for Indian consumer profiles.
          </p>
        </div>

        {/* Action button */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => onNavigate('simulator')}
            className="flex items-center gap-1.5 rounded-xl border border-indigo-200 bg-indigo-50 px-3.5 py-2 text-xs font-semibold text-indigo-700 hover:bg-indigo-100 transition-colors shadow-xs"
          >
            <Sliders className="h-3.5 w-3.5 text-indigo-600" />
            Simulate Campaign for {cust.name.split(' ')[0]}
          </button>
        </div>
      </div>

      {/* Main Grid: Customer Selector Sidebar (3 cols) + 360 Profile Area (9 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Customer Selection & Quick Search */}
        <div className="lg:col-span-4 space-y-4">
          <div className="rounded-3xl border border-white/80 bg-white/70 p-4 backdrop-blur-xl shadow-xs">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
                <Filter className="h-3.5 w-3.5 text-indigo-600" /> Select Customer
              </h2>
              <span className="text-[11px] text-slate-500">
                {filteredCustomers.length} of {customers.length}
              </span>
            </div>

            {/* Search Input */}
            <input
              type="text"
              placeholder="Search name, ID, or city..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-white/90 px-3 py-2 text-xs text-slate-800 placeholder-slate-400 focus:border-indigo-500 focus:outline-none mb-3 shadow-xs"
            />

            {/* Quick Segment Filter Chips */}
            <div className="flex flex-wrap gap-1.5 mb-3">
              {['All', 'VIP', 'HighRisk', 'Champions', 'Loyal Customers'].map((f) => (
                <button
                  key={f}
                  onClick={() => setFilterSegment(f)}
                  className={`rounded-lg px-2.5 py-1 text-[10px] font-semibold transition-colors ${
                    filterSegment === f
                      ? 'bg-indigo-600 text-white shadow-xs'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {f === 'HighRisk' ? 'High Risk' : f}
                </button>
              ))}
            </div>

            {/* Scrollable list of matching customers */}
            <div className="max-h-[520px] overflow-y-auto space-y-1.5 pr-1">
              {filteredCustomers.slice(0, 30).map((c) => {
                const isSelected = c.id === cust.id;
                return (
                  <button
                    key={c.id}
                    onClick={() => onSelectCustomer(c)}
                    className={`flex w-full items-center justify-between rounded-xl p-2.5 text-left transition-all ${
                      isSelected
                        ? 'border border-indigo-300 bg-indigo-50/90 text-slate-900 shadow-xs'
                        : 'border border-white/60 bg-white/60 text-slate-700 hover:bg-white'
                    }`}
                  >
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs font-bold text-slate-800">{c.name}</span>
                        <span className="text-[10px] font-mono text-slate-400">({c.id})</span>
                      </div>
                      <div className="text-[11px] text-slate-500">
                        {c.city} • ₹{c.totalSpending.toLocaleString('en-IN')}
                      </div>
                    </div>
                    <div className="text-right">
                      <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-md border ${riskBadgeColor[c.churnRisk]}`}>
                        {Math.round(c.churnProbability * 100)}%
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right: Detailed Customer 360° Profile Card & Visualizations */}
        <div className="lg:col-span-8 space-y-6">
          {/* Main 360 Header Profile Card */}
          <div className="rounded-3xl border border-white/80 bg-white/75 p-6 shadow-[0_8px_32px_0_rgba(31,38,135,0.06)] backdrop-blur-xl relative overflow-hidden">
            {/* Background ambient gradient */}
            <div className="absolute top-0 right-0 h-48 w-48 bg-indigo-100/60 rounded-full blur-3xl pointer-events-none"></div>

            <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
              <div className="flex items-start gap-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-600 text-xl font-bold text-white shadow-md shadow-indigo-600/30">
                  {cust.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <h2 className="font-display text-2xl font-bold text-slate-800">
                      {cust.name}
                    </h2>
                    <span className="rounded-lg bg-indigo-50 px-2 py-0.5 text-xs font-mono font-bold text-indigo-700 border border-indigo-200">
                      {cust.id}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500 font-medium">
                    <span className="flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5 text-slate-400" />
                      {cust.city}, {cust.state} ({cust.pinCode})
                    </span>
                    <span className="flex items-center gap-1">
                      <User className="h-3.5 w-3.5 text-slate-400" />
                      {cust.age} yrs • {cust.gender}
                    </span>
                    <span className="flex items-center gap-1">
                      <Mail className="h-3.5 w-3.5 text-slate-400" />
                      {cust.email}
                    </span>
                    <span className="flex items-center gap-1">
                      <Phone className="h-3.5 w-3.5 text-slate-400" />
                      {cust.phone}
                    </span>
                  </div>

                  {/* Segment and Tier Badges */}
                  <div className="flex flex-wrap items-center gap-2 mt-3">
                    <span className={`text-xs font-semibold px-2.5 py-1 rounded-lg border ${segmentBadgeColor[cust.segment]}`}>
                      Segment: {cust.segment}
                    </span>
                    <span className="text-xs font-semibold px-2.5 py-1 rounded-lg border bg-amber-50 text-amber-800 border-amber-200">
                      Tier: {cust.clvTier}
                    </span>
                    <span className={`text-xs font-semibold px-2.5 py-1 rounded-lg border ${riskBadgeColor[cust.churnRisk]}`}>
                      Churn: {cust.churnRisk} ({Math.round(cust.churnProbability * 100)}%)
                    </span>
                  </div>
                </div>
              </div>

              {/* CLV highlight pill */}
              <div className="rounded-2xl border border-amber-200 bg-amber-50/80 p-3 text-right">
                <span className="text-[10px] font-bold uppercase tracking-wider text-amber-700">
                  Predicted CLV
                </span>
                <div className="font-display text-2xl font-black text-amber-800">
                  ₹{cust.clv.toLocaleString('en-IN')}
                </div>
                <span className="text-[11px] text-slate-500 font-medium">
                  Total Spent: ₹{cust.totalSpending.toLocaleString('en-IN')}
                </span>
              </div>
            </div>

            {/* Core Metrics Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6 pt-5 border-t border-slate-100">
              <div className="rounded-2xl bg-slate-50 p-3 border border-slate-100">
                <div className="text-[11px] text-slate-500 font-medium">Total Orders</div>
                <div className="text-lg font-bold text-slate-800">{cust.totalOrders}</div>
                <div className="text-[10px] text-slate-400">{cust.purchaseFrequency} orders/yr</div>
              </div>

              <div className="rounded-2xl bg-slate-50 p-3 border border-slate-100">
                <div className="text-[11px] text-slate-500 font-medium">Average Order Value</div>
                <div className="text-lg font-bold text-emerald-700">₹{cust.avgOrderValue.toLocaleString('en-IN')}</div>
                <div className="text-[10px] text-slate-400">Per transaction</div>
              </div>

              <div className="rounded-2xl bg-slate-50 p-3 border border-slate-100">
                <div className="text-[11px] text-slate-500 font-medium">Last Purchase Date</div>
                <div className="text-sm font-bold text-slate-800 mt-1">{cust.lastPurchaseDate}</div>
                <div className="text-[10px] text-amber-700 font-semibold">{cust.daysSinceLastPurchase} days ago</div>
              </div>

              <div className="rounded-2xl bg-slate-50 p-3 border border-slate-100">
                <div className="text-[11px] text-slate-500 font-medium">Favorite Category</div>
                <div className="text-xs font-bold text-indigo-700 truncate mt-1">{cust.favoriteCategory}</div>
                <div className="text-[10px] text-slate-400">Primary Affinity</div>
              </div>
            </div>
          </div>

          {/* Dynamic AI Customer Intelligence Summary (Mandatory dynamic summary) */}
          <div className="rounded-3xl border border-indigo-100 bg-gradient-to-r from-indigo-50/90 via-white/80 to-purple-50/70 p-5 shadow-xs backdrop-blur-xl">
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="h-4 w-4 text-indigo-600" />
              <h3 className="text-xs font-bold uppercase tracking-wider text-indigo-800">
                AI Customer Intelligence Summary
              </h3>
            </div>
            <blockquote className="text-sm leading-relaxed text-slate-700 italic border-l-2 border-indigo-500 pl-3">
              &quot;{cust.aiSummary}&quot;
            </blockquote>
          </div>

          {/* Customer Behavioral Timeline & Spend Trends */}
          <div className="rounded-3xl border border-white/80 bg-white/70 p-5 backdrop-blur-xl shadow-xs">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-sm font-bold text-slate-800">Purchase Activity & Monthly Spending Timeline</h3>
                <p className="text-[11px] text-slate-500">
                  Historical order cadence (Jan → Aug 2026) in INR ₹
                </p>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <span className="h-2 w-2 rounded-full bg-indigo-600"></span>
                <span>Monthly Spending</span>
              </div>
            </div>

            {/* Monthly Spend Chart */}
            <div className="h-48 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={cust.monthlyActivity} margin={{ top: 10, right: 10, left: -15, bottom: 0 }}>
                  <defs>
                    <linearGradient id="spendGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                  <XAxis dataKey="month" stroke="#64748b" tick={{ fontSize: 11 }} />
                  <YAxis stroke="#64748b" tick={{ fontSize: 11 }} />
                  <Tooltip
                    formatter={(value: any) => [`₹${Number(value).toLocaleString('en-IN')}`, 'Spending']}
                    contentStyle={{ backgroundColor: 'rgba(255, 255, 255, 0.95)', borderColor: '#e2e8f0', borderRadius: '12px', fontSize: '12px', color: '#1e293b', boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.08)' }}
                  />
                  <Area type="monotone" dataKey="spend" stroke="#6366f1" strokeWidth={2} fillOpacity={1} fill="url(#spendGradient)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            {/* Visual Timeline Chips (Jan -> Feb -> Mar -> Apr -> May -> Jun -> Jul -> Aug) */}
            <div className="mt-4 pt-3 border-t border-slate-100">
              <div className="text-[11px] font-semibold text-slate-500 mb-2">Order Activity Cadence:</div>
              <div className="grid grid-cols-8 gap-1.5 text-center">
                {cust.monthlyActivity.map((m) => (
                  <div
                    key={m.month}
                    className={`rounded-xl p-2 border ${
                      m.orders > 0
                        ? 'border-indigo-200 bg-indigo-50 text-indigo-800 font-semibold'
                        : 'border-slate-100 bg-slate-50 text-slate-400'
                    }`}
                  >
                    <div className="text-[10px] font-bold">{m.month}</div>
                    <div className="text-[11px] font-semibold">
                      {m.orders > 0 ? `${m.orders} ord` : '—'}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Churn Signal Factors & Recommended Action Banner */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Risk Factors Card */}
            <div className="rounded-3xl border border-white/80 bg-white/70 p-5 backdrop-blur-xl shadow-xs">
              <div className="flex items-center gap-2 mb-3">
                <AlertTriangle className="h-4 w-4 text-amber-600" />
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800">
                  Behavioral Churn Factors
                </h3>
              </div>
              <ul className="space-y-2 text-xs text-slate-600">
                {cust.riskFactors.map((factor, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-amber-500 mt-1.5 flex-shrink-0"></span>
                    <span>{factor}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Recommended Campaign Card */}
            <div className="rounded-3xl border border-indigo-100 bg-indigo-50/70 p-5 shadow-xs backdrop-blur-xl">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <Send className="h-4 w-4 text-indigo-600" />
                  <h3 className="text-xs font-bold uppercase tracking-wider text-indigo-900">
                    Recommended Action
                  </h3>
                </div>
                <span className="text-[10px] font-bold text-amber-800 bg-amber-100 px-2 py-0.5 rounded-md border border-amber-200">
                  Priority: {cust.campaignPriority}/100
                </span>
              </div>
              <div className="text-sm font-bold text-slate-900 mb-1">
                Campaign: {cust.recommendedCampaign}
              </div>
              <div className="text-xs text-slate-700 mb-3">
                <strong>Suggested Offer:</strong> {cust.suggestedOffer}
              </div>
              <button
                onClick={() => onNavigate('campaign')}
                className="flex items-center gap-1 text-xs font-bold text-indigo-600 hover:text-indigo-700"
              >
                Go to Campaign Engine <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {/* Recent Order History Table */}
          <div className="rounded-3xl border border-white/80 bg-white/70 p-5 backdrop-blur-xl shadow-xs">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-bold text-slate-800">Recent Transactions</h3>
              <span className="text-xs text-slate-500 font-medium">{cust.purchaseHistory.length} Recorded Orders</span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-100 text-slate-400">
                    <th className="pb-2 font-semibold">Order ID</th>
                    <th className="pb-2 font-semibold">Date</th>
                    <th className="pb-2 font-semibold">Category</th>
                    <th className="pb-2 font-semibold text-right">Amount (₹)</th>
                    <th className="pb-2 font-semibold">Payment Mode</th>
                    <th className="pb-2 font-semibold text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700">
                  {cust.purchaseHistory.map((order) => (
                    <tr key={order.orderId} className="hover:bg-slate-50/60">
                      <td className="py-2.5 font-mono text-indigo-600 font-medium">{order.orderId}</td>
                      <td className="py-2.5 text-slate-500">{order.date}</td>
                      <td className="py-2.5">{order.category}</td>
                      <td className="py-2.5 text-right font-semibold text-slate-800">
                        ₹{order.amount.toLocaleString('en-IN')}
                      </td>
                      <td className="py-2.5 text-slate-500">{order.paymentMethod}</td>
                      <td className="py-2.5 text-right">
                        <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold border ${
                          order.status === 'Delivered'
                            ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                            : 'bg-amber-50 text-amber-700 border-amber-200'
                        }`}>
                          {order.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
