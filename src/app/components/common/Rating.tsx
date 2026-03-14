import React, { useState } from 'react';
import { Star, Heart, ThumbsUp, ThumbsDown } from 'lucide-react';

interface RatingProps {
  value: number;
  max?: number;
  size?: 'sm' | 'md' | 'lg';
  icon?: 'star' | 'heart';
  variant?: 'filled' | 'outlined';
  readonly?: boolean;
  onChange?: (value: number) => void;
  showValue?: boolean;
  allowHalf?: boolean;
  color?: 'red' | 'yellow' | 'gray';
}

/**
 * Rating - Star/heart rating with NovaNews branding
 */
export const Rating = ({
  value,
  max = 5,
  size = 'md',
  icon = 'star',
  variant = 'filled',
  readonly = false,
  onChange,
  showValue = false,
  allowHalf = false,
  color = 'yellow',
}: RatingProps) => {
  const [hoverValue, setHoverValue] = useState<number | null>(null);

  const sizes = {
    sm: 16,
    md: 20,
    lg: 24,
  };

  const colors = {
    filled: {
      red: 'text-[#D3000D] dark:text-[#D70025]',
      yellow: 'text-yellow-400',
      gray: 'text-gray-400 dark:text-gray-500',
    },
    outlined: {
      red: 'text-gray-300 dark:text-gray-600',
      yellow: 'text-gray-300 dark:text-gray-600',
      gray: 'text-gray-300 dark:text-gray-600',
    },
  };

  const getFilledColor = (itemValue: number) => {
    const displayValue = hoverValue !== null ? hoverValue : value;
    
    if (allowHalf) {
      if (itemValue <= displayValue) return colors.filled[color];
      if (itemValue - 0.5 <= displayValue) return colors.filled[color];
      return colors.outlined[color];
    }
    
    return itemValue <= displayValue ? colors.filled[color] : colors.outlined[color];
  };

  const handleClick = (itemValue: number) => {
    if (!readonly && onChange) {
      onChange(itemValue);
    }
  };

  const handleMouseMove = (itemValue: number, e: React.MouseEvent<HTMLButtonElement>) => {
    if (readonly || !allowHalf) return;
    
    const rect = e.currentTarget.getBoundingClientRect();
    const percent = (e.clientX - rect.left) / rect.width;
    const halfValue = percent < 0.5 ? itemValue - 0.5 : itemValue;
    setHoverValue(halfValue);
  };

  const IconComponent = icon === 'heart' ? Heart : Star;

  return (
    <div className="flex items-center gap-2">
      <div className={`flex items-center ${readonly ? '' : 'gap-1'}`}>
        {Array.from({ length: max }, (_, index) => {
          const itemValue = index + 1;
          const displayValue = hoverValue !== null ? hoverValue : value;
          
          return (
            <button
              key={index}
              onClick={() => handleClick(itemValue)}
              onMouseEnter={() => !readonly && setHoverValue(itemValue)}
              onMouseMove={(e) => handleMouseMove(itemValue, e)}
              onMouseLeave={() => setHoverValue(null)}
              disabled={readonly}
              className={`transition-all ${readonly ? 'cursor-default' : 'cursor-pointer hover:scale-110'}`}
            >
              <IconComponent
                size={sizes[size]}
                className={getFilledColor(itemValue)}
                fill={itemValue <= displayValue || (allowHalf && itemValue - 0.5 <= displayValue) ? 'currentColor' : 'none'}
              />
            </button>
          );
        })}
      </div>

      {showValue && (
        <span className="text-sm font-medium text-gray-600 dark:text-gray-400">
          {value.toFixed(allowHalf ? 1 : 0)} / {max}
        </span>
      )}
    </div>
  );
};

/**
 * StarRating - Simple star rating
 */
export const StarRating = ({
  rating,
  max = 5,
  size = 'md',
  readonly = true,
}: {
  rating: number;
  max?: number;
  size?: 'sm' | 'md' | 'lg';
  readonly?: boolean;
}) => {
  return (
    <Rating
      value={rating}
      max={max}
      size={size}
      icon="star"
      readonly={readonly}
      color="yellow"
    />
  );
};

/**
 * HeartRating - Heart-based rating (like/love)
 */
export const HeartRating = ({
  rating,
  max = 5,
  onChange,
}: {
  rating: number;
  max?: number;
  onChange?: (value: number) => void;
}) => {
  return (
    <Rating
      value={rating}
      max={max}
      icon="heart"
      color="red"
      onChange={onChange}
      readonly={!onChange}
    />
  );
};

/**
 * RatingDisplay - Rating with count and average
 */
