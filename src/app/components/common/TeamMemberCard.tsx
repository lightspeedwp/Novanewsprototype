import React from 'react';
import { Mail, Phone, Linkedin, Facebook, Instagram } from 'lucide-react';

export interface TeamMember {
  name: string;
  role: string;
  bio?: string;
  image?: string;
  email?: string;
  phone?: string;
  social?: {
    linkedin?: string;
    facebook?: string;
    instagram?: string;
  };
}

interface TeamMemberCardProps {
  member: TeamMember;
  variant?: 'default' | 'compact' | 'minimal';
}

/**
 * TeamMemberCard - Beautiful team member card with NovaNews branding
 */
export const TeamMemberCard = ({ member, variant = 'default' }: TeamMemberCardProps) => {
  if (variant === 'minimal') {
    return (
      <div className="text-center">
        <div className="relative w-32 h-32 mx-auto mb-4">
          {member.image ? (
            <img
              src={member.image}
              alt={member.name}
              className="w-full h-full rounded-full object-cover border-4 border-[#D3000D] dark:border-[#D70025]"
              loading="lazy"
              decoding="async"
            />
          ) : (
            <div className="w-full h-full rounded-full bg-gradient-to-br from-[#D3000D] to-[#D70025] flex items-center justify-center text-white text-3xl font-bold">
              {member.name.charAt(0)}
            </div>
          )}
        </div>
        <h3 className="font-heading font-bold text-lg text-[#09082F] dark:text-white mb-1">
          {member.name}
        </h3>
        <p className="text-sm text-[#D3000D] dark:text-[#D70025] font-medium">
          {member.role}
        </p>
      </div>
    );
  }

  if (variant === 'compact') {
    return (
      <div className="flex items-center gap-4 p-4 rounded-lg bg-white dark:bg-card border border-gray-200 dark:border-border hover:border-[#D3000D]/30 dark:hover:border-[#D70025]/30 hover:shadow-md dark:hover:shadow-[var(--shadow-dark-300)] transition-all">
        <div className="flex-shrink-0">
          {member.image ? (
            <img
              src={member.image}
              alt={member.name}
              className="w-16 h-16 rounded-full object-cover border-2 border-[#D3000D] dark:border-[#D70025]"
              loading="lazy"
              decoding="async"
            />
          ) : (
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#D3000D] to-[#D70025] flex items-center justify-center text-white text-xl font-bold">
              {member.name.charAt(0)}
            </div>
          )}
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-heading font-bold text-[#09082F] dark:text-white truncate">
            {member.name}
          </h3>
          <p className="text-sm text-[#D3000D] dark:text-[#D70025] font-medium mb-2">
            {member.role}
          </p>
          {(member.email || member.phone) && (
            <div className="flex gap-2">
              {member.email && (
                <a
                  href={`mailto:${member.email}`}
                  className="text-gray-400 hover:text-[#D3000D] dark:hover:text-[#D70025] transition-colors"
                  title="Email"
                >
                  <Mail size={14} />
                </a>
              )}
              {member.phone && (
                <a
                  href={`tel:${member.phone}`}
                  className="text-gray-400 hover:text-[#D3000D] dark:hover:text-[#D70025] transition-colors"
                  title="Phone"
                >
                  <Phone size={14} />
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    );
  }

  // Default variant
  return (
    <div className="bg-white dark:bg-card rounded-xl overflow-hidden shadow-md dark:shadow-[var(--shadow-dark-300)] hover:shadow-xl dark:hover:shadow-[var(--shadow-dark-500)] transition-all group border border-gray-100 dark:border-border">
      {/* Image */}
      <div className="relative overflow-hidden bg-gradient-to-br from-[#D3000D] to-[#D70025] aspect-square">
        {member.image ? (
          <img
            src={member.image}
            alt={member.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            loading="lazy"
            decoding="async"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-white text-6xl font-bold">
            {member.name.charAt(0)}
          </div>
        )}
        {/* Gradient overlay on hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="mb-4">
          <h3 className="font-heading font-bold text-xl text-[#09082F] dark:text-white mb-1">
            {member.name}
          </h3>
          <p className="text-sm text-[#D3000D] dark:text-[#D70025] font-bold uppercase tracking-wide">
            {member.role}
          </p>
        </div>

        {member.bio && (
          <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed mb-4">
            {member.bio}
          </p>
        )}

        {/* Contact & Social */}
        <div className="flex flex-wrap gap-3">
          {member.email && (
            <a
              href={`mailto:${member.email}`}
              className="flex items-center gap-2 text-xs text-gray-600 dark:text-gray-400 hover:text-[#D3000D] dark:hover:text-[#D70025] transition-colors"
            >
              <Mail size={14} />
              <span className="hidden sm:inline">Email</span>
            </a>
          )}
          {member.phone && (
            <a
              href={`tel:${member.phone}`}
              className="flex items-center gap-2 text-xs text-gray-600 dark:text-gray-400 hover:text-[#D3000D] dark:hover:text-[#D70025] transition-colors"
            >
              <Phone size={14} />
              <span className="hidden sm:inline">Call</span>
            </a>
          )}
        </div>

        {/* Social Links */}
        {member.social && (
          <div className="flex gap-2 mt-4 pt-4 border-t border-gray-200 dark:border-border">
            {member.social.linkedin && (
              <a
                href={member.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-gray-600 dark:text-gray-400 hover:bg-[#D3000D] hover:text-white dark:hover:bg-[#D70025] transition-colors"
                title="LinkedIn"
              >
                <Linkedin size={14} />
              </a>
            )}
            {member.social.facebook && (
              <a
                href={member.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-gray-600 dark:text-gray-400 hover:bg-[#D3000D] hover:text-white dark:hover:bg-[#D70025] transition-colors"
                title="Facebook"
              >
                <Facebook size={14} />
              </a>
            )}
            {member.social.instagram && (
              <a
                href={member.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-gray-600 dark:text-gray-400 hover:bg-[#D3000D] hover:text-white dark:hover:bg-[#D70025] transition-colors"
                title="Instagram"
              >
                <Instagram size={14} />
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

/**
 * TeamGrid - Grid of team member cards
 */
export const TeamGrid = ({
  members,
  variant = 'default',
  columns = 3,
}: {
  members: TeamMember[];
  variant?: 'default' | 'compact' | 'minimal';
  columns?: 2 | 3 | 4;
}) => {
  const gridCols = {
    2: 'grid-cols-1 md:grid-cols-2',
    3: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
    4: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4',
  };

  return (
    <div className={`grid ${gridCols[columns]} gap-6`}>
      {members.map((member, index) => (
        <TeamMemberCard key={index} member={member} variant={variant} />
      ))}
    </div>
  );
};

/**
 * TeamSection - Full section with header
 */
export const TeamSection = ({
  title,
  subtitle,
  members,
  variant = 'default',
  columns = 3,
}: {
  title: string;
  subtitle?: string;
  members: TeamMember[];
  variant?: 'default' | 'compact' | 'minimal';
  columns?: 2 | 3 | 4;
}) => {
  return (
    <section className="py-16 md:py-20 bg-white dark:bg-background">
      <div className="alignwide">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="w-1 h-8 bg-gradient-to-b from-[#D3000D] to-[#D70025] rounded-full"></div>
            <h2 className="text-3xl md:text-4xl font-bold text-[#09082F] dark:text-white font-heading">
              {title}
            </h2>
          </div>
          {subtitle && (
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              {subtitle}
            </p>
          )}
        </div>

        {/* Team Grid */}
        <TeamGrid members={members} variant={variant} columns={columns} />
      </div>
    </section>
  );
};
