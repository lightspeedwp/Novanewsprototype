import React, { useState } from 'react';
import { toast } from 'sonner';
import { PageContainer } from '../components/common/PageContainer';

import { LoginView } from '../components/account/LoginView';
import { AccountSidebar } from '../components/account/AccountSidebar';
import { DashboardTab } from '../components/account/DashboardTab';
import { OrdersTab } from '../components/account/OrdersTab';
import { SubscriptionsTab } from '../components/account/SubscriptionsTab';
import { AddressesTab } from '../components/account/AddressesTab';
import { AccountTab } from '../components/account/AccountTab';
import { NewslettersTab } from '../components/account/NewslettersTab';

export const MyAccount = () => {
  // State for "Simulated Auth"
  // In a real app, this would be handled by Supabase Auth Context
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [activeTab, setActiveTab] = useState('dashboard');

  const handleLogout = () => {
    setIsLoggedIn(false);
    toast.info("Jy is uitgeteken");
    setActiveTab('dashboard');
  };

  // Render content based on logged in state
  if (!isLoggedIn) {
    return (
      <PageContainer breadcrumbs={[{ label: 'My rekening' }]}>
        <LoginView setIsLoggedIn={setIsLoggedIn} />
      </PageContainer>
    );
  }

  // Logged In View
  return (
    <PageContainer breadcrumbs={[{ label: 'My rekening' }]}>
      <div className="py-8">
        <h1
          className="text-3xl font-normal text-center text-brand-navy dark:text-foreground mb-12 font-heading"
          style={{ fontVariationSettings: "var(--fvs-h1)", lineHeight: 'var(--lh-h1)', letterSpacing: 'var(--ls-h1)' }}
        >My rekening</h1>

        <div className="flex flex-col md:flex-row gap-8">
          {/* Sidebar Navigation */}
          <AccountSidebar 
            activeTab={activeTab} 
            setActiveTab={setActiveTab} 
            handleLogout={handleLogout} 
          />

          {/* Content Area */}
          <div className="flex-grow">
            <div className="bg-white dark:bg-card p-6 rounded-lg border border-gray-200 dark:border-border shadow-sm dark:shadow-[var(--shadow-dark-200)] min-h-[400px]">
              {activeTab === 'dashboard' && <DashboardTab setActiveTab={setActiveTab} handleLogout={handleLogout} />}
              {activeTab === 'orders' && <OrdersTab />}
              {activeTab === 'subscriptions' && <SubscriptionsTab />}
              {activeTab === 'addresses' && <AddressesTab />}
              {activeTab === 'account' && <AccountTab />}
              {activeTab === 'newsletters' && <NewslettersTab />}
            </div>
          </div>
        </div>
      </div>
    </PageContainer>
  );
};
