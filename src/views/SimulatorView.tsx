import React, { useState, useMemo } from 'react';
import { Customer, SimulatorInputs, ActiveTab } from '../types';
import { runMarketingSimulation } from '../services/simulatorEngine';
import {
  Sliders,
  Sparkles,
  TrendingUp,
  IndianRupee,
  ShieldCheck,
  Zap,
  ArrowRight,
  RotateCcw,
  CheckCircle2,
  Users,
  Target,
  Percent,
  TrendingDown
} from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend
} from 'recharts';

interface SimulatorViewProps {
  customers: Customer[];
  onNavigate: (tab: ActiveTab) => void;
}

export const SimulatorView: React.FC<SimulatorViewProps> = ({
  customers,
  onNavigate
}) => {
  // Simulator input parameters
  const [inputs, setInputs] = useState<SimulatorInputs>({
    discountPct: 15, // 15%
    campaignReachPct: 50, // 50% of customer base
    conversionImprovementPct: 30, // 30%
    retentionImprovementPct: 20, // 20%
    costPerCustomer: 150 // ₹150 per reached customer
  });

  // Calculate live results
  const results = useMemo(() => {
    return runMarketingSimulation(customers, inputs);
  }, [customers, inputs]);

  // Preset scenarios
  const applyPreset = (presetName: string) => {
    if (presetName === 'festive') {
      setInputs({
        discountPct: 20,
        campaignReachPct: 75,
        conversionImprovementPct: 45,
        retentionImprovementPct: 30,
        costPerCustomer: 220
      });
    } else if (presetName === 'vip_winback') {
      setInputs({
        discountPct: 25,
        campaignReachPct: 25,
        conversionImprovementPct: 55,
        retentionImprovementPct: 40,
        costPerCustomer: 650
      });
    } else if (presetName === 'low_cost_whatsapp') {
      setInputs({
        discountPct: 10,
        campaignReachPct: 85,
        conversionImprovementPct: 22,
        retentionImprovementPct: 15,
        costPerCustomer: 25
      });
    } else if (presetName === 'aggressive') {
      setInputs({
        discountPct: 35,
        campaignReachPct: 90,
        conversionImprovementPct: 65,
        retentionImprovementPct: 35,
        costPerCustomer: 380
      });
    }
  };

  // Comparative charts data
  const revenueCompareData = [
    {
      metric: 'Gross Revenue (₹ Lakhs)',
      'Current Baseline': Math.round((results.beforeRevenue / 100000) * 10) / 10,
      'Post-Simulation': Math.round((results.afterRevenue / 100000) * 10) / 10
    },
    {
      metric: 'Average CLV (₹)',
      'Current Baseline': Math.round(results.beforeAvgCLV),
      'Post-Simulation': Math.round(results.afterAvgCLV)
    }
  ];

  const churnCompareData = [
    {
      metric: 'At-Risk Customer Cohort',
      'Before Campaign': results.beforeCustomersAtRisk,
      'After Campaign': results.afterCustomersAtRisk
    }
  ];

  const financialBreakdownData = [
    {
      category: 'Campaign Cost',
      amount: Math.round(results.campaignCost / 1000) // ₹ in thousands
    },
    {
      category: 'Incremental Revenue',
      amount: Math.round(results.incrementalRevenue / 1000)
    },
    {
      category: 'Net Profit Gain',
      amount: Math.round(results.netProfit / 1000)
    }
  ];

  return (
    <div className="space-y-6 pb-12 animate-in fade-in duration-200">
      {/* Module Title */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200/60 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="rounded-lg bg-indigo-50 px-2.5 py-0.5 text-xs font-semibold text-indigo-700 border border-indigo-200">
              Module 5
            </span>
            <h1 className="font-display text-2xl font-bold text-slate-800">
              What-If Marketing Simulator
            </h1>
          </div>
          <p className="text-xs text-slate-500 mt-1 font-normal">
            Dynamic scenario modeling and ROI forecasting engine. Adjust assumptions to project revenue lift and churn prevention.
          </p>
        </div>

        {/* Preset scenario buttons */}
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-xs text-slate-500 mr-1 font-medium">Presets:</span>
          <button
            onClick={() => applyPreset('festive')}
            className="rounded-xl border border-white/80 bg-white/80 px-2.5 py-1 text-[11px] font-semibold text-indigo-700 hover:bg-white transition-colors shadow-2xs"
          >
            Festive Push
          </button>
          <button
            onClick={() => applyPreset('vip_winback')}
            className="rounded-xl border border-white/80 bg-white/80 px-2.5 py-1 text-[11px] font-semibold text-amber-800 hover:bg-white transition-colors shadow-2xs"
          >
            VIP Win-Back
          </button>
          <button
            onClick={() => applyPreset('low_cost_whatsapp')}
            className="rounded-xl border border-white/80 bg-white/80 px-2.5 py-1 text-[11px] font-semibold text-emerald-800 hover:bg-white transition-colors shadow-2xs"
          >
            WhatsApp Low-Cost
          </button>
          <button
            onClick={() => applyPreset('aggressive')}
            className="rounded-xl border border-white/80 bg-white/80 px-2.5 py-1 text-[11px] font-semibold text-rose-700 hover:bg-white transition-colors shadow-2xs"
          >
            Aggressive Growth
          </button>
        </div>
      </div>

      {/* Hero Card: PROJECTED MARKETING IMPACT (Instant Live Reactivity) */}
      <div className="rounded-3xl border border-indigo-200/80 bg-gradient-to-r from-indigo-50/90 via-white/85 to-purple-50/70 p-6 shadow-xs backdrop-blur-xl relative overflow-hidden">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-xs">
              <Zap className="h-4 w-4" />
            </div>
            <div>
              <h2 className="font-display text-lg font-bold text-slate-800 tracking-tight">
                Projected Marketing Impact
              </h2>
              <p className="text-xs text-slate-500 font-normal">
                Live simulation based on {customers.length.toLocaleString('en-IN')} Indian customer behavioral records
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className={`px-3 py-1 rounded-full text-xs font-bold border ${
              results.roiPct >= 100
                ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                : results.roiPct >= 0
                ? 'bg-amber-50 text-amber-800 border-amber-200'
                : 'bg-rose-50 text-rose-700 border-rose-200'
            }`}>
              Estimated ROI: {results.roiPct}%
            </span>
          </div>
        </div>

        {/* 4 Big Numbers */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-4 pt-4 border-t border-slate-100">
          <div className="rounded-2xl bg-white/90 p-4 border border-slate-100 shadow-xs">
            <span className="text-xs text-slate-500 font-medium">Estimated Incremental Revenue</span>
            <div className="font-display text-2xl md:text-3xl font-extrabold text-emerald-700 mt-1">
              +₹{results.incrementalRevenue.toLocaleString('en-IN')}
            </div>
            <div className="text-[11px] text-emerald-700 mt-1 font-medium">
              +{results.clvLiftPct}% Total Revenue Lift
            </div>
          </div>

          <div className="rounded-2xl bg-white/90 p-4 border border-slate-100 shadow-xs">
            <span className="text-xs text-slate-500 font-medium">Total Campaign Budget</span>
            <div className="font-display text-2xl md:text-3xl font-extrabold text-amber-700 mt-1">
              ₹{results.campaignCost.toLocaleString('en-IN')}
            </div>
            <div className="text-[11px] text-slate-400 mt-1">
              ₹{inputs.costPerCustomer}/customer + discounts
            </div>
          </div>

          <div className="rounded-2xl bg-white/90 p-4 border border-slate-100 shadow-xs">
            <span className="text-xs text-slate-500 font-medium">Net Profit Generated</span>
            <div className={`font-display text-2xl md:text-3xl font-extrabold mt-1 ${
              results.netProfit >= 0 ? 'text-indigo-700' : 'text-rose-700'
            }`}>
              {results.netProfit >= 0 ? '+' : ''}₹{results.netProfit.toLocaleString('en-IN')}
            </div>
            <div className="text-[11px] text-slate-400 mt-1">
              Post-campaign net surplus
            </div>
          </div>

          <div className="rounded-2xl bg-white/90 p-4 border border-slate-100 shadow-xs">
            <span className="text-xs text-slate-500 font-medium">Expected Customers Retained</span>
            <div className="font-display text-2xl md:text-3xl font-extrabold text-slate-800 mt-1">
              {results.retainedCustomersCount.toLocaleString('en-IN')}
            </div>
            <div className="text-[11px] text-emerald-700 mt-1 font-medium">
              {results.churnReductionPct}% Churn Reduction
            </div>
          </div>
        </div>
      </div>

      {/* Main Simulation Layout: Left Controls (5 cols) + Right Before vs After Visualizations (7 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Interactive Sliders & Inputs */}
        <div className="lg:col-span-5 rounded-3xl border border-white/80 bg-white/70 p-5 space-y-5 backdrop-blur-xl shadow-xs">
          <div className="flex items-center justify-between pb-2 border-b border-slate-100">
            <h2 className="text-sm font-bold text-slate-800 flex items-center gap-2">
              <Sliders className="h-4 w-4 text-indigo-600" />
              Simulation Assumptions & Inputs
            </h2>
            <button
              onClick={() => setInputs({
                discountPct: 15,
                campaignReachPct: 50,
                conversionImprovementPct: 30,
                retentionImprovementPct: 20,
                costPerCustomer: 150
              })}
              className="text-xs font-semibold text-slate-500 hover:text-slate-800 flex items-center gap-1"
            >
              <RotateCcw className="h-3 w-3" /> Reset
            </button>
          </div>

          {/* Slider 1: Discount % (0% - 50%) */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs">
              <label htmlFor="input-discount-pct" className="font-semibold text-slate-700">Discount Offered</label>
              <span className="font-bold text-amber-700">{inputs.discountPct}% Off</span>
            </div>
            <input
              id="input-discount-pct"
              type="range"
              min="0"
              max="50"
              step="1"
              value={inputs.discountPct}
              onChange={(e) => setInputs({ ...inputs, discountPct: parseInt(e.target.value, 10) })}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
            />
            <div className="flex justify-between text-[10px] text-slate-400">
              <span>0% (No discount)</span>
              <span>25%</span>
              <span>50% (Max)</span>
            </div>
          </div>

          {/* Slider 2: Campaign Reach % (1% - 100%) */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs">
              <label htmlFor="input-reach-pct" className="font-semibold text-slate-700">Campaign Reach</label>
              <span className="font-bold text-indigo-700">
                {inputs.campaignReachPct}% ({results.reachedCustomerCount.toLocaleString('en-IN')} customers)
              </span>
            </div>
            <input
              id="input-reach-pct"
              type="range"
              min="1"
              max="100"
              step="1"
              value={inputs.campaignReachPct}
              onChange={(e) => setInputs({ ...inputs, campaignReachPct: parseInt(e.target.value, 10) })}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
            />
            <div className="flex justify-between text-[10px] text-slate-400">
              <span>1% (Niche)</span>
              <span>50%</span>
              <span>100% (All Customers)</span>
            </div>
          </div>

          {/* Slider 3: Expected Conversion Improvement % (0% - 100%) */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs">
              <label htmlFor="input-conversion-pct" className="font-semibold text-slate-700">Expected Conversion Lift</label>
              <span className="font-bold text-emerald-700">+{inputs.conversionImprovementPct}%</span>
            </div>
            <input
              id="input-conversion-pct"
              type="range"
              min="0"
              max="100"
              step="1"
              value={inputs.conversionImprovementPct}
              onChange={(e) => setInputs({ ...inputs, conversionImprovementPct: parseInt(e.target.value, 10) })}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-emerald-600"
            />
            <div className="flex justify-between text-[10px] text-slate-400">
              <span>0% Baseline</span>
              <span>50%</span>
              <span>100% Doubled</span>
            </div>
          </div>

          {/* Slider 4: Retention Improvement % (0% - 50%) */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs">
              <label htmlFor="input-retention-pct" className="font-semibold text-slate-700">Retention Improvement</label>
              <span className="font-bold text-violet-700">+{inputs.retentionImprovementPct}%</span>
            </div>
            <input
              id="input-retention-pct"
              type="range"
              min="0"
              max="50"
              step="1"
              value={inputs.retentionImprovementPct}
              onChange={(e) => setInputs({ ...inputs, retentionImprovementPct: parseInt(e.target.value, 10) })}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-violet-600"
            />
            <div className="flex justify-between text-[10px] text-slate-400">
              <span>0% (No change)</span>
              <span>25%</span>
              <span>50% Max</span>
            </div>
          </div>

          {/* Slider 5: Campaign Cost Per Customer (₹0 - ₹2,000) */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs">
              <label htmlFor="input-cost-per-cust" className="font-semibold text-slate-700">Campaign Cost Per Customer</label>
              <span className="font-bold text-amber-700">₹{inputs.costPerCustomer}</span>
            </div>
            <input
              id="input-cost-per-cust"
              type="range"
              min="0"
              max="2000"
              step="25"
              value={inputs.costPerCustomer}
              onChange={(e) => setInputs({ ...inputs, costPerCustomer: parseInt(e.target.value, 10) })}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-amber-600"
            />
            <div className="flex justify-between text-[10px] text-slate-400">
              <span>₹0 (Organic/Free)</span>
              <span>₹1,000</span>
              <span>₹2,000</span>
            </div>
          </div>
        </div>

        {/* Right: Comparative BEFORE vs AFTER Visualizations & Metrics Table */}
        <div className="lg:col-span-7 space-y-6">
          {/* Side-by-Side Comparison Table */}
          <div className="rounded-3xl border border-white/80 bg-white/70 p-5 backdrop-blur-xl shadow-xs">
            <h2 className="text-sm font-bold text-slate-800 mb-4">
              Detailed Before vs After Simulation Analysis
            </h2>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-100 text-slate-400">
                    <th className="pb-2 font-semibold">Metric</th>
                    <th className="pb-2 font-semibold text-right">Current (Before)</th>
                    <th className="pb-2 font-semibold text-right text-indigo-700">Projected (After)</th>
                    <th className="pb-2 font-semibold text-right text-emerald-700">Net Impact</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700">
                  <tr className="hover:bg-slate-50/60">
                    <td className="py-2.5 font-semibold text-slate-800">Customers at Risk</td>
                    <td className="py-2.5 text-right font-mono text-rose-700">{results.beforeCustomersAtRisk}</td>
                    <td className="py-2.5 text-right font-mono font-bold text-indigo-700">{results.afterCustomersAtRisk}</td>
                    <td className="py-2.5 text-right font-bold text-emerald-700">-{results.retainedCustomersCount} saved</td>
                  </tr>

                  <tr className="hover:bg-slate-50/60">
                    <td className="py-2.5 font-semibold text-slate-800">Total Revenue</td>
                    <td className="py-2.5 text-right font-mono">₹{results.beforeRevenue.toLocaleString('en-IN')}</td>
                    <td className="py-2.5 text-right font-mono font-bold text-emerald-700">₹{results.afterRevenue.toLocaleString('en-IN')}</td>
                    <td className="py-2.5 text-right font-bold text-emerald-700">+₹{results.incrementalRevenue.toLocaleString('en-IN')}</td>
                  </tr>

                  <tr className="hover:bg-slate-50/60">
                    <td className="py-2.5 font-semibold text-slate-800">Average Customer Lifetime Value</td>
                    <td className="py-2.5 text-right font-mono">₹{results.beforeAvgCLV.toLocaleString('en-IN')}</td>
                    <td className="py-2.5 text-right font-mono font-bold text-amber-700">₹{results.afterAvgCLV.toLocaleString('en-IN')}</td>
                    <td className="py-2.5 text-right font-bold text-emerald-700">+{results.clvLiftPct}%</td>
                  </tr>

                  <tr className="hover:bg-slate-50/60">
                    <td className="py-2.5 font-semibold text-slate-800">Campaign Investment</td>
                    <td className="py-2.5 text-right font-mono">₹0</td>
                    <td className="py-2.5 text-right font-mono font-bold text-amber-700">₹{results.campaignCost.toLocaleString('en-IN')}</td>
                    <td className="py-2.5 text-right text-slate-400">Required Budget</td>
                  </tr>

                  <tr className="hover:bg-emerald-50/40 bg-emerald-50/30">
                    <td className="py-2.5 font-bold text-emerald-800">Estimated Return on Investment (ROI)</td>
                    <td className="py-2.5 text-right font-mono text-slate-400">—</td>
                    <td className="py-2.5 text-right font-mono font-black text-emerald-700">{results.roiPct}%</td>
                    <td className="py-2.5 text-right font-bold text-emerald-800">+₹{results.netProfit.toLocaleString('en-IN')} Net</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Interactive Comparison Chart: At Risk Churn Reduction */}
          <div className="rounded-3xl border border-white/80 bg-white/70 p-5 backdrop-blur-xl shadow-xs">
            <h2 className="text-sm font-bold text-slate-800 mb-2">
              At-Risk Churn Cohort: Before vs After Simulation
            </h2>
            <p className="text-[11px] text-slate-500 mb-4 font-normal">
              Shows the projected reduction in at-risk customers by deploying targeted retention
            </p>

            <div className="h-56 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={churnCompareData} margin={{ top: 10, right: 30, left: 10, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                  <XAxis dataKey="metric" stroke="#64748b" tick={{ fontSize: 11 }} />
                  <YAxis stroke="#64748b" tick={{ fontSize: 11 }} />
                  <Tooltip
                    formatter={(value: any, name: any) => [`${value} Customers`, name]}
                    contentStyle={{ backgroundColor: 'rgba(255, 255, 255, 0.95)', borderColor: '#e2e8f0', borderRadius: '12px', fontSize: '12px', color: '#1e293b', boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.08)' }}
                  />
                  <Legend />
                  <Bar dataKey="Before Campaign" fill="#ef4444" radius={[6, 6, 0, 0]} />
                  <Bar dataKey="After Campaign" fill="#10b981" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
