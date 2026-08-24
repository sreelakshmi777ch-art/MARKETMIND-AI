import React, { useState } from 'react';
import { Customer } from '../types';
import { Search, Database, Download, Upload, LogOut, User, Sparkles, ChevronDown } from 'lucide-react';
import { exportToCSV } from '../data/indianDataGenerator';
import { AuthUser } from '../types';

interface HeaderProps {
  currentUser: AuthUser | null;
  customers: Customer[];
  onSelectCustomer: (customer: Customer) => void;
  onOpenDatasetModal: () => void;
  onLogout: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentUser,
  customers,
  onSelectCustomer,
  onOpenDatasetModal,
  onLogout
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);

  const searchResults = searchQuery.trim()
    ? customers
        .filter(
          c =>
            c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            c.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
            c.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
            c.favoriteCategory.toLowerCase().includes(searchQuery.toLowerCase())
        )
        .slice(0, 6)
    : [];

  const handleExportCSV = () => {
    const csvData = exportToCSV(customers);
    const blob = new Blob([csvData], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `MarketMind_Indian_Customers_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <header className="sticky top-0 z-30 flex items-center justify-between border-b border-white/60 bg-white/70 px-6 py-3.5 backdrop-blur-xl shadow-[0_4px_20px_0_rgba(31,38,135,0.04)]">
      {/* Left section: Tagline & stats */}
      <div className="flex items-center gap-4">
        <div className="hidden lg:flex flex-col">
          <span className="text-xs font-semibold tracking-wider text-indigo-600 uppercase">
            MarketMind-AI Platform
          </span>
          <span className="text-xs text-slate-500">
            &quot;Understand Every Customer. Predict Every Move.&quot;
          </span>
        </div>

        <div className="flex items-center gap-2 rounded-full border border-white/80 bg-white/60 px-3 py-1 text-xs shadow-xs">
          <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
          <span className="font-medium text-slate-700">
            {customers.length.toLocaleString('en-IN')} Indian Customer Profiles
          </span>
          <span className="text-slate-400">•</span>
          <span className="text-amber-600 font-semibold">₹ INR Active</span>
        </div>
      </div>

      {/* Center: Search customer */}
      <div className="relative w-72 md:w-96">
        <div className="relative">
          <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search Indian customer (e.g. Priya, IND10042, Bengaluru)..."
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setIsSearchOpen(true);
            }}
            onFocus={() => setIsSearchOpen(true)}
            className="w-full rounded-xl border border-white/80 bg-white/65 py-2 pl-9 pr-4 text-xs text-slate-800 placeholder-slate-400 focus:bg-white focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 shadow-xs transition-all"
          />
        </div>

        {/* Search Results Dropdown */}
        {isSearchOpen && searchResults.length > 0 && (
          <div 
            className="absolute left-0 right-0 top-full mt-2 rounded-2xl border border-white/80 bg-white/90 p-2 shadow-2xl backdrop-blur-2xl z-50 animate-in fade-in zoom-in-95 duration-150"
            onMouseLeave={() => setIsSearchOpen(false)}
          >
            <div className="px-2 py-1 text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
              Matching Customer Profiles
            </div>
            {searchResults.map((cust) => (
              <button
                key={cust.id}
                onClick={() => {
                  onSelectCustomer(cust);
                  setIsSearchOpen(false);
                  setSearchQuery('');
                }}
                className="flex w-full items-center justify-between rounded-xl px-3 py-2 text-left hover:bg-indigo-50/80 transition-colors"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold text-slate-800">{cust.name}</span>
                    <span className="rounded bg-indigo-50 px-1.5 py-0.5 text-[10px] font-mono text-indigo-700 border border-indigo-100">
                      {cust.id}
                    </span>
                  </div>
                  <div className="text-[11px] text-slate-500">
                    {cust.city}, {cust.state} • {cust.favoriteCategory}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-xs font-semibold text-amber-700">
                    ₹{cust.clv.toLocaleString('en-IN')}
                  </div>
                  <span className={`text-[10px] font-medium px-1.5 py-0.5 rounded ${
                    cust.churnRisk === 'Critical Risk' ? 'text-red-700 bg-red-50 border border-red-200/50' :
                    cust.churnRisk === 'High Risk' ? 'text-amber-700 bg-amber-50 border border-amber-200/50' :
                    'text-emerald-700 bg-emerald-50 border border-emerald-200/50'
                  }`}>
                    {cust.churnRisk}
                  </span>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Right controls: CSV, Dataset, User */}
      <div className="flex items-center gap-3">
        {/* Dataset controls */}
        <button
          onClick={onOpenDatasetModal}
          className="hidden sm:flex items-center gap-1.5 rounded-xl border border-white/80 bg-white/70 px-3 py-1.5 text-xs font-medium text-slate-700 shadow-xs hover:bg-white hover:text-indigo-600 transition-all"
          title="Upload or manage dataset"
        >
          <Database className="h-3.5 w-3.5 text-indigo-600" />
          <span>Dataset</span>
        </button>

        <button
          onClick={handleExportCSV}
          className="hidden md:flex items-center gap-1.5 rounded-xl border border-white/80 bg-white/70 px-3 py-1.5 text-xs font-medium text-slate-700 shadow-xs hover:bg-white hover:text-emerald-600 transition-all"
          title="Export complete Indian dataset as CSV"
        >
          <Download className="h-3.5 w-3.5 text-emerald-600" />
          <span>Export CSV</span>
        </button>

        {/* User profile dropdown */}
        <div className="relative">
          <button
            onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
            className="flex items-center gap-2 rounded-xl border border-white/80 bg-white/70 py-1.5 px-3 shadow-xs hover:bg-white transition-all"
          >
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-tr from-indigo-600 to-violet-500 font-bold text-xs text-white shadow-xs">
              {currentUser ? currentUser.name.charAt(0) : 'A'}
            </div>
            <div className="hidden sm:flex flex-col text-left">
              <span className="text-xs font-semibold text-slate-800 truncate max-w-[120px]">
                {currentUser ? currentUser.name.split(' ')[0] : 'Admin'}
              </span>
              <span className="text-[10px] text-indigo-600 font-semibold">
                {currentUser ? currentUser.role : 'Marketing Lead'}
              </span>
            </div>
            <ChevronDown className="h-3.5 w-3.5 text-slate-500" />
          </button>

          {isUserMenuOpen && (
            <div 
              className="absolute right-0 top-full mt-2 w-56 rounded-2xl border border-white/80 bg-white/95 p-2 shadow-2xl backdrop-blur-2xl z-50 animate-in fade-in duration-150"
              onMouseLeave={() => setIsUserMenuOpen(false)}
            >
              <div className="border-b border-slate-100 px-3 py-2">
                <p className="text-xs font-semibold text-slate-800">{currentUser?.name || 'Administrator'}</p>
                <p className="text-[11px] text-slate-500 truncate">{currentUser?.email || 'admin@marketmind.ai'}</p>
              </div>
              
              <div className="py-1">
                <button
                  onClick={() => {
                    setIsUserMenuOpen(false);
                    onOpenDatasetModal();
                  }}
                  className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-xs text-slate-700 hover:bg-indigo-50 hover:text-indigo-600 transition-colors"
                >
                  <Upload className="h-3.5 w-3.5 text-indigo-600" />
                  Import / Reset Dataset
                </button>
              </div>

              <div className="border-t border-slate-100 pt-1">
                <button
                  onClick={() => {
                    setIsUserMenuOpen(false);
                    onLogout();
                  }}
                  className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-xs text-red-600 hover:bg-red-50 hover:text-red-700 transition-colors"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  Sign Out
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
