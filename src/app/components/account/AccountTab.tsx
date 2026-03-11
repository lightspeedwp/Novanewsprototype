import React from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Separator } from '../ui/separator';
import { MOCK_USER } from '../../data/user';

export const AccountTab = () => {
  return (
    <div className="space-y-6 fade-in">
      <h3 className="text-xl font-normal text-brand-navy dark:text-foreground border-b border-gray-100 dark:border-border pb-4 font-heading" style={{ fontVariationSettings: "var(--fvs-h3)", lineHeight: 'var(--lh-h3)', letterSpacing: 'var(--ls-h3)', fontSize: 'var(--text-h3)' }}>Rekeningbesonderhede</h3>
      <form className="space-y-4 max-w-lg">
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="firstName">Naam</Label>
            <Input id="firstName" defaultValue={MOCK_USER.name} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="lastName">Van</Label>
            <Input id="lastName" defaultValue="Van Der Merwe" />
          </div>
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="displayName">Vertoonnaam</Label>
          <Input id="displayName" defaultValue={MOCK_USER.name} />
          <p className="text-xs text-gray-500 dark:text-gray-400">Dit is hoe jou naam in die rekening afdeling en resensies sal verskyn.</p>
        </div>

        <div className="space-y-2">
          <Label htmlFor="accountEmail">E-posadres</Label>
          <Input id="accountEmail" type="email" defaultValue={MOCK_USER.email} />
        </div>

        <Separator className="my-6" />

        <h4 className="font-normal dark:text-foreground font-heading" style={{ fontVariationSettings: "var(--fvs-h3)", lineHeight: 'var(--lh-h3)', letterSpacing: 'var(--ls-h3)' }}>Wagwoord verandering</h4>
        
        <div className="space-y-2">
          <Label htmlFor="currentPass">Huidige wagwoord (laat leeg om onveranderd te bly)</Label>
          <Input id="currentPass" type="password" />
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="newPass">Nuwe wagwoord (laat leeg om onveranderd te bly)</Label>
          <Input id="newPass" type="password" />
        </div>

        <div className="pt-4">
          <Button type="submit" className="bg-brand-red hover:bg-brand-red-hover">Stoor veranderinge</Button>
        </div>
      </form>
    </div>
  );
};
