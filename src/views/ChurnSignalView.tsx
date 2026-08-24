import React, { useState } from 'react';
import { Customer, ActiveTab, ChurnRiskLevel } from '../types';
import {
  AlertTriangle,
  ShieldAlert,
  Clock,
  TrendingDown,
  Info,
  CheckCircle2,
  ChevronRight,
  Filter,
  Send,
  Sliders,
  UserCheck,
  Search,
  Sparkles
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

interface ChurnSignalViewProps {
  customers: Customer[];
  selectedCustomer: Customer;
  onSelectCustomer: (customer: Customer) => void;
  onNavigate: (tab: ActiveTab) => void;
}

const CHURN_PALETTE: Record<ChurnRiskLevel, string> = {
  'Low Risk': '#10b981',
  'Medium Risk': '#f59e0b',
  'High Risk': '#f97316',
  'Critical Risk': '#ef4444'
};

export const ChurnSignalView: React.FC<ChurnSignalViewProps> = ({
  customers,
  selectedCustomer,
  onSelectCustomer,
  onNavigate
}) => {
  const [filterRisk, setFilterRisk] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [inspectedCustomer, setInspectedCustomer] = useState<Customer>(selectedCustomer);

  const totalCount = customers.length;
  const criticalRiskCustomers = customers.filter(c => c.churnRisk === 'Critical Risk');
  const highRiskCustomers = customers.filter(c => c.churnRisk === 'High Risk');
  const allHighRisk = [...criticalRiskCustomers, ...highRiskCustomers];

  const avgChurnProb = Math.round(
    (customers.reduce((sum, c) => sum + c.churnProbability, 0) / Math.max(1, totalCount)) * 100
  );

  // Total CLV value at risk
  const revenueAtRisk = allHighRisk.reduce((sum, c) => sum + c.clv, 0);

  // Churn Pie Data
  const churnRiskCounts = {
    'Low Risk (0-30%)': customers.filter(c => c.churnRisk === 'Low Risk').length,
    'Medium Risk (31-60%)': customers.filter(c => c.churnRisk === 'Medium Risk').length,
    'High Risk (61-80%)': customers.filter(c => c.churnRisk === 'High Risk').length,
    'Critical Risk (81-100%)': customers.filter(c => c.churnRisk === 'Critical Risk').length
  };

  const churnChartData = [
    { name: 'Low Risk', label: '0-30%', value: churnRiskCounts['Low Risk (0-30%)'], color: '#10b981' },
    { name: 'Medium Risk', label: '31-60%', value: churnRiskCounts['Medium Risk (31-60%)'], color: '#f59e0b' },
    { name: 'High Risk', label: '61-80%', value: churnRiskCounts['High Risk (61-80%)'], color: '#f97316' },
    { name: 'Critical Risk', label: '81-100%', value: churnRiskCounts['Critical Risk (81-100%)'], color: '#ef4444' }
  ];

  // Filtered list for table
  const filteredList = customers.filter((c) => {
    const matchRisk = filterRisk === 'All' || c.churnRisk === filterRisk;
    const matchSearch =
      !searchQuery ||
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.city.toLowerCase().includes(searchQuery.toLowerCase());
    return matchRisk && matchSearch;
  });

  return (
    <div className="space-y-6 pb-12 animate-in fade-in duration-200">
      {/* Module Title */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200/60 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="rounded-lg bg-rose-50 px-2.5 py-0.5 text-xs font-semibold text-rose-700 border border-rose-200">
              Module 3
            </span>
            <h1 className="font-display text-2xl font-bold text-slate-800">
              Customer Churn Signal & Early Warning System
            </h1>
          </div>
          <p className="text-xs text-slate-500 mt-1 font-normal">
            Machine-learning behavioral signal engine predicting customer dormancy, drop-off probability, and risk drivers.
          </p>
        </div>

        <button
          onClick={() => onNavigate('campaign')}
          className="flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-rose-600 to-red-600 px-4 py-2 text-xs font-bold text-white shadow-xs hover:from-rose-500 hover:to-red-500 transition-all"
        >
          <Send className="h-3.5 w-3.5" />
          Deploy Win-Back Campaigns
        </button>
      </div>

      {/* Model explanation banner */}
      <div className="rounded-3xl border border-rose-200/80 bg-gradient-to-r from-rose-50/70 via-white/80 to-rose-50/50 p-5 shadow-xs backdrop-blur-xl">
        <div className="flex items-center gap-2 mb-1.5">
          <Info className="h-4 w-4 text-rose-600" />
          <h3 className="text-xs font-bold uppercase tracking-wider text-rose-800">
            Explainable Behavioral Churn Model Architecture
          </h3>
        </div>
        <p className="text-xs text-slate-600 leading-relaxed font-normal">
          The MarketMind Churn Model evaluates multidimensional customer behavioral indicators including <strong>Purchase Recency (Days Elapsed)</strong>, <strong>Frequency Decay Velocity</strong>, <strong>Return & Grievance Rates</strong>, and <strong>Order Basket Variance</strong> to compute a calibrated churn probability between 0% and 100%.
        </p>
      </div>

      {/* Churn KPI Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="rounded-2xl border border-rose-200 bg-rose-50/70 p-4 shadow-xs backdrop-blur-lg">
          <div className="text-xs font-semibold text-rose-800">Critical Risk Cohort</div>
          <div className="text-2xl font-bold text-rose-700 mt-1">
            {criticalRiskCustomers.length.toLocaleString('en-IN')}
          </div>
          <div className="text-[11px] text-rose-600 mt-0.5">81% – 100% Churn Probability</div>
        </div>

        <div className="rounded-2xl border border-white/80 bg-white/70 p-4 shadow-xs backdrop-blur-lg">
          <div className="text-xs text-slate-500 font-medium">Total High-Risk Customers</div>
          <div className="text-2xl font-bold text-orange-600 mt-1">
            {allHighRisk.length.toLocaleString('en-IN')}
          </div>
          <div className="text-[11px] text-slate-400 mt-0.5">
            {Math.round((allHighRisk.length / Math.max(1, totalCount)) * 100)}% of customer base
          </div>
        </div>

        <div className="rounded-2xl border border-white/80 bg-white/70 p-4 shadow-xs backdrop-blur-lg">
          <div className="text-xs text-slate-500 font-medium">Average Churn Probability</div>
          <div className="text-2xl font-bold text-amber-700 mt-1">
            {avgChurnProb}%
          </div>
          <div className="text-[11px] text-slate-400 mt-0.5">Fleet-wide mean</div>
        </div>

        <div className="rounded-2xl border border-amber-200 bg-amber-50/80 p-4 shadow-xs backdrop-blur-lg">
          <div className="text-xs text-amber-800 font-semibold">Total Revenue at Risk</div>
          <div className="text-2xl font-bold text-amber-900 mt-1">
            ₹{(revenueAtRisk / 10000000).toFixed(2)} Cr
          </div>
          <div className="text-[11px] text-amber-700 mt-0.5">CLV equity of at-risk cohort</div>
        </div>
      </div>

      {/* Deep-Dive Explainable Churn Inspector for a Selected Customer */}
      <div className="rounded-3xl border border-white/80 bg-white/70 p-6 shadow-xs backdrop-blur-xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-100">
          <div>
            <div className="flex items-center gap-2">
              <ShieldAlert className="h-5 w-5 text-rose-600" />
              <h2 className="text-base font-bold text-slate-800">
                Explainable Churn Signal Inspector
              </h2>
            </div>
            <p className="text-xs text-slate-500 mt-0.5 font-normal">
              Detailed behavioral diagnostics and why this specific customer is showing a churn signal.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-500">Inspecting:</span>
            <span className="font-bold text-slate-800 text-xs px-2.5 py-1 rounded-lg bg-white/90 border border-slate-200 shadow-2xs">
              {inspectedCustomer.name} ({inspectedCustomer.id})
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-6">
          {/* Left: Churn Gauge & Customer snapshot (4 cols) */}
          <div className="lg:col-span-4 rounded-2xl border border-slate-100 bg-white/80 p-5 flex flex-col justify-between shadow-xs">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-semibold text-slate-500">Churn Probability</span>
                <span className={`text-xs font-bold px-2 py-0.5 rounded-full border ${
                  inspectedCustomer.churnRisk === 'Critical Risk' ? 'bg-rose-50 text-rose-700 border-rose-200' :
                  inspectedCustomer.churnRisk === 'High Risk' ? 'bg-orange-50 text-orange-700 border-orange-200' :
                  'bg-emerald-50 text-emerald-700 border-emerald-200'
                }`}>
                  {inspectedCustomer.churnRisk}
                </span>
              </div>

              {/* Visual Meter */}
              <div className="text-center py-4">
                <div className="font-display text-5xl font-black text-rose-600 tracking-tight">
                  {Math.round(inspectedCustomer.churnProbability * 100)}%
                </div>
                <div className="text-xs font-medium text-slate-500 mt-1">
                  Estimated Probability of Inactivity
                </div>
              </div>

              {/* Progress Bar */}
              <div className="h-3 w-full rounded-full bg-slate-100 overflow-hidden mb-4">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500"
                  style={{ width: `${Math.round(inspectedCustomer.churnProbability * 100)}%` }}
                ></div>
              </div>

              <div className="space-y-1.5 text-xs text-slate-600 border-t border-slate-100 pt-3">
                <div className="flex justify-between">
                  <span className="text-slate-400">City:</span>
                  <span className="font-semibold text-slate-800">{inspectedCustomer.city}, {inspectedCustomer.state}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Predicted CLV:</span>
                  <span className="font-semibold text-amber-700">₹{inspectedCustomer.clv.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Last Purchase:</span>
                  <span className="font-semibold text-slate-800">{inspectedCustomer.daysSinceLastPurchase} days ago</span>
                </div>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-100">
              <button
                onClick={() => {
                  onSelectCustomer(inspectedCustomer);
                  onNavigate('customer_360');
                }}
                className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-indigo-600 py-2.5 text-xs font-bold text-white hover:bg-indigo-700 transition-colors shadow-xs"
              >
                <UserCheck className="h-3.5 w-3.5" />
                View Full 360° Profile
              </button>
            </div>
          </div>

          {/* Right: Why is this customer at risk? Behavioral Factors (8 cols) */}
          <div className="lg:col-span-8 space-y-4">
            <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-4 shadow-xs">
              <h3 className="text-xs font-bold uppercase tracking-wider text-amber-800 mb-2 flex items-center gap-1.5">
                <AlertTriangle className="h-4 w-4 text-amber-600" />
                Why is {inspectedCustomer.name} at risk?
              </h3>
              <div className="space-y-2.5 mt-3">
                {inspectedCustomer.riskFactors.map((factor, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-xs text-slate-700 bg-white/90 p-2.5 rounded-xl border border-amber-100 shadow-2xs">
                    <span className="h-2 w-2 rounded-full bg-rose-500 mt-1 flex-shrink-0"></span>
                    <span>{factor}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Recommended Winback Action */}
            <div className="rounded-2xl border border-indigo-100 bg-gradient-to-r from-indigo-50/80 via-white/90 to-purple-50/50 p-4 shadow-xs">
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-xs font-bold text-indigo-900">
                  Recommended Retention Action
                </span>
                <span className="text-[10px] font-bold text-amber-800 bg-amber-50 px-2 py-0.5 rounded-full border border-amber-200">
                  Priority: {inspectedCustomer.campaignPriority}/100
                </span>
              </div>
              <div className="text-sm font-bold text-slate-800 mb-1">
                Campaign: {inspectedCustomer.recommendedCampaign}
              </div>
              <p className="text-xs text-slate-600 mb-3">
                <strong className="text-slate-800">Suggested Offer:</strong> {inspectedCustomer.suggestedOffer}
              </p>
              <button
                onClick={() => onNavigate('campaign')}
                className="flex items-center gap-1 text-xs font-bold text-indigo-600 hover:text-indigo-700"
              >
                Open in Campaign Engine <ChevronRight className="h-3 w-3" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Churn Risk Distribution & Customer Table */}
      <div className="rounded-3xl border border-white/80 bg-white/70 p-5 backdrop-blur-xl shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
          <div>
            <h2 className="text-sm font-bold text-slate-800">Customer Churn Signal Registry</h2>
            <p className="text-[11px] text-slate-500">
              Showing {filteredList.length} filtered customer risk records
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <input
              type="text"
              placeholder="Search customer..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="rounded-xl border border-slate-200 bg-white/90 px-3 py-1.5 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-indigo-500 shadow-xs"
            />

            {['All', 'Critical Risk', 'High Risk', 'Medium Risk', 'Low Risk'].map((r) => (
              <button
                key={r}
                onClick={() => setFilterRisk(r)}
                className={`rounded-xl px-2.5 py-1 text-xs font-semibold transition-colors shadow-2xs ${
                  filterRisk === r
                    ? 'bg-rose-600 text-white'
                    : 'bg-white/80 border border-slate-200 text-slate-600 hover:bg-white'
                }`}
              >
                {r}
              </button>
            ))}
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-100 text-slate-400">
                <th className="pb-3 font-semibold">Customer</th>
                <th className="pb-3 font-semibold">City</th>
                <th className="pb-3 font-semibold">Last Purchase</th>
                <th className="pb-3 font-semibold text-right">Orders/Yr</th>
                <th className="pb-3 font-semibold text-right">CLV (₹)</th>
                <th className="pb-3 font-semibold text-center">Churn Probability</th>
                <th className="pb-3 font-semibold text-center">Risk Level</th>
                <th className="pb-3 font-semibold text-right">Inspect</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {filteredList.slice(0, 25).map((c) => (
                <tr key={c.id} className="hover:bg-slate-50/60 transition-colors">
                  <td className="py-3">
                    <div className="font-semibold text-slate-800">{c.name}</div>
                    <div className="font-mono text-[10px] text-slate-400">{c.id}</div>
                  </td>
                  <td className="py-3 text-slate-500">{c.city}</td>
                  <td className="py-3">
                    <span className="font-medium text-slate-800">{c.daysSinceLastPurchase} days</span>
                    <span className="text-[10px] text-slate-400 block">{c.lastPurchaseDate}</span>
                  </td>
                  <td className="py-3 text-right font-medium">{c.purchaseFrequency}</td>
                  <td className="py-3 text-right font-bold text-amber-700">
                    ₹{c.clv.toLocaleString('en-IN')}
                  </td>
                  <td className="py-3 text-center">
                    <div className="font-bold text-slate-800">
                      {Math.round(c.churnProbability * 100)}%
                    </div>
                  </td>
                  <td className="py-3 text-center">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${
                      c.churnRisk === 'Critical Risk' ? 'bg-rose-50 text-rose-700 border-rose-200' :
                      c.churnRisk === 'High Risk' ? 'bg-orange-50 text-orange-700 border-orange-200' :
                      c.churnRisk === 'Medium Risk' ? 'bg-amber-50 text-amber-700 border-amber-200' :
                      'bg-emerald-50 text-emerald-700 border-emerald-200'
                    }`}>
                      {c.churnRisk}
                    </span>
                  </td>
                  <td className="py-3 text-right">
                    <button
                      onClick={() => setInspectedCustomer(c)}
                      className="rounded-lg bg-indigo-50 border border-indigo-200/60 px-2.5 py-1 text-[11px] font-semibold text-indigo-700 hover:bg-indigo-600 hover:text-white transition-colors"
                    >
                      Diagnose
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
