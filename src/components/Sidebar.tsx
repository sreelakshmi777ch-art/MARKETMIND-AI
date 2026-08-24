import React from 'react';
import { ActiveTab, Customer } from '../types';
import {
  LayoutDashboard,
  UserCheck,
  TrendingUp,
  AlertTriangle,
  Send,
  Sliders,
  BrainCircuit,
  Sparkles,
  ShieldCheck
} from 'lucide-react';

interface SidebarProps {
  activeTab: ActiveTab;
  onTabChange: (tab: ActiveTab) => void;
  customers: Customer[];
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  onTabChange,
  customers
}) => {
  const highRiskCount = customers.filter(
    c => c.churnRisk === 'High Risk' || c.churnRisk === 'Critical Risk'
  ).length;

  const vipCount = customers.filter(c => c.clvTier === 'VIP').length;

  const navItems: { id: ActiveTab; label: string; icon: React.ComponentType<{ className?: string }>; badge?: string; badgeColor?: string }[] = [
    {
      id: 'overview',
      label: 'Overview',
      icon: LayoutDashboard
    },
    {
      id: 'customer_360',
      label: 'Customer 360° Profile',
      icon: UserCheck
    },
    {
      id: 'clv',
      label: 'Customer Lifetime Value',
      icon: TrendingUp,
      badge: `${vipCount} VIP`,
      badgeColor: 'bg-amber-50 text-amber-700 border-amber-200/60'
    },
    {
      id: 'churn',
      label: 'Customer Churn Signal',
      icon: AlertTriangle,
      badge: `${highRiskCount} Risk`,
      badgeColor: 'bg-red-50 text-red-700 border-red-200/60'
    },
    {
      id: 'campaign',
      label: 'Campaign Engine',
      icon: Send
    },
    {
      id: 'simulator',
      label: 'What-If Simulator',
      icon: Sliders,
      badge: 'Interactive',
      badgeColor: 'bg-indigo-50 text-indigo-700 border-indigo-200/60'
    }
  ];

  return (
    <aside className="w-64 flex-shrink-0 flex flex-col border-r border-white/60 bg-white/70 backdrop-blur-xl p-4 justify-between h-[calc(100vh-61px)] sticky top-[61px] select-none shadow-[4px_0_24px_0_rgba(31,38,135,0.02)]">
      {/* Brand logo & tagline */}
      <div>
        <div className="flex items-center gap-3 px-2 py-3 mb-4 rounded-2xl bg-white/70 border border-white/80 shadow-xs">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-indigo-600 via-indigo-500 to-violet-500 text-white shadow-md shadow-indigo-500/20">
            <BrainCircuit className="h-5 w-5" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-display text-base font-extrabold tracking-tight text-slate-800">
                MarketMind
              </span>
              <span className="rounded-md bg-indigo-100 px-1.5 py-0.2 text-[10px] font-bold text-indigo-700 border border-indigo-200/60">
                AI
              </span>
            </div>
            <p className="text-[10px] text-slate-500 font-medium leading-tight">
              Marketing Intelligence
            </p>
          </div>
        </div>

        {/* Navigation list */}
        <div className="space-y-1">
          <div className="px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-400">
            Intelligence Modules
          </div>
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onTabChange(item.id)}
                className={`group flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-xs font-semibold transition-all duration-150 ${
                  isActive
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/25 font-bold'
                    : 'text-slate-600 hover:bg-white/60 hover:text-indigo-600'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon
                    className={`h-4 w-4 transition-colors ${
                      isActive ? 'text-white' : 'text-slate-400 group-hover:text-indigo-600'
                    }`}
                  />
                  <span>{item.label}</span>
                </div>
                {item.badge && (
                  <span
                    className={`rounded-md border px-1.5 py-0.5 text-[10px] font-semibold ${
                      isActive
                        ? 'bg-white/20 text-white border-white/30'
                        : item.badgeColor
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Indian Market Intelligence Badge */}
      <div className="rounded-2xl border border-white/80 bg-white/60 p-3.5 text-left shadow-xs backdrop-blur-md">
        <div className="flex items-center gap-2 mb-1.5">
          <ShieldCheck className="h-4 w-4 text-emerald-600" />
          <span className="text-[11px] font-bold text-slate-800">
            Indian E-Commerce Engine
          </span>
        </div>
        <p className="text-[10px] text-slate-500 leading-relaxed mb-2">
          Calibrated RFM, CLV, and behavioral churn models configured for 15+ Indian tier-1 & tier-2 consumer markets.
        </p>
        <div className="flex items-center justify-between text-[10px] text-slate-500 border-t border-slate-200/60 pt-2">
          <span>Currency: <strong className="text-amber-700 font-semibold">INR (₹)</strong></span>
          <span className="flex items-center gap-1 text-emerald-600 font-medium">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse"></span> Live Data
          </span>
        </div>
      </div>
    </aside>
  );
};
