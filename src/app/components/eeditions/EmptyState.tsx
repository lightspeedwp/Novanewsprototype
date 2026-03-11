import React from 'react';
import { Link } from 'react-router';
import { BookOpen } from 'lucide-react';
import { Button } from '../ui/button';

export const EmptyState = ({ message }: { message: string }) => (
  <div className="text-center py-16 bg-white dark:bg-card rounded-lg border border-dashed border-gray-300 dark:border-border mb-10">
    <BookOpen className="mx-auto h-12 w-12 text-gray-300 dark:text-gray-600 mb-4" />
    <h3 className="text-xl font-normal text-gray-900 dark:text-foreground mb-2 font-heading" style={{ fontVariationSettings: "var(--fvs-h3)", lineHeight: 'var(--lh-h3)', letterSpacing: 'var(--ls-h3)', fontSize: 'var(--text-h3)' }}>Geen uitgawes gevind nie</h3>
    <p className="text-gray-500 mb-6">{message}</p>
    <Link to="/e-uitgawes">
      <Button className="bg-primary hover:bg-primary/90">Blaai deur uitgawes</Button>
    </Link>
  </div>
);
