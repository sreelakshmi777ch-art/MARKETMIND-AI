import React, { useState, useEffect } from 'react';
import { Customer, ActiveTab, AuthUser } from './types';
import { generateIndianDataset } from './data/indianDataGenerator';
import { AuthService } from './services/authService';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { AuthView } from './views/AuthView';
import { OverviewView } from './views/OverviewView';
import { Customer360View } from './views/Customer360View';
import { CLVView } from './views/CLVView';
import { ChurnSignalView } from './views/ChurnSignalView';
import { CampaignView } from './views/CampaignView';
import { SimulatorView } from './views/SimulatorView';
import { DatasetModal } from './components/DatasetModal';

export default function App() {
  // Authentication state
  const [currentUser, setCurrentUser] = useState<AuthUser | null>(() => {
    return AuthService.getActiveSession();
  });

  // Active Indian Customer Dataset (5,000 records)
  const [customers, setCustomers] = useState<Customer[]>(() => {
    return generateIndianDataset(5000);
  });

  // Selected customer for 360 view
  const [selectedCustomer, setSelectedCustomer] = useState<Customer>(() => {
    return customers[0];
  });

  // Active navigation tab
  const [activeTab, setActiveTab] = useState<ActiveTab>('overview');

  // Dataset Modal
  const [isDatasetModalOpen, setIsDatasetModalOpen] = useState(false);

  // If user is not authenticated, display professional AuthView
  if (!currentUser) {
    return (
      <AuthView
        onLoginSuccess={(user) => {
          setCurrentUser(user);
        }}
      />
    );
  }

  const handleLogout = () => {
    AuthService.logout();
    setCurrentUser(null);
  };

  const handleSelectCustomer = (customer: Customer) => {
    setSelectedCustomer(customer);
    setActiveTab('customer_360');
  };

  const handleUpdateDataset = (newCustomers: Customer[]) => {
    setCustomers(newCustomers);
    if (newCustomers.length > 0) {
      setSelectedCustomer(newCustomers[0]);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100/80 via-purple-50/60 to-emerald-50/80 text-slate-800 flex flex-col selection:bg-indigo-500 selection:text-white">
      {/* Top Header */}
      <Header
        currentUser={currentUser}
        customers={customers}
        onSelectCustomer={handleSelectCustomer}
        onOpenDatasetModal={() => setIsDatasetModalOpen(true)}
        onLogout={handleLogout}
      />

      {/* Main App Layout: Sidebar + Active Module View */}
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar Navigation */}
        <Sidebar
          activeTab={activeTab}
          onTabChange={setActiveTab}
          customers={customers}
        />

        {/* Content View Container */}
        <main className="flex-1 overflow-y-auto p-6 md:p-8">
          <div className="max-w-7xl mx-auto">
            {activeTab === 'overview' && (
              <OverviewView
                customers={customers}
                onNavigate={setActiveTab}
                onSelectCustomer={handleSelectCustomer}
              />
            )}

            {activeTab === 'customer_360' && (
              <Customer360View
                customers={customers}
                selectedCustomer={selectedCustomer}
                onSelectCustomer={setSelectedCustomer}
                onNavigate={setActiveTab}
              />
            )}

            {activeTab === 'clv' && (
              <CLVView
                customers={customers}
                onSelectCustomer={handleSelectCustomer}
                onNavigate={setActiveTab}
              />
            )}

            {activeTab === 'churn' && (
              <ChurnSignalView
                customers={customers}
                selectedCustomer={selectedCustomer}
                onSelectCustomer={setSelectedCustomer}
                onNavigate={setActiveTab}
              />
            )}

            {activeTab === 'campaign' && (
              <CampaignView
                customers={customers}
                selectedCustomer={selectedCustomer}
                onSelectCustomer={handleSelectCustomer}
                onNavigate={setActiveTab}
              />
            )}

            {activeTab === 'simulator' && (
              <SimulatorView
                customers={customers}
                onNavigate={setActiveTab}
              />
            )}
          </div>
        </main>
      </div>

      {/* Dataset Management Modal */}
      <DatasetModal
        isOpen={isDatasetModalOpen}
        onClose={() => setIsDatasetModalOpen(false)}
        customers={customers}
        onUpdateDataset={handleUpdateDataset}
      />
    </div>
  );
}
