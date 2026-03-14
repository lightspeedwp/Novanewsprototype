import React, { useState } from 'react';
import { toast } from 'sonner';
import { CheckCircle2 } from 'lucide-react';
import { Button } from '../ui/button';

interface PollOption {
  id: string;
  text: string;
}

interface PollLabels {
  title: string;
  voteButton: string;
  votedButton: string;
  errorSelection: string;
  successTitle: string;
  successDesc: string;
}

interface PollProps {
  question: string;
  options: PollOption[];
  labels: PollLabels;
}

export const Poll: React.FC<PollProps> = ({ question, options, labels }) => {
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [hasVoted, setHasVoted] = useState(false);

  const handleVote = () => {
    if (!selectedOption) {
      toast.error(labels.errorSelection);
      return;
    }
    
    setHasVoted(true);
    toast.success(labels.successTitle, {
      description: labels.successDesc
    });
  };

  return (
    <div className="bg-white dark:bg-custom-base-2 border border-gray-200 dark:border-custom-base-3 overflow-hidden shadow-sm dark:shadow-[var(--shadow-dark-200)] hover:shadow-md dark:hover:shadow-[var(--shadow-dark-300)] transition-shadow">
      <div className="p-5">
        {/* Title with Nova accent */}
        <div className="flex items-center gap-2 mb-4">
          <div className="w-1 h-5 bg-gradient-to-b from-[#D3000D] to-[#D70025]"></div>
          <h3 className="font-heading font-bold text-[#D3000D] dark:text-[#D70025] uppercase tracking-wide text-sm">
            {labels.title}
          </h3>
        </div>
        
        {/* Question */}
        <p className="text-base font-medium text-[#09082F] dark:text-white mb-4 font-inter leading-normal">
          {question}
        </p>
        
        {/* Options */}
        <div className="space-y-2.5 mb-5">
          {options.map((option) => (
            <label
              key={option.id}
              className={`flex items-start gap-3 cursor-pointer p-3 transition-all duration-200 ${
                hasVoted 
                  ? 'bg-gray-50 dark:bg-card cursor-default'
                  : 'hover:bg-red-50 dark:hover:bg-primary/5'
              }`}
            >
              <div className="flex items-center pt-0.5">
                <input
                  type="radio"
                  name="poll-option"
                  value={option.id}
                  checked={selectedOption === option.id}
                  onChange={(e) => !hasVoted && setSelectedOption(e.target.value)}
                  disabled={hasVoted}
                  className="w-5 h-5 text-[#D3000D] border-gray-300 dark:border-gray-600 focus:ring-[#D3000D] focus:ring-2"
                />
              </div>
              <span className="flex-1 text-sm text-gray-700 dark:text-gray-300 font-inter leading-normal">
                {option.text}
              </span>
              {selectedOption === option.id && !hasVoted && (
                <CheckCircle2 size={18} className="text-[#D3000D] dark:text-[#D70025] flex-shrink-0" />
              )}
            </label>
          ))}
        </div>
        
        {/* Vote Button - NovaNews branded */}
        <Button
          onClick={handleVote}
          disabled={hasVoted}
          className={`w-full py-2.5 px-6 font-bold text-sm text-white font-heading uppercase tracking-wide transition-all duration-200 ${
            hasVoted
              ? 'bg-gray-400 dark:bg-gray-600 cursor-not-allowed'
              : 'bg-gradient-to-r from-[#D3000D] to-[#D70025] hover:shadow-lg hover:from-[#B80000] hover:to-[#C00020]'
          }`}
        >
          {hasVoted ? labels.votedButton : labels.voteButton}
        </Button>
      </div>
    </div>
  );
};