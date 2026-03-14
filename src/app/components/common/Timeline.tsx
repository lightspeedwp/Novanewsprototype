import React from 'react';
import { Clock, CheckCircle, Circle, AlertCircle, XCircle } from 'lucide-react';

interface TimelineItem {
  id: string;
  title: string;
  description?: string;
  timestamp: string;
  status?: 'completed' | 'current' | 'pending' | 'error';
  icon?: React.ReactNode;
  metadata?: string;
}

interface TimelineProps {
  items: TimelineItem[];
  orientation?: 'vertical' | 'horizontal';
  className?: string;
}

/**
 * Timeline - Timeline component with NovaNews branding
 */
export const Timeline = ({
  items,
  orientation = 'vertical',
  className = '',
}: TimelineProps) => {
  const getStatusIcon = (status?: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle size={20} className="text-green-600 dark:text-green-400" />;
      case 'current':
        return <Circle size={20} className="text-[#D3000D] dark:text-[#D70025] fill-current" />;
      case 'error':
        return <XCircle size={20} className="text-red-600 dark:text-red-400" />;
      default:
        return <Circle size={20} className="text-gray-400 dark:text-gray-500" />;
    }
  };

  const getStatusColor = (status?: string) => {
    switch (status) {
      case 'completed':
        return 'border-green-600 dark:border-green-400';
      case 'current':
        return 'border-[#D3000D] dark:border-[#D70025]';
      case 'error':
        return 'border-red-600 dark:border-red-400';
      default:
        return 'border-gray-300 dark:border-gray-600';
    }
  };

  if (orientation === 'horizontal') {
    return (
      <div className={`flex items-start ${className}`}>
        {items.map((item, index) => (
          <React.Fragment key={item.id}>
            <div className="flex flex-col items-center flex-1">
              {/* Icon */}
              <div className={`w-12 h-12 rounded-full border-4 ${getStatusColor(item.status)} bg-white dark:bg-card flex items-center justify-center flex-shrink-0`}>
                {item.icon || getStatusIcon(item.status)}
              </div>

              {/* Content */}
              <div className="mt-4 text-center">
                <p className="font-bold text-gray-900 dark:text-white mb-1">
                  {item.title}
                </p>
                <p className="text-xs text-gray-600 dark:text-gray-400">
                  {item.timestamp}
                </p>
              </div>
            </div>

            {/* Connector */}
            {index < items.length - 1 && (
              <div className={`flex-1 h-1 mt-6 ${
                item.status === 'completed'
                  ? 'bg-gradient-to-r from-green-600 to-green-400'
                  : 'bg-gray-300 dark:bg-gray-600'
              }`} />
            )}
          </React.Fragment>
        ))}
      </div>
    );
  }

  return (
    <div className={`space-y-6 ${className}`}>
      {items.map((item, index) => (
        <div key={item.id} className="flex gap-4">
          {/* Timeline line */}
          <div className="flex flex-col items-center">
            <div className={`w-12 h-12 rounded-full border-4 ${getStatusColor(item.status)} bg-white dark:bg-card flex items-center justify-center flex-shrink-0`}>
              {item.icon || getStatusIcon(item.status)}
            </div>
            {index < items.length - 1 && (
              <div className={`w-1 flex-1 mt-2 ${
                item.status === 'completed'
                  ? 'bg-gradient-to-b from-green-600 to-green-400'
                  : 'bg-gray-300 dark:bg-gray-600'
              }`} style={{ minHeight: '40px' }} />
            )}
          </div>

          {/* Content */}
          <div className="flex-1 pb-6">
            <div className="flex items-start justify-between mb-2">
              <h3 className="font-bold text-gray-900 dark:text-white">
                {item.title}
              </h3>
              <span className="text-xs text-gray-500 dark:text-gray-500 flex-shrink-0 ml-4">
                {item.timestamp}
              </span>
            </div>

            {item.description && (
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                {item.description}
              </p>
            )}

            {item.metadata && (
              <p className="text-xs text-gray-500 dark:text-gray-500">
                {item.metadata}
              </p>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

/**
 * NewsTimeline - News timeline (NovaNews)
 */
export const NewsTimeline = ({
  events,
}: {
  events: Array<{
    id: string;
    title: string;
    description: string;
    time: string;
    category?: string;
    image?: string;
  }>;
}) => {
  return (
    <div className="space-y-6">
      {events.map((event, index) => (
        <div key={event.id} className="flex gap-4">
          {/* Timeline */}
          <div className="flex flex-col items-center">
            <div className="w-3 h-3 rounded-full bg-gradient-to-r from-[#D3000D] to-[#D70025] flex-shrink-0" />
            {index < events.length - 1 && (
              <div className="w-0.5 flex-1 mt-2 bg-gray-300 dark:bg-gray-600" style={{ minHeight: '60px' }} />
            )}
          </div>

          {/* Content */}
          <div className="flex-1 pb-6">
            <div className="bg-white dark:bg-card border border-gray-200 dark:border-border rounded-lg overflow-hidden hover:shadow-md transition-shadow">
              {event.image && (
                <img
                  src={event.image}
                  alt={event.title}
                  className="w-full h-48 object-cover"
                />
              )}

              <div className="p-4">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xs font-bold text-[#D3000D] dark:text-[#D70025]">
                    {event.time}
                  </span>
                  {event.category && (
                    <span className="px-2 py-0.5 bg-gray-100 dark:bg-gray-800 text-xs font-medium text-gray-600 dark:text-gray-400 rounded">
                      {event.category}
                    </span>
                  )}
                </div>

                <h3 className="font-bold text-gray-900 dark:text-white mb-2">
                  {event.title}
                </h3>

                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {event.description}
                </p>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

/**
 * ActivityTimeline - User activity timeline
 */
export const ActivityTimeline = ({
  activities,
}: {
  activities: Array<{
    id: string;
    user: string;
    action: string;
    time: string;
    avatar?: string;
  }>;
}) => {
  return (
    <div className="space-y-4">
      {activities.map((activity, index) => (
        <div key={activity.id} className="flex gap-3">
          {/* Avatar */}
          <div className="flex flex-col items-center">
            <div className="w-10 h-10 rounded-full bg-gray-200 dark:bg-gray-700 flex-shrink-0 overflow-hidden">
              {activity.avatar ? (
                <img
                  src={activity.avatar}
                  alt={activity.user}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-gray-400 text-sm font-bold">
                  {activity.user.charAt(0).toUpperCase()}
                </div>
              )}
            </div>
            {index < activities.length - 1 && (
              <div className="w-0.5 flex-1 mt-2 bg-gray-200 dark:bg-gray-700" style={{ minHeight: '20px' }} />
            )}
          </div>

          {/* Content */}
          <div className="flex-1 pt-1">
            <p className="text-sm text-gray-900 dark:text-white">
              <span className="font-bold">{activity.user}</span> {activity.action}
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">
              {activity.time}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};

/**
 * ProcessTimeline - Process steps timeline
 */
export const ProcessTimeline = ({
  steps,
  currentStep,
}: {
  steps: Array<{
    id: string;
    title: string;
    description: string;
  }>;
  currentStep: number;
}) => {
  return (
    <div className="space-y-6">
      {steps.map((step, index) => {
        const isPast = index < currentStep;
        const isCurrent = index === currentStep;
        const isFuture = index > currentStep;

        return (
          <div key={step.id} className="flex gap-4">
            {/* Timeline */}
            <div className="flex flex-col items-center">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm ${
                  isPast
                    ? 'bg-gradient-to-r from-[#D3000D] to-[#D70025] text-white'
                    : isCurrent
                    ? 'bg-gradient-to-r from-[#D3000D] to-[#D70025] text-white ring-4 ring-[#D3000D]/20'
                    : 'bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-400'
                }`}
              >
                {isPast ? <CheckCircle size={20} /> : index + 1}
              </div>
              {index < steps.length - 1 && (
                <div
                  className={`w-0.5 flex-1 mt-2 ${
                    isPast
                      ? 'bg-gradient-to-b from-[#D3000D] to-[#D70025]'
                      : 'bg-gray-300 dark:bg-gray-600'
                  }`}
                  style={{ minHeight: '40px' }}
                />
              )}
            </div>

            {/* Content */}
            <div className="flex-1 pb-6">
              <h3
                className={`font-bold mb-1 ${
                  isCurrent
                    ? 'text-gray-900 dark:text-white'
                    : 'text-gray-600 dark:text-gray-400'
                }`}
              >
                {step.title}
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {step.description}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
};

/**
 * CompactTimeline - Minimal timeline
 */
export const CompactTimeline = ({
  items,
}: {
  items: Array<{
    id: string;
    label: string;
    time: string;
  }>;
}) => {
  return (
    <div className="space-y-3">
      {items.map((item, index) => (
        <div key={item.id} className="flex items-center gap-3">
          <div className="flex items-center gap-2 flex-shrink-0">
            <div className="w-2 h-2 rounded-full bg-gradient-to-r from-[#D3000D] to-[#D70025]" />
            <span className="text-xs text-gray-500 dark:text-gray-500 w-16">
              {item.time}
            </span>
          </div>
          <p className="text-sm text-gray-900 dark:text-white">{item.label}</p>
        </div>
      ))}
    </div>
  );
};

/**
 * EventTimeline - Event timeline with dates (NovaNews)
 */
export const EventTimeline = ({
  events,
}: {
  events: Array<{
    id: string;
    date: string;
    title: string;
    description: string;
    location?: string;
    isPast?: boolean;
  }>;
}) => {
  return (
    <div className="space-y-8">
      {events.map((event, index) => (
        <div key={event.id} className="flex gap-6">
          {/* Date */}
          <div className="flex flex-col items-center w-20 flex-shrink-0">
            <div
              className={`w-16 h-16 rounded-lg flex flex-col items-center justify-center ${
                event.isPast
                  ? 'bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-400'
                  : 'bg-gradient-to-r from-[#D3000D] to-[#D70025] text-white'
              }`}
            >
              <span className="text-xs font-medium">
                {event.date.split(' ')[0]}
              </span>
              <span className="text-2xl font-bold">
                {event.date.split(' ')[1]}
              </span>
            </div>
            {index < events.length - 1 && (
              <div className="w-0.5 flex-1 mt-4 bg-gray-300 dark:bg-gray-600" style={{ minHeight: '40px' }} />
            )}
          </div>

          {/* Content */}
          <div className="flex-1 pb-8">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
              {event.title}
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
              {event.description}
            </p>
            {event.location && (
              <p className="text-xs text-gray-500 dark:text-gray-500 flex items-center gap-1">
                <Clock size={12} />
                {event.location}
              </p>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

/**
 * OrderTimeline - Order tracking timeline (NovaNews subscriptions)
 */
export const OrderTimeline = ({
  status,
}: {
  status: 'placed' | 'processing' | 'shipped' | 'delivered';
}) => {
  const steps = [
    { id: 'placed', label: 'Order Placed', icon: <CheckCircle size={18} /> },
    { id: 'processing', label: 'Processing', icon: <Clock size={18} /> },
    { id: 'shipped', label: 'Shipped', icon: <CheckCircle size={18} /> },
    { id: 'delivered', label: 'Delivered', icon: <CheckCircle size={18} /> },
  ];

  const statusIndex = steps.findIndex((step) => step.id === status);

  return (
    <div className="flex items-center justify-between">
      {steps.map((step, index) => {
        const isCompleted = index <= statusIndex;
        const isCurrent = index === statusIndex;

        return (
          <React.Fragment key={step.id}>
            <div className="flex flex-col items-center gap-2">
              <div
                className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${
                  isCompleted
                    ? 'bg-gradient-to-r from-[#D3000D] to-[#D70025] text-white'
                    : 'bg-gray-200 dark:bg-gray-700 text-gray-400'
                } ${isCurrent ? 'ring-4 ring-[#D3000D]/20' : ''}`}
              >
                {step.icon}
              </div>
              <p
                className={`text-xs font-medium ${
                  isCompleted
                    ? 'text-gray-900 dark:text-white'
                    : 'text-gray-500 dark:text-gray-500'
                }`}
              >
                {step.label}
              </p>
            </div>

            {index < steps.length - 1 && (
              <div
                className={`flex-1 h-1 mx-2 ${
                  index < statusIndex
                    ? 'bg-gradient-to-r from-[#D3000D] to-[#D70025]'
                    : 'bg-gray-200 dark:bg-gray-700'
                }`}
              />
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
};
