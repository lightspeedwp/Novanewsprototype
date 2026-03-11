import React, { useState } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Link } from 'react-router';
import { toast } from 'sonner';

interface LoginViewProps {
  setIsLoggedIn: (val: boolean) => void;
}

export const LoginView: React.FC<LoginViewProps> = ({ setIsLoggedIn }) => {
  const [loading, setLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate network request
    setTimeout(() => {
      setLoading(false);
      setIsLoggedIn(true);
      toast.success("Suksesvol ingeteken");
    }, 1000);
  };

  return (
    <div className="py-8">
      <h1
        className="text-3xl font-normal text-center text-brand-navy dark:text-foreground mb-12 font-heading"
        style={{ fontVariationSettings: "var(--fvs-h1)", lineHeight: 'var(--lh-h1)', letterSpacing: 'var(--ls-h1)' }}
      >My rekening</h1>
      
      <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto">
        {/* Login Form */}
        <div className="bg-white dark:bg-card p-6 rounded-lg shadow-sm dark:shadow-[var(--shadow-dark-200)] border border-gray-100 dark:border-border h-full">
          <h2 className="text-xl font-normal mb-6 text-brand-navy dark:text-foreground font-heading" style={{ fontVariationSettings: "var(--fvs-h2)", lineHeight: 'var(--lh-h2)', letterSpacing: 'var(--ls-h2)', fontSize: 'var(--text-h2)' }}>Teken in</h2>
          <form className="space-y-4" onSubmit={handleLogin}>
            <div className="space-y-2">
              <Label htmlFor="email">E-posadres of gebruikersnaam</Label>
              <Input id="email" type="email" placeholder="naam@voorbeeld.co.za" required />
            </div>
            <div className="space-y-2">
              <div className="flex justify-between">
                <Label htmlFor="password">Wagwoord</Label>
                <button type="button" className="text-xs text-brand-red hover:underline" onClick={() => toast.info("Wagwoord herstel e-pos gestuur.")}>
                  Wagwoord vergeet?
                </button>
              </div>
              <Input id="password" type="password" required />
            </div>
            <Button type="submit" className="w-full bg-brand-navy-light dark:bg-brand-navy hover:bg-brand-navy dark:hover:bg-brand-navy-dark text-white font-bold h-10 mt-4" disabled={loading}>
              {loading ? "Besig om in te teken..." : "Teken in"}
            </Button>
          </form>
        </div>

        {/* Register Info */}
        <div className="bg-white dark:bg-card p-6 rounded-lg shadow-sm dark:shadow-[var(--shadow-dark-200)] border border-gray-100 dark:border-border h-full flex flex-col justify-center">
          <h2 className="text-xl font-normal mb-4 text-brand-navy dark:text-foreground font-heading" style={{ fontVariationSettings: "var(--fvs-h2)", lineHeight: 'var(--lh-h2)', letterSpacing: 'var(--ls-h2)', fontSize: 'var(--text-h2)' }}>Registreer</h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Registreer op hierdie webwerf om jou bestellings te bestuur, jou intekeninge by te werk en vinniger deur die betaalpunt te beweeg.
          </p>
          <div className="space-y-4">
             <p className="text-sm text-gray-500 dark:text-gray-400 italic">
               Deur te registreer bevestig jy dat jy ons privaatheidsbeleid aanvaar.
             </p>
             <Button asChild variant="outline" className="w-full border-brand-red text-brand-red hover:bg-brand-red hover:text-white transition-colors">
               <Link to="/registreer">Skep 'n rekening</Link>
             </Button>
          </div>
          
          {/* Dev Tool Helper */}
          <div className="mt-8 pt-4 border-t border-dashed border-gray-300 dark:border-input">
             <p className="text-xs text-gray-400 dark:text-gray-500 mb-2 text-center uppercase tracking-wide">Ontwikkelaar Opsies</p>
             <Button variant="ghost" size="sm" className="w-full text-xs text-gray-500 dark:text-gray-400" onClick={() => setIsLoggedIn(true)}>
               [Dev] Slaan login oor
             </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
