import React from 'react';
import { Link } from 'react-router';
import { UserX, LogIn, ShoppingBag } from 'lucide-react';
import { Button } from '../ui/button';

export const LoggedOutCTA = () => (
  <div className="text-center py-16 md:py-24">
    <div className="w-20 h-20 rounded-full bg-gray-100 dark:bg-card mx-auto mb-6 flex items-center justify-center">
      <UserX size={36} className="text-gray-400 dark:text-gray-500" />
    </div>
    <h1 className="text-3xl md:text-4xl font-normal text-brand-navy dark:text-foreground font-heading mb-3" style={{ fontVariationSettings: "var(--fvs-h1)", lineHeight: 'var(--lh-h1)', letterSpacing: 'var(--ls-h1)' }}>
      Meld aan om jou biblioteek te sien
    </h1>
    <p className="text-gray-600 dark:text-gray-400 max-w-lg mx-auto mb-8">
      Meld aan met jou rekening om toegang te kry tot jou gekochte en intekeninge-uitgawes, of registreer om te begin.
    </p>
    <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
      <Link to="/meld-aan">
        <Button className="bg-brand-red hover:bg-brand-red/90 text-white px-8 h-12">
          <LogIn size={18} className="mr-2" />
          Meld Aan
        </Button>
      </Link>
      <Link to="/registreer">
        <Button variant="outline" className="border-brand-navy dark:border-brand-navy-light text-brand-navy dark:text-brand-navy-light px-8 h-12">
          Registreer
        </Button>
      </Link>
    </div>
    <div className="mt-10 border-t border-gray-200 dark:border-border pt-8 max-w-md mx-auto">
      <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">Of begin dadelik blaai:</p>
      <Link to="/e-uitgawes">
        <Button variant="outline" className="border-brand-navy dark:border-brand-navy-light text-brand-navy dark:text-brand-navy-light">
          <ShoppingBag size={16} className="mr-2" />
          Bekyk E-Uitgawes Argief
        </Button>
      </Link>
    </div>
  </div>
);
