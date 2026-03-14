import React, { useState } from 'react';
import { ThumbsUp, ThumbsDown, Reply, Flag, MoreVertical, Star, Heart } from 'lucide-react';

interface Comment {
  id: string;
  author: string;
  avatar?: string;
  content: string;
  timestamp: string;
  likes?: number;
  dislikes?: number;
  replies?: Comment[];
  isVerified?: boolean;
}

interface CommentProps {
  comment: Comment;
  onReply?: (commentId: string) => void;
  onLike?: (commentId: string) => void;
  onDislike?: (commentId: string) => void;
  onFlag?: (commentId: string) => void;
  depth?: number;
}

/**
 * CommentItem - Single comment component
 */
export const CommentItem = ({
  comment,
  onReply,
  onLike,
  onDislike,
  onFlag,
  depth = 0,
}: CommentProps) => {
  const [showReplies, setShowReplies] = useState(false);

  return (
    <div className={`${depth > 0 ? 'ml-12' : ''}`}>
      <div className="flex gap-3">
        {/* Avatar */}
        <div className="w-10 h-10 rounded-full bg-gray-200 dark:bg-gray-700 flex-shrink-0 overflow-hidden">
          {comment.avatar ? (
            <img
              src={comment.avatar}
              alt={comment.author}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-gray-400 font-bold">
              {comment.author.charAt(0).toUpperCase()}
            </div>
          )}
        </div>

        {/* Content */}
        <div className="flex-1">
          <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-3">
            <div className="flex items-center gap-2 mb-2">
              <span className="font-bold text-gray-900 dark:text-white">
                {comment.author}
              </span>
              {comment.isVerified && (
                <span className="px-2 py-0.5 bg-gradient-to-r from-[#D3000D] to-[#D70025] text-white text-xs font-bold rounded">
                  VERIFIED
                </span>
              )}
              <span className="text-xs text-gray-500 dark:text-gray-500">
                {comment.timestamp}
              </span>
            </div>

            <p className="text-sm text-gray-700 dark:text-gray-300">
              {comment.content}
            </p>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-4 mt-2 text-sm">
            <button
              onClick={() => onLike?.(comment.id)}
              className="flex items-center gap-1 text-gray-600 dark:text-gray-400 hover:text-[#D3000D] dark:hover:text-[#D70025] transition-colors"
            >
              <ThumbsUp size={14} />
              {comment.likes !== undefined && (
                <span className="font-medium">{comment.likes}</span>
              )}
            </button>

            <button
              onClick={() => onDislike?.(comment.id)}
              className="flex items-center gap-1 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
            >
              <ThumbsDown size={14} />
              {comment.dislikes !== undefined && (
                <span className="font-medium">{comment.dislikes}</span>
              )}
            </button>

            <button
              onClick={() => onReply?.(comment.id)}
              className="flex items-center gap-1 text-gray-600 dark:text-gray-400 hover:text-[#D3000D] dark:hover:text-[#D70025] transition-colors"
            >
              <Reply size={14} />
              <span className="font-medium">Reply</span>
            </button>

            <button
              onClick={() => onFlag?.(comment.id)}
              className="flex items-center gap-1 text-gray-600 dark:text-gray-400 hover:text-red-600 dark:hover:text-red-400 transition-colors ml-auto"
            >
              <Flag size={14} />
            </button>
          </div>

          {/* Replies */}
          {comment.replies && comment.replies.length > 0 && (
            <div className="mt-4">
              <button
                onClick={() => setShowReplies(!showReplies)}
                className="text-sm font-medium text-[#D3000D] dark:text-[#D70025] hover:underline"
              >
                {showReplies ? 'Hide' : 'View'} {comment.replies.length}{' '}
                {comment.replies.length === 1 ? 'reply' : 'replies'}
              </button>

              {showReplies && (
                <div className="mt-4 space-y-4">
                  {comment.replies.map((reply) => (
                    <CommentItem
                      key={reply.id}
                      comment={reply}
                      onReply={onReply}
                      onLike={onLike}
                      onDislike={onDislike}
                      onFlag={onFlag}
                      depth={depth + 1}
                    />
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

/**
 * CommentList - List of comments (NovaNews articles)
 */
export const CommentList = ({
  comments,
  onReply,
  onLike,
  onDislike,
  onFlag,
}: {
  comments: Comment[];
  onReply?: (commentId: string) => void;
  onLike?: (commentId: string) => void;
  onDislike?: (commentId: string) => void;
  onFlag?: (commentId: string) => void;
}) => {
  return (
    <div className="space-y-6">
      <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
        Comments ({comments.length})
      </h3>

      {comments.map((comment) => (
        <CommentItem
          key={comment.id}
          comment={comment}
          onReply={onReply}
          onLike={onLike}
          onDislike={onDislike}
          onFlag={onFlag}
        />
      ))}
    </div>
  );
};

/**
 * CommentForm - Comment input form
 */
export const CommentForm = ({
  onSubmit,
  placeholder = 'Write a comment...',
  showAvatar = true,
  autoFocus = false,
}: {
  onSubmit: (content: string) => void;
  placeholder?: string;
  showAvatar?: boolean;
  autoFocus?: boolean;
}) => {
  const [content, setContent] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (content.trim()) {
      onSubmit(content);
      setContent('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-3">
      {showAvatar && (
        <div className="w-10 h-10 rounded-full bg-gray-200 dark:bg-gray-700 flex-shrink-0 flex items-center justify-center text-gray-400 font-bold">
          U
        </div>
      )}

      <div className="flex-1">
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder={placeholder}
          autoFocus={autoFocus}
          rows={3}
          className="w-full px-4 py-3 bg-white dark:bg-card border border-gray-300 dark:border-border rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-[#D3000D] dark:focus:ring-[#D70025] text-gray-900 dark:text-white placeholder:text-gray-500"
        />

        <div className="flex items-center justify-end gap-2 mt-2">
          <button
            type="button"
            onClick={() => setContent('')}
            className="px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors font-medium"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={!content.trim()}
            className="px-6 py-2 bg-gradient-to-r from-[#D3000D] to-[#D70025] text-white rounded-lg hover:shadow-md transition-shadow font-medium disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Post Comment
          </button>
        </div>
      </div>
    </form>
  );
};

/**
 * Review - Product/service review (NovaNews subscriptions)
 */
export const Review = ({
  review,
  onHelpful,
}: {
  review: {
    id: string;
    author: string;
    avatar?: string;
    rating: number;
    title: string;
    content: string;
    date: string;
    verified?: boolean;
    helpful?: number;
  };
  onHelpful?: (reviewId: string) => void;
}) => {
  return (
    <div className="bg-white dark:bg-card border border-gray-200 dark:border-border rounded-lg p-6">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-gray-200 dark:bg-gray-700 overflow-hidden">
            {review.avatar ? (
              <img
                src={review.avatar}
                alt={review.author}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-gray-400 font-bold">
                {review.author.charAt(0).toUpperCase()}
              </div>
            )}
          </div>

          <div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-gray-900 dark:text-white">
                {review.author}
              </span>
              {review.verified && (
                <span className="px-2 py-0.5 bg-green-100 dark:bg-green-900/20 text-green-600 dark:text-green-400 text-xs font-bold rounded">
                  VERIFIED PURCHASE
                </span>
              )}
            </div>
            <div className="flex items-center gap-2 mt-1">
              <div className="flex gap-0.5">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    size={16}
                    className={
                      star <= review.rating
                        ? 'text-yellow-400 fill-current'
                        : 'text-gray-300 dark:text-gray-600'
                    }
                  />
                ))}
              </div>
              <span className="text-xs text-gray-500 dark:text-gray-500">
                {review.date}
              </span>
            </div>
          </div>
        </div>
      </div>

      <h4 className="font-bold text-gray-900 dark:text-white mb-2">
        {review.title}
      </h4>

      <p className="text-sm text-gray-700 dark:text-gray-300 mb-4">
        {review.content}
      </p>

      <div className="flex items-center gap-2 text-sm">
        <button
          onClick={() => onHelpful?.(review.id)}
          className="flex items-center gap-1 text-gray-600 dark:text-gray-400 hover:text-[#D3000D] dark:hover:text-[#D70025] transition-colors"
        >
          <ThumbsUp size={14} />
          <span>Helpful</span>
          {review.helpful !== undefined && review.helpful > 0 && (
            <span className="font-medium">({review.helpful})</span>
          )}
        </button>
      </div>
    </div>
  );
};

/**
 * ReviewList - List of reviews
 */
export const ReviewList = ({
  reviews,
  onHelpful,
}: {
  reviews: Array<{
    id: string;
    author: string;
    avatar?: string;
    rating: number;
    title: string;
    content: string;
    date: string;
    verified?: boolean;
    helpful?: number;
  }>;
  onHelpful?: (reviewId: string) => void;
}) => {
  return (
    <div className="space-y-4">
      {reviews.map((review) => (
        <Review key={review.id} review={review} onHelpful={onHelpful} />
      ))}
    </div>
  );
};

/**
 * RatingDistribution - Rating breakdown (NovaNews)
 */
export const RatingDistribution = ({
  ratings,
}: {
  ratings: {
    5: number;
    4: number;
    3: number;
    2: number;
    1: number;
  };
}) => {
  const total = Object.values(ratings).reduce((sum, count) => sum + count, 0);
  const average =
    Object.entries(ratings).reduce((sum, [star, count]) => sum + parseInt(star) * count, 0) /
    total;

  return (
    <div className="bg-white dark:bg-card border border-gray-200 dark:border-border rounded-lg p-6">
      <div className="text-center mb-6">
        <div className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
          {average.toFixed(1)}
        </div>
        <div className="flex items-center justify-center gap-1 mb-2">
          {[1, 2, 3, 4, 5].map((star) => (
            <Star
              key={star}
              size={20}
              className={
                star <= Math.round(average)
                  ? 'text-yellow-400 fill-current'
                  : 'text-gray-300 dark:text-gray-600'
              }
            />
          ))}
        </div>
        <p className="text-sm text-gray-600 dark:text-gray-400">
          Based on {total} reviews
        </p>
      </div>

      <div className="space-y-2">
        {[5, 4, 3, 2, 1].map((star) => {
          const count = ratings[star as keyof typeof ratings];
          const percentage = total > 0 ? (count / total) * 100 : 0;

          return (
            <div key={star} className="flex items-center gap-3">
              <div className="flex items-center gap-1 w-12">
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  {star}
                </span>
                <Star size={12} className="text-yellow-400 fill-current" />
              </div>

              <div className="flex-1 h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-[#D3000D] to-[#D70025]"
                  style={{ width: `${percentage}%` }}
                />
              </div>

              <span className="text-sm text-gray-600 dark:text-gray-400 w-12 text-right">
                {count}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

/**
 * TestimonialCard - Testimonial display (NovaNews)
 */
export const TestimonialCard = ({
  testimonial,
}: {
  testimonial: {
    content: string;
    author: string;
    role: string;
    avatar?: string;
    rating?: number;
  };
}) => {
  return (
    <div className="bg-white dark:bg-card border border-gray-200 dark:border-border rounded-lg p-6">
      {testimonial.rating && (
        <div className="flex gap-0.5 mb-4">
          {[1, 2, 3, 4, 5].map((star) => (
            <Star
              key={star}
              size={16}
              className={
                star <= testimonial.rating!
                  ? 'text-yellow-400 fill-current'
                  : 'text-gray-300 dark:text-gray-600'
              }
            />
          ))}
        </div>
      )}

      <p className="text-gray-700 dark:text-gray-300 mb-6 italic">
        "{testimonial.content}"
      </p>

      <div className="flex items-center gap-3">
        <div className="w-12 h-12 rounded-full bg-gray-200 dark:bg-gray-700 overflow-hidden">
          {testimonial.avatar ? (
            <img
              src={testimonial.avatar}
              alt={testimonial.author}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-gray-400 font-bold">
              {testimonial.author.charAt(0).toUpperCase()}
            </div>
          )}
        </div>

        <div>
          <p className="font-bold text-gray-900 dark:text-white">
            {testimonial.author}
          </p>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            {testimonial.role}
          </p>
        </div>
      </div>
    </div>
  );
};
