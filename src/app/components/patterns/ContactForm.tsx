/**
 * ⚠️ DEPRECATED FOR WORDPRESS MIGRATION ⚠️
 * 
 * This component handles client-side form submission.
 * In WordPress, use the native Gravity Forms block with the ID specified in the strategy doc.
 * 
 * See: /guidelines/wordpress-migration/gravity-forms-strategy.md
 */
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { toast } from 'sonner';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '../ui/form';
import { useLanguage } from '../../context/LanguageContext';

export const ContactForm = ({ onSuccess }: { onSuccess?: () => void }) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { t } = useLanguage();

  const formSchema = z.object({
    name: z.string().min(2, {
      message: t('contact.form.nameMin'),
    }),
    email: z.string().email({
      message: t('contact.form.emailInvalid'),
    }),
    subject: z.string().min(5, {
      message: t('contact.form.subjectMin'),
    }),
    message: z.string().min(10, {
      message: t('contact.form.messageMin'),
    }),
  });

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      message: "",
    },
  });

  function onSubmit() {
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      toast.success(t('contact.form.successTitle'), {
        description: t('contact.form.successDesc'),
      });
      form.reset();
      setIsSubmitting(false);
      if (onSuccess) {
        onSuccess();
      }
    }, 1500);
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t('contact.form.name')}</FormLabel>
              <FormControl>
                <Input placeholder={t('contact.form.namePlaceholder')} {...field} className="bg-secondary dark:bg-background border-input focus-visible:ring-brand-red" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t('contact.form.email')}</FormLabel>
              <FormControl>
                <Input placeholder={t('contact.form.emailPlaceholder')} {...field} className="bg-secondary dark:bg-background border-input focus-visible:ring-brand-red" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        
        <FormField
          control={form.control}
          name="subject"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t('contact.form.subject')}</FormLabel>
              <FormControl>
                <Input placeholder={t('contact.form.subjectPlaceholder')} {...field} className="bg-secondary dark:bg-background border-input focus-visible:ring-brand-red" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        
        <FormField
          control={form.control}
          name="message"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t('contact.form.message')}</FormLabel>
              <FormControl>
                <Textarea 
                  placeholder={t('contact.form.messagePlaceholder')}
                  className="min-h-[150px] bg-secondary dark:bg-background border-input focus-visible:ring-brand-red" 
                  {...field} 
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        
        <Button 
          type="submit" 
          disabled={isSubmitting}
          className="w-full bg-brand-red hover:bg-brand-red-hover text-white font-bold py-6"
        >
          {isSubmitting ? t('contact.form.submitting') : t('contact.form.submit')}
        </Button>
      </form>
    </Form>
  );
};