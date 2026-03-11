import React from 'react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../ui/accordion";
import { useLanguage } from '../../context/LanguageContext';

interface FAQ {
  question: string;
  answer: string;
}

interface CartFAQProps {
  faqs: FAQ[];
  h2Style: React.CSSProperties;
}

export const CartFAQ: React.FC<CartFAQProps> = ({ faqs, h2Style }) => {
  const { t } = useLanguage();
  
  return (
    <div className="mt-20 md:mt-32">
      <h2
        className="text-3xl font-normal text-brand-navy dark:text-foreground text-center mb-12 font-heading"
        style={h2Style}
      >
        {t('cart.faq.title')}
      </h2>
      
      <div className="max-w-3xl mx-auto space-y-4">
        <Accordion type="single" collapsible className="w-full">
          {faqs.map((faq, index) => (
            <AccordionItem key={index} value={`item-${index}`} className="border border-gray-200 dark:border-border rounded-lg mb-4 px-6 bg-white dark:bg-card shadow-sm dark:shadow-[var(--shadow-dark-100)]">
              <AccordionTrigger className="text-lg font-heading font-normal text-brand-navy dark:text-foreground hover:no-underline hover:text-primary dark:hover:text-primary py-6">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-gray-600 dark:text-gray-400 text-base pb-6 leading-relaxed">
                <div dangerouslySetInnerHTML={{ __html: faq.answer }} />
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </div>
  );
};