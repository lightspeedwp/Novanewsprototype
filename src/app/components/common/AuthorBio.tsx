import React from 'react';
import { Mail, Phone, MapPin, Award, Calendar, BookOpen } from 'lucide-react';
import { Link } from 'react-router';

export interface Author {
  name: string;
  role?: string;
  avatar?: string;
  bio?: string;
  email?: string;
  phone?: string;
  location?: string;
  expertise?: string[];
  articlesCount?: number;
  joinedDate?: string;
  social?: {
    linkedin?: string;
    twitter?: string;
    facebook?: string;
  };
  profileUrl?: string;
}

interface AuthorBioProps {
  author: Author;
  variant?: 'default' | 'compact' | 'inline' | 'card';
  showStats?: boolean;
}

/**
 * AuthorBio - Author biography component with NovaNews branding
 */
export const AuthorBio = ({ author, variant = 'default', showStats = true }: AuthorBioProps) => {
  if (variant === 'inline') {
    return (
      <div className="flex items-center gap-3">
        {author.avatar ? (
          <img
            src={author.avatar}
            alt={author.name}
            className="w-10 h-10 rounded-full object-cover border-2 border-[#D3000D] dark:border-[#D70025]"
          />
        ) : (
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#D3000D] to-[#D70025] flex items-center justify-center text-white font-bold">
            {author.name.charAt(0)}
          </div>
        )}
        <div>
          {author.profileUrl ? (
            <Link
              to={author.profileUrl}
              className="font-bold text-[#09082F] dark:text-white hover:text-[#D3000D] dark:hover:text-[#D70025] transition-colors"
            >
              {author.name}
            </Link>
          ) : (
            <p className="font-bold text-[#09082F] dark:text-white">{author.name}</p>
          )}
          {author.role && (
            <p className="text-xs text-gray-600 dark:text-gray-400">{author.role}</p>
          )}
        </div>
      </div>
    );
  }

  if (variant === 'compact') {
    return (
      <div className="flex items-start gap-4 p-4 bg-gray-50 dark:bg-card rounded-lg border border-gray-200 dark:border-border">
        {author.avatar ? (
          <img
            src={author.avatar}
            alt={author.name}
            className="w-16 h-16 rounded-full object-cover border-2 border-[#D3000D] dark:border-[#D70025] flex-shrink-0"
          />
        ) : (
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#D3000D] to-[#D70025] flex items-center justify-center text-white text-2xl font-bold flex-shrink-0">
            {author.name.charAt(0)}
          </div>
        )}
        <div className="flex-1 min-w-0">
          {author.profileUrl ? (
            <Link
              to={author.profileUrl}
              className="font-heading font-bold text-lg text-[#09082F] dark:text-white hover:text-[#D3000D] dark:hover:text-[#D70025] transition-colors"
            >
              {author.name}
            </Link>
          ) : (
            <h3 className="font-heading font-bold text-lg text-[#09082F] dark:text-white">
              {author.name}
            </h3>
          )}
          {author.role && (
            <p className="text-sm text-[#D3000D] dark:text-[#D70025] font-medium mb-2">
              {author.role}
            </p>
          )}
          {author.bio && (
            <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2">
              {author.bio}
            </p>
          )}
        </div>
      </div>
    );
  }

  if (variant === 'card') {
    return (
      <div className="bg-white dark:bg-card rounded-xl shadow-md dark:shadow-[var(--shadow-dark-300)] overflow-hidden border border-gray-100 dark:border-border">
        {/* Header with gradient */}
        <div className="h-24 bg-gradient-to-r from-[#09082F] to-[#11104D] relative">
          <div className="absolute inset-0 opacity-10">
            <div
              className="w-full h-full"
              style={{
                backgroundImage: `repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(255,255,255,0.1) 10px, rgba(255,255,255,0.1) 20px)`,
              }}
            />
          </div>
        </div>

        <div className="relative px-6 pb-6">
          {/* Avatar */}
          <div className="flex justify-center -mt-12 mb-4">
            {author.avatar ? (
              <img
                src={author.avatar}
                alt={author.name}
                className="w-24 h-24 rounded-full object-cover border-4 border-white dark:border-card shadow-lg"
              />
            ) : (
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-[#D3000D] to-[#D70025] flex items-center justify-center text-white text-3xl font-bold border-4 border-white dark:border-card shadow-lg">
                {author.name.charAt(0)}
              </div>
            )}
          </div>

          {/* Name & Role */}
          <div className="text-center mb-4">
            <h3 className="font-heading font-bold text-xl text-[#09082F] dark:text-white mb-1">
              {author.name}
            </h3>
            {author.role && (
              <p className="text-sm text-[#D3000D] dark:text-[#D70025] font-bold uppercase tracking-wide">
                {author.role}
              </p>
            )}
          </div>

          {/* Bio */}
          {author.bio && (
            <p className="text-sm text-gray-600 dark:text-gray-400 text-center leading-relaxed mb-4">
              {author.bio}
            </p>
          )}

          {/* Stats */}
          {showStats && (author.articlesCount || author.joinedDate) && (
            <div className="flex justify-center gap-4 mb-4 pb-4 border-b border-gray-200 dark:border-border">
              {author.articlesCount !== undefined && (
                <div className="text-center">
                  <div className="font-bold text-lg text-[#D3000D] dark:text-[#D70025]">
                    {author.articlesCount}
                  </div>
                  <div className="text-xs text-gray-500 dark:text-gray-400">Articles</div>
                </div>
              )}
              {author.joinedDate && (
                <div className="text-center">
                  <div className="font-bold text-lg text-[#09082F] dark:text-white">
                    {author.joinedDate}
                  </div>
                  <div className="text-xs text-gray-500 dark:text-gray-400">Joined</div>
                </div>
              )}
            </div>
          )}

          {/* Contact */}
          <div className="space-y-2">
            {author.email && (
              <a
                href={`mailto:${author.email}`}
                className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 hover:text-[#D3000D] dark:hover:text-[#D70025] transition-colors"
              >
                <Mail size={14} />
                {author.email}
              </a>
            )}
            {author.phone && (
              <a
                href={`tel:${author.phone}`}
                className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 hover:text-[#D3000D] dark:hover:text-[#D70025] transition-colors"
              >
                <Phone size={14} />
                {author.phone}
              </a>
            )}
            {author.location && (
              <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                <MapPin size={14} />
                {author.location}
              </div>
            )}
          </div>

          {/* View Profile Button */}
          {author.profileUrl && (
            <Link
              to={author.profileUrl}
              className="mt-4 block w-full text-center py-2 px-4 bg-gradient-to-r from-[#D3000D] to-[#D70025] text-white font-bold rounded-lg hover:shadow-lg transition-shadow"
            >
              View Profile
            </Link>
          )}
        </div>
      </div>
    );
  }

  // Default variant
  return (
    <div className="bg-white dark:bg-card rounded-lg p-6 border border-gray-200 dark:border-border shadow-sm dark:shadow-[var(--shadow-dark-300)]">
      <div className="flex items-start gap-4 mb-4">
        {/* Avatar */}
        {author.avatar ? (
          <img
            src={author.avatar}
            alt={author.name}
            className="w-20 h-20 rounded-full object-cover border-2 border-[#D3000D] dark:border-[#D70025] flex-shrink-0"
          />
        ) : (
          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#D3000D] to-[#D70025] flex items-center justify-center text-white text-2xl font-bold flex-shrink-0">
            {author.name.charAt(0)}
          </div>
        )}

        {/* Name & Role */}
        <div className="flex-1 min-w-0">
          {author.profileUrl ? (
            <Link
              to={author.profileUrl}
              className="font-heading font-bold text-xl text-[#09082F] dark:text-white hover:text-[#D3000D] dark:hover:text-[#D70025] transition-colors"
            >
              {author.name}
            </Link>
          ) : (
            <h3 className="font-heading font-bold text-xl text-[#09082F] dark:text-white">
              {author.name}
            </h3>
          )}
          {author.role && (
            <p className="text-sm text-[#D3000D] dark:text-[#D70025] font-bold uppercase tracking-wide mt-1">
              {author.role}
            </p>
          )}
        </div>
      </div>

      {/* Bio */}
      {author.bio && (
        <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed mb-4">
          {author.bio}
        </p>
      )}

      {/* Expertise */}
      {author.expertise && author.expertise.length > 0 && (
        <div className="mb-4">
          <div className="flex items-center gap-2 mb-2">
            <Award size={14} className="text-[#D3000D] dark:text-[#D70025]" />
            <span className="text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wide">
              Expertise
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            {author.expertise.map((skill, index) => (
              <span
                key={index}
                className="px-3 py-1 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 text-xs font-medium rounded-full"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Stats */}
      {showStats && (author.articlesCount || author.joinedDate) && (
        <div className="flex gap-6 mb-4 pb-4 border-b border-gray-200 dark:border-border">
          {author.articlesCount !== undefined && (
            <div className="flex items-center gap-2">
              <BookOpen size={16} className="text-[#D3000D] dark:text-[#D70025]" />
              <span className="text-sm text-gray-600 dark:text-gray-400">
                <span className="font-bold text-[#09082F] dark:text-white">
                  {author.articlesCount}
                </span>{' '}
                articles
              </span>
            </div>
          )}
          {author.joinedDate && (
            <div className="flex items-center gap-2">
              <Calendar size={16} className="text-[#D3000D] dark:text-[#D70025]" />
              <span className="text-sm text-gray-600 dark:text-gray-400">
                Joined <span className="font-bold text-[#09082F] dark:text-white">{author.joinedDate}</span>
              </span>
            </div>
          )}
        </div>
      )}

      {/* Contact */}
      {(author.email || author.phone || author.location) && (
        <div className="space-y-2">
          {author.email && (
            <a
              href={`mailto:${author.email}`}
              className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 hover:text-[#D3000D] dark:hover:text-[#D70025] transition-colors"
            >
              <Mail size={14} />
              {author.email}
            </a>
          )}
          {author.phone && (
            <a
              href={`tel:${author.phone}`}
              className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 hover:text-[#D3000D] dark:hover:text-[#D70025] transition-colors"
            >
              <Phone size={14} />
              {author.phone}
            </a>
          )}
          {author.location && (
            <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
              <MapPin size={14} />
              {author.location}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
