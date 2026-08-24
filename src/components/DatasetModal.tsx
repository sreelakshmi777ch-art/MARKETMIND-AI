import React, { useState } from 'react';
import { Customer } from '../types';
import { generateIndianDataset, parseCSVDataset, exportToCSV } from '../data/indianDataGenerator';
import {
  X,
  Upload,
  Download,
  RotateCcw,
  CheckCircle2,
  FileText,
  AlertCircle,
  Database
} from 'lucide-react';

interface DatasetModalProps {
  isOpen: boolean;
  onClose: () => void;
  customers: Customer[];
  onUpdateDataset: (newCustomers: Customer[]) => void;
}

export const DatasetModal: React.FC<DatasetModalProps> = ({
  isOpen,
  onClose,
  customers,
  onUpdateDataset
}) => {
  const [dragActive, setDragActive] = useState(false);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleFileUpload = (file: File) => {
    setErrorMsg(null);
    setSuccessMsg(null);

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const text = e.target?.result as string;
        const parsed = parseCSVDataset(text);
        if (parsed.length === 0) {
          setErrorMsg('Could not parse valid customer rows from the uploaded CSV.');
          return;
        }
        onUpdateDataset(parsed);
        setSuccessMsg(`Successfully imported ${parsed.length} Indian customer records!`);
      } catch (err) {
        setErrorMsg('Failed to process CSV file. Please check structure.');
      }
    };
    reader.readAsText(file);
  };

  const handleResetDataset = () => {
    const fresh = generateIndianDataset(5000);
    onUpdateDataset(fresh);
    setSuccessMsg('Reset to default 5,000 verified Indian customer records.');
    setErrorMsg(null);
  };

  const handleExport = () => {
    const csv = exportToCSV(customers);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `MarketMind_Indian_Dataset_${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/30 backdrop-blur-md animate-in fade-in duration-150">
      <div className="w-full max-w-lg rounded-3xl border border-white/80 bg-white/85 p-6 shadow-2xl backdrop-blur-2xl space-y-5 text-slate-800">
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-slate-200/70 pb-3">
          <div className="flex items-center gap-2">
            <Database className="h-5 w-5 text-indigo-600" />
            <h2 className="text-base font-bold text-slate-800">Dataset Management</h2>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Current status */}
        <div className="rounded-2xl border border-white/80 bg-white/70 p-3.5 flex items-center justify-between text-xs shadow-xs">
          <div>
            <div className="text-slate-500 font-medium">Active Records in Memory:</div>
            <div className="text-base font-bold text-slate-800">
              {customers.length.toLocaleString('en-IN')} Indian Customers
            </div>
          </div>
          <span className="rounded-lg bg-emerald-50 px-2.5 py-1 text-emerald-700 font-semibold border border-emerald-200/60">
            INR (₹) Currency
          </span>
        </div>

        {/* Feedback banners */}
        {successMsg && (
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50/90 p-3 text-xs text-emerald-800 flex items-center gap-2 shadow-xs">
            <CheckCircle2 className="h-4 w-4 text-emerald-600 flex-shrink-0" />
            <span className="font-medium">{successMsg}</span>
          </div>
        )}
        {errorMsg && (
          <div className="rounded-2xl border border-red-200 bg-red-50/90 p-3 text-xs text-red-800 flex items-center gap-2 shadow-xs">
            <AlertCircle className="h-4 w-4 text-red-600 flex-shrink-0" />
            <span className="font-medium">{errorMsg}</span>
          </div>
        )}

        {/* Drag and Drop CSV Upload Zone */}
        <div
          onDragOver={(e) => { e.preventDefault(); setDragActive(true); }}
          onDragLeave={() => setDragActive(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDragActive(false);
            if (e.dataTransfer.files?.[0]) handleFileUpload(e.dataTransfer.files[0]);
          }}
          className={`border-2 border-dashed rounded-2xl p-6 text-center transition-all ${
            dragActive
              ? 'border-indigo-500 bg-indigo-50/60'
              : 'border-slate-300 hover:border-indigo-400 bg-white/60'
          }`}
        >
          <Upload className="h-8 w-8 text-indigo-600 mx-auto mb-2" />
          <p className="text-xs font-bold text-slate-800">
            Drag & drop a custom CSV dataset here
          </p>
          <p className="text-[11px] text-slate-500 mt-0.5">
            Supports customer_id, name, city, spending, total_orders columns
          </p>

          <label className="mt-3 inline-block cursor-pointer rounded-xl bg-indigo-600 px-4 py-2 text-xs font-bold text-white shadow-md shadow-indigo-600/20 hover:bg-indigo-700 transition-all">
            Browse File
            <input
              type="file"
              accept=".csv"
              className="hidden"
              onChange={(e) => {
                if (e.target.files?.[0]) handleFileUpload(e.target.files[0]);
              }}
            />
          </label>
        </div>

        {/* Action buttons */}
        <div className="grid grid-cols-2 gap-3 pt-2">
          <button
            onClick={handleExport}
            className="flex items-center justify-center gap-2 rounded-xl border border-white/80 bg-white/80 py-2.5 text-xs font-semibold text-slate-700 shadow-xs hover:bg-white hover:text-emerald-700 transition-all"
          >
            <Download className="h-4 w-4 text-emerald-600" />
            Download Active CSV
          </button>

          <button
            onClick={handleResetDataset}
            className="flex items-center justify-center gap-2 rounded-xl border border-white/80 bg-white/80 py-2.5 text-xs font-semibold text-amber-700 shadow-xs hover:bg-white hover:text-amber-800 transition-all"
          >
            <RotateCcw className="h-4 w-4 text-amber-600" />
            Reset to 5,000 Records
          </button>
        </div>
      </div>
    </div>
  );
};
