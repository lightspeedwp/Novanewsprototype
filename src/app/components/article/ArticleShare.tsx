import React from 'react';
import { Facebook, Twitter, Linkedin, MessageCircle, ExternalLink } from 'lucide-react';
import { toast } from 'sonner';
import { copyToClipboard } from '../../utils/clipboard';

interface ArticleShareProps {
  title: string;
  url: string;
}

export const ArticleShare = ({ title, url }: ArticleShareProps) => {
  const handleShare = (platform: string) => {
    switch(platform) {
      case 'Facebook':
        window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`, '_blank');
        break;
      case 'Twitter':
        window.open(`https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`, '_blank');
        break;
      case 'LinkedIn':
        window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`, '_blank');
        break;
      case 'WhatsApp':
        window.open(`https://wa.me/?text=${encodeURIComponent(title + ' ' + url)}`, '_blank');
        break;
      case 'Klipbord':
        copyToClipboard(url);
        toast.success('Skakel gekopieer na klipbord!');
        return;
    }
    toast.info(`Gedeel op ${platform}`);
  };

  return (
    <div className="flex items-center gap-2.5 mt-auto">
      <span className="font-medium text-base text-foreground dark:text-foreground">Deel hierdie artikel:</span>
      <div className="flex gap-2.5">
        <button 
          onClick={() => handleShare('Facebook')} 
          className="w-10 h-10 flex items-center justify-center bg-brand-navy dark:bg-muted text-white rounded-full hover:bg-brand-red transition-colors" 
          title="Deel op Facebook"
        >
          <Facebook size={20} />
        </button>
        <button 
          onClick={() => handleShare('Twitter')} 
          className="w-10 h-10 flex items-center justify-center bg-brand-navy dark:bg-muted text-white rounded-full hover:bg-brand-red transition-colors" 
          title="Deel op X"
        >
          <Twitter size={20} />
        </button>
        <button 
          onClick={() => handleShare('WhatsApp')} 
          className="w-10 h-10 flex items-center justify-center bg-brand-navy dark:bg-muted text-white rounded-full hover:bg-brand-red transition-colors" 
          title="Deel op WhatsApp"
        >
          <MessageCircle size={20} />
        </button>
        <button 
          onClick={() => handleShare('LinkedIn')} 
          className="w-10 h-10 flex items-center justify-center bg-brand-navy dark:bg-muted text-white rounded-full hover:bg-brand-red transition-colors" 
          title="Deel via e-pos"
        >
          <Linkedin size={20} />
        </button>
      </div>
    </div>
  );
};