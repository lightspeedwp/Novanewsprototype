import React from 'react';
import { 
  ShoppingBag, 
  MapPin, 
  LogOut, 
  CreditCard, 
  LayoutDashboard,
  Settings,
  Mail,
  BookOpen
} from 'lucide-react';
import { useNavigate } from 'react-router';
import { MOCK_USER } from '../../data/user';

interface AccountSidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  handleLogout: () => void;
}

export const AccountSidebar: React.FC<AccountSidebarProps> = ({ 
  activeTab, 
  setActiveTab, 
  handleLogout 
}) => {
  const navigate = useNavigate();

  return (
    <nav className="w-full md:w-64 flex-shrink-0">
      <div className="bg-white dark:bg-card rounded-lg border border-gray-200 dark:border-border overflow-hidden shadow-sm dark:shadow-[var(--shadow-dark-200)]">
        <div className="p-4 bg-gray-50 dark:bg-background border-b border-gray-200 dark:border-border flex items-center gap-3">
          <div className="h-10 w-10 rounded-full bg-brand-navy-light dark:bg-brand-navy text-white flex items-center justify-center font-bold text-lg">
            {MOCK_USER.name.charAt(0)}
          </div>
          <div className="overflow-hidden">
            <p className="text-sm font-bold truncate dark:text-foreground">{MOCK_USER.name}</p>
            <p className="text-xs text-gray-500 dark:text-gray-400 truncate">{MOCK_USER.email}</p>
          </div>
        </div>
        
        <div className="flex flex-col">
          <NavButton 
            active={activeTab === 'dashboard'} 
            onClick={() => setActiveTab('dashboard')} 
            icon={<LayoutDashboard size={18} />} 
            label="Paneelbord" 
          />
          <NavButton 
            active={activeTab === 'orders'} 
            onClick={() => setActiveTab('orders')} 
            icon={<ShoppingBag size={18} />} 
            label="Bestellings" 
          />
          <NavButton 
            active={activeTab === 'subscriptions'} 
            onClick={() => setActiveTab('subscriptions')} 
            icon={<CreditCard size={18} />} 
            label="Intekeninge" 
          />
          <NavButton 
            active={activeTab === 'addresses'} 
            onClick={() => setActiveTab('addresses')} 
            icon={<MapPin size={18} />} 
            label="Adresse" 
          />
          <NavButton 
            active={activeTab === 'account'} 
            onClick={() => setActiveTab('account')} 
            icon={<Settings size={18} />} 
            label="Rekeningbesonderhede" 
          />
          <NavButton 
            active={activeTab === 'newsletters'} 
            onClick={() => setActiveTab('newsletters')} 
            icon={<Mail size={18} />} 
            label="Nuusbriewe" 
          />
          <NavButton 
            active={false} 
            onClick={() => navigate('/my-e-uitgawes')} 
            icon={<BookOpen size={18} />} 
            label="My Biblioteek" 
          />
          <div className="border-t border-gray-100 dark:border-border mt-2">
            <button 
              onClick={handleLogout}
              className="w-full text-left px-4 py-3 text-sm text-gray-600 dark:text-gray-400 hover:bg-red-50 dark:hover:bg-red-950/30 hover:text-red-600 dark:hover:text-red-400 transition-colors flex items-center gap-3"
            >
              <LogOut size={18} />
              Teken uit
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

// Sub-component for nav links
const NavButton = ({ active, onClick, icon, label }: { active: boolean, onClick: () => void, icon: React.ReactNode, label: string }) => (
  <button
    onClick={onClick}
    className={`w-full text-left px-4 py-3 text-sm flex items-center gap-3 transition-colors border-l-4 ${
      active 
        ? 'bg-gray-50 dark:bg-background font-bold text-brand-navy dark:text-foreground border-brand-red' 
        : 'border-transparent text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-muted'
    }`}
  >
    <span className={active ? 'text-brand-red' : 'text-gray-400 dark:text-gray-500'}>{icon}</span>
    {label}
  </button>
);
