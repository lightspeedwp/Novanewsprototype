import React from 'react';
import { CreditCard, BookOpen, ShoppingBag, Mail, MapPin } from 'lucide-react';
import { useNavigate } from 'react-router';
import { MOCK_USER } from '../../data/user';

interface DashboardTabProps {
  setActiveTab: (tab: string) => void;
  handleLogout: () => void;
}

export const DashboardTab: React.FC<DashboardTabProps> = ({ setActiveTab, handleLogout }) => {
  const navigate = useNavigate();

  return (
    <div className="space-y-6 fade-in">
      <p className="text-gray-700 dark:text-gray-300 text-lg">
        Hallo <strong className="text-brand-navy dark:text-foreground">{MOCK_USER.name}</strong> (nie <strong>{MOCK_USER.name}</strong> nie? <button onClick={handleLogout} className="text-brand-red hover:underline">Teken uit</button>)
      </p>
      <p className="text-gray-600 dark:text-gray-400">
        Vanuit jou rekeningpaneelbord kan jy jou <button onClick={() => setActiveTab('orders')} className="text-brand-red hover:underline">onlangse bestellings</button> sien, jou <button onClick={() => setActiveTab('addresses')} className="text-brand-red hover:underline">versendings- en faktuuradresse</button> bestuur, en jou <button onClick={() => setActiveTab('account')} className="text-brand-red hover:underline">wagwoord en rekeningbesonderhede</button> wysig.
      </p>
      
      <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4 mt-8">
        <DashboardCard 
          title="Intekeninge" 
          count="1 Aktief" 
          icon={<CreditCard className="text-brand-navy-light" />} 
          onClick={() => setActiveTab('subscriptions')}
        />
        <DashboardCard 
          title="My Biblioteek" 
          count="Bekyk" 
          icon={<BookOpen className="text-brand-navy-light" />} 
          onClick={() => navigate('/my-e-uitgawes')}
        />
        <DashboardCard 
          title="Bestellings" 
          count="3 Onlangs" 
          icon={<ShoppingBag className="text-brand-navy-light" />} 
          onClick={() => setActiveTab('orders')}
        />
        <DashboardCard 
          title="Nuusbriewe" 
          count="Bestuur" 
          icon={<Mail className="text-brand-navy-light" />} 
          onClick={() => setActiveTab('newsletters')}
        />
        <DashboardCard 
          title="Adresse" 
          count="Bestuur" 
          icon={<MapPin className="text-brand-navy-light" />} 
          onClick={() => setActiveTab('addresses')}
        />
      </div>
    </div>
  );
};

// Dashboard Quick Cards
const DashboardCard = ({ title, count, icon, onClick }: { title: string, count: string, icon: React.ReactNode, onClick: () => void }) => (
  <div 
    onClick={onClick}
    className="bg-gray-50 dark:bg-background p-6 rounded-lg border border-gray-100 dark:border-border cursor-pointer hover:border-brand-navy-light dark:hover:border-brand-navy-light transition-colors flex flex-col items-center text-center gap-2 group"
  >
    <div className="h-12 w-12 rounded-full bg-white dark:bg-card shadow-sm dark:shadow-[var(--shadow-dark-100)] flex items-center justify-center group-hover:scale-110 transition-transform">
      {icon}
    </div>
    <h4 className="font-normal text-brand-navy dark:text-foreground font-heading" style={{ fontVariationSettings: "var(--fvs-h3)", lineHeight: 'var(--lh-h3)', letterSpacing: 'var(--ls-h3)' }}>{title}</h4>
    <p className="text-sm text-brand-red font-medium">{count}</p>
  </div>
);