export const RatingDisplay = ({
  average,
  count,
  max = 5,
  showBreakdown = false,
  breakdown,
}: {
  average: number;
  count: number;
  max?: number;
  showBreakdown?: boolean;
  breakdown?: Array<{ stars: number; count: number }>;
}) => {
  return (
    <div className="space-y-3">
      <div className="flex items-center gap-3">
        <StarRating rating={average} max={max} size="md" />
        <div>
          <p className="text-lg font-bold text-gray-900 dark:text-white">
            {average.toFixed(1)}
          </p>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            {count.toLocaleString()} {count === 1 ? 'review' : 'reviews'}
          </p>
        </div>
      </div>

      {showBreakdown && breakdown && (
        <div className="space-y-2">
          {breakdown.sort((a, b) => b.stars - a.stars).map((item) => (
            <div key={item.stars} className="flex items-center gap-3">
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300 w-16">
                {item.stars} stars
              </span>
              <div className="flex-1 h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                <div
                  className="h-full bg-yellow-400 transition-all"
                  style={{ width: `${(item.count / count) * 100}%` }}
                />
              </div>
              <span className="text-sm text-gray-600 dark:text-gray-400 w-12 text-right">
                {item.count}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

/**
 * ThumbsRating - Thumbs up/down rating
 */
export const ThumbsRating = ({
  upvotes,
  downvotes,
  userVote,
  onVote,
  size = 'md',
}: {
  upvotes: number;
  downvotes: number;
  userVote?: 'up' | 'down' | null;
  onVote?: (vote: 'up' | 'down') => void;
  size?: 'sm' | 'md' | 'lg';
}) => {
  const sizes = {
    sm: 16,
    md: 20,
    lg: 24,
  };

  const handleVote = (vote: 'up' | 'down') => {
    if (onVote) {
      onVote(vote);
    }
  };

  return (
    <div className="flex items-center gap-4">
      <button
        onClick={() => handleVote('up')}
        className={`flex items-center gap-2 px-3 py-1.5 rounded-lg transition-all ${
          userVote === 'up'
            ? 'bg-green-100 dark:bg-green-900/20 text-green-600 dark:text-green-400'
            : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700'
        }`}
      >
        <ThumbsUp
          size={sizes[size]}
          fill={userVote === 'up' ? 'currentColor' : 'none'}
        />
        <span className="text-sm font-medium">{upvotes.toLocaleString()}</span>
      </button>

      <button
        onClick={() => handleVote('down')}
        className={`flex items-center gap-2 px-3 py-1.5 rounded-lg transition-all ${
          userVote === 'down'
            ? 'bg-red-100 dark:bg-red-900/20 text-red-600 dark:text-red-400'
            : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700'
        }`}
      >
        <ThumbsDown
          size={sizes[size]}
          fill={userVote === 'down' ? 'currentColor' : 'none'}
        />
        <span className="text-sm font-medium">{downvotes.toLocaleString()}</span>
      </button>
    </div>
  );
};

/**
 * SimpleThumbsRating - Compact thumbs rating
 */
export const SimpleThumbsRating = ({
  score,
  userVote,
  onVote,
}: {
  score: number;
  userVote?: 'up' | 'down' | null;
  onVote?: (vote: 'up' | 'down') => void;
}) => {
  return (
    <div className="flex items-center gap-2">
      <button
        onClick={() => onVote?.('up')}
        className={`p-1.5 rounded transition-colors ${
          userVote === 'up'
            ? 'text-green-600 dark:text-green-400'
            : 'text-gray-400 hover:text-green-600 dark:hover:text-green-400'
        }`}
      >
        <ThumbsUp size={18} fill={userVote === 'up' ? 'currentColor' : 'none'} />
      </button>

      <span className={`text-sm font-bold ${
        score > 0 
          ? 'text-green-600 dark:text-green-400' 
          : score < 0 
          ? 'text-red-600 dark:text-red-400' 
          : 'text-gray-600 dark:text-gray-400'
      }`}>
        {score > 0 ? '+' : ''}{score}
      </span>

      <button
        onClick={() => onVote?.('down')}
        className={`p-1.5 rounded transition-colors ${
          userVote === 'down'
            ? 'text-red-600 dark:text-red-400'
            : 'text-gray-400 hover:text-red-600 dark:hover:text-red-400'
        }`}
      >
        <ThumbsDown size={18} fill={userVote === 'down' ? 'currentColor' : 'none'} />
      </button>
    </div>
  );
};

/**
 * ReviewCard - Review with rating
 */
export const ReviewCard = ({
  author,
  avatar,
  rating,
  date,
  title,
  content,
  helpful,
  onHelpful,
}: {
  author: string;
  avatar?: string;
  rating: number;
  date: string;
  title?: string;
  content: string;
  helpful?: { yes: number; no: number; userVote?: 'yes' | 'no' };
  onHelpful?: (vote: 'yes' | 'no') => void;
}) => {
  return (
    <div className="bg-white dark:bg-card border border-gray-200 dark:border-border rounded-lg p-6 space-y-4">
      {/* Header */}
      <div className="flex items-start gap-3">
        {avatar && (
          <img src={avatar} alt={author} className="w-10 h-10 rounded-full object-cover" />
        )}
        <div className="flex-1">
          <div className="flex items-center justify-between mb-1">
            <h4 className="font-bold text-gray-900 dark:text-white">{author}</h4>
            <span className="text-sm text-gray-500 dark:text-gray-400">{date}</span>
          </div>
          <StarRating rating={rating} size="sm" />
        </div>
      </div>

      {/* Content */}
      {title && (
        <h3 className="font-bold text-gray-900 dark:text-white">{title}</h3>
      )}
      <p className="text-gray-700 dark:text-gray-300 leading-relaxed">{content}</p>

      {/* Helpful */}
      {helpful && (
        <div className="flex items-center gap-3 pt-3 border-t border-gray-200 dark:border-border">
          <span className="text-sm text-gray-600 dark:text-gray-400">
            Was this helpful?
          </span>
          <div className="flex items-center gap-2">
            <button
              onClick={() => onHelpful?.('yes')}
              className={`flex items-center gap-1 px-2 py-1 rounded text-sm transition-colors ${
                helpful.userVote === 'yes'
                  ? 'bg-green-100 dark:bg-green-900/20 text-green-600 dark:text-green-400'
                  : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800'
              }`}
            >
              <ThumbsUp size={14} />
              <span>{helpful.yes}</span>
            </button>
            <button
              onClick={() => onHelpful?.('no')}
              className={`flex items-center gap-1 px-2 py-1 rounded text-sm transition-colors ${
                helpful.userVote === 'no'
                  ? 'bg-red-100 dark:bg-red-900/20 text-red-600 dark:text-red-400'
                  : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800'
              }`}
            >
              <ThumbsDown size={14} />
              <span>{helpful.no}</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
