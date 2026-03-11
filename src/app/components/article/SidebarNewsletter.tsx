import React from 'react';

interface SidebarNewsletterProps {
  onSubscribe: (e: React.FormEvent) => void;
}

export const SidebarNewsletter = ({ onSubscribe }: SidebarNewsletterProps) => {
  return (
    <div className="bg-gradient-to-br from-brand-navy to-brand-navy-light text-white p-6 rounded-lg shadow-sm">
      <h3 className="font-heading font-normal text-xl mb-2">Bly op hoogte</h3>
      <p className="text-sm text-gray-300 mb-4">Ontvang die jongste nuus direk in jou e-posbus.</p>
      <form className="space-y-3" onSubmit={onSubscribe}>
        <input 
          type="email" 
          placeholder="Jou e-posadres" 
          className="w-full px-4 py-2 rounded text-gray-900 border-none focus:ring-2 focus:ring-brand-red"
          required
        />
        <button className="w-full bg-brand-red hover:bg-brand-red-hover text-white font-bold py-2 px-4 rounded transition-colors">
          Teken in
        </button>
      </form>
    </div>
  );
};