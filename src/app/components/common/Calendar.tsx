import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface CalendarProps {
  value?: Date;
  onChange?: (date: Date) => void;
  minDate?: Date;
  maxDate?: Date;
  disabledDates?: Date[];
  highlightedDates?: Array<{ date: Date; color?: string; label?: string }>;
  showToday?: boolean;
  className?: string;
}

/**
 * Calendar - Date picker calendar with NovaNews branding
 */
export const Calendar = ({
  value,
  onChange,
  minDate,
  maxDate,
  disabledDates = [],
  highlightedDates = [],
  showToday = true,
  className = '',
}: CalendarProps) => {
  const [currentMonth, setCurrentMonth] = useState(
    value ? new Date(value.getFullYear(), value.getMonth(), 1) : new Date()
  );

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const daysInMonth = new Date(
    currentMonth.getFullYear(),
    currentMonth.getMonth() + 1,
    0
  ).getDate();

  const firstDayOfMonth = new Date(
    currentMonth.getFullYear(),
    currentMonth.getMonth(),
    1
  ).getDay();

  const monthNames = [
    'January',
    'February',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October',
    'November',
    'December',
  ];

  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  const handlePreviousMonth = () => {
    setCurrentMonth(
      new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1)
    );
  };

  const handleNextMonth = () => {
    setCurrentMonth(
      new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1)
    );
  };

  const handleDateClick = (day: number) => {
    const selectedDate = new Date(
      currentMonth.getFullYear(),
      currentMonth.getMonth(),
      day
    );

    if (isDateDisabled(selectedDate)) return;

    onChange?.(selectedDate);
  };

  const isDateDisabled = (date: Date) => {
    if (minDate && date < minDate) return true;
    if (maxDate && date > maxDate) return true;
    return disabledDates.some(
      (d) =>
        d.getFullYear() === date.getFullYear() &&
        d.getMonth() === date.getMonth() &&
        d.getDate() === date.getDate()
    );
  };

  const isDateSelected = (day: number) => {
    if (!value) return false;
    return (
      value.getFullYear() === currentMonth.getFullYear() &&
      value.getMonth() === currentMonth.getMonth() &&
      value.getDate() === day
    );
  };

  const isToday = (day: number) => {
    return (
      today.getFullYear() === currentMonth.getFullYear() &&
      today.getMonth() === currentMonth.getMonth() &&
      today.getDate() === day
    );
  };

  const getHighlightedDate = (day: number) => {
    const date = new Date(
      currentMonth.getFullYear(),
      currentMonth.getMonth(),
      day
    );
    return highlightedDates.find(
      (h) =>
        h.date.getFullYear() === date.getFullYear() &&
        h.date.getMonth() === date.getMonth() &&
        h.date.getDate() === date.getDate()
    );
  };

  const days = [];
  for (let i = 0; i < firstDayOfMonth; i++) {
    days.push(null);
  }
  for (let i = 1; i <= daysInMonth; i++) {
    days.push(i);
  }

  return (
    <div className={`bg-white dark:bg-card border border-gray-200 dark:border-border rounded-lg p-4 ${className}`}>
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <button
          onClick={handlePreviousMonth}
          className="p-2 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
        >
          <ChevronLeft size={20} />
        </button>

        <h3 className="font-bold text-gray-900 dark:text-white">
          {monthNames[currentMonth.getMonth()]} {currentMonth.getFullYear()}
        </h3>

        <button
          onClick={handleNextMonth}
          className="p-2 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
        >
          <ChevronRight size={20} />
        </button>
      </div>

      {/* Day names */}
      <div className="grid grid-cols-7 gap-1 mb-2">
        {dayNames.map((day) => (
          <div
            key={day}
            className="text-center text-xs font-medium text-gray-500 dark:text-gray-400 py-2"
          >
            {day}
          </div>
        ))}
      </div>

      {/* Days */}
      <div className="grid grid-cols-7 gap-1">
        {days.map((day, index) => {
          if (day === null) {
            return <div key={`empty-${index}`} />;
          }

          const date = new Date(
            currentMonth.getFullYear(),
            currentMonth.getMonth(),
            day
          );
          const disabled = isDateDisabled(date);
          const selected = isDateSelected(day);
          const isTodayDate = isToday(day);
          const highlighted = getHighlightedDate(day);

          return (
            <button
              key={day}
              onClick={() => handleDateClick(day)}
              disabled={disabled}
              className={`relative h-10 text-sm font-medium rounded-lg transition-all ${
                selected
                  ? 'bg-gradient-to-r from-[#D3000D] to-[#D70025] text-white shadow-md'
                  : isTodayDate && showToday
                  ? 'bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-white'
                  : highlighted
                  ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400'
                  : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
              } ${disabled ? 'opacity-30 cursor-not-allowed' : 'cursor-pointer'}`}
            >
              {day}
              {highlighted && highlighted.label && (
                <span className="absolute -top-1 -right-1 w-2 h-2 bg-[#D3000D] dark:bg-[#D70025] rounded-full" />
              )}
            </button>
          );
        })}
      </div>

      {/* Today button */}
      {showToday && (
        <div className="mt-4 pt-4 border-t border-gray-200 dark:border-border">
          <button
            onClick={() => {
              const now = new Date();
              setCurrentMonth(new Date(now.getFullYear(), now.getMonth(), 1));
              onChange?.(now);
            }}
            className="w-full px-4 py-2 text-sm text-[#D3000D] dark:text-[#D70025] hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors font-medium"
          >
            Today
          </button>
        </div>
      )}
    </div>
  );
};

/**
 * DatePicker - Simple date picker
 */
export const DatePicker = ({
  value,
  onChange,
  placeholder = 'Select date',
}: {
  value?: Date;
  onChange: (date: Date) => void;
  placeholder?: string;
}) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-4 py-2 bg-white dark:bg-card border border-gray-300 dark:border-border text-left rounded-lg hover:border-gray-400 dark:hover:border-gray-600 transition-colors"
      >
        {value ? value.toLocaleDateString() : placeholder}
      </button>

      {isOpen && (
        <>
          <div
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 z-10"
          />
          <div className="absolute top-full left-0 mt-2 z-20">
            <Calendar
              value={value}
              onChange={(date) => {
                onChange(date);
                setIsOpen(false);
              }}
            />
          </div>
        </>
      )}
    </div>
  );
};

/**
 * DateRangePicker - Date range picker
 */
export const DateRangePicker = ({
  startDate,
  endDate,
  onChange,
}: {
  startDate?: Date;
  endDate?: Date;
  onChange: (start: Date, end: Date | null) => void;
}) => {
  const [isSelectingEnd, setIsSelectingEnd] = useState(false);

  const handleDateSelect = (date: Date) => {
    if (!startDate || isSelectingEnd) {
      if (startDate && date < startDate) {
        onChange(date, startDate);
      } else {
        onChange(startDate || date, date);
      }
      setIsSelectingEnd(false);
    } else {
      setIsSelectingEnd(true);
      onChange(startDate, null);
    }
  };

  return (
    <div>
      <div className="flex gap-2 mb-4">
        <div className="flex-1">
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Start Date
          </label>
          <div className="text-sm text-gray-900 dark:text-white">
            {startDate ? startDate.toLocaleDateString() : 'Not selected'}
          </div>
        </div>
        <div className="flex-1">
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            End Date
          </label>
          <div className="text-sm text-gray-900 dark:text-white">
            {endDate ? endDate.toLocaleDateString() : 'Not selected'}
          </div>
        </div>
      </div>

      <Calendar
        value={isSelectingEnd ? endDate : startDate}
        onChange={handleDateSelect}
        minDate={isSelectingEnd && startDate ? startDate : undefined}
      />
    </div>
  );
};

/**
 * EventCalendar - Calendar with events (NovaNews)
 */
export const EventCalendar = ({
  events,
  onEventClick,
}: {
  events: Array<{
    id: string;
    date: Date;
    title: string;
    color?: string;
  }>;
  onEventClick?: (eventId: string) => void;
}) => {
  const [selectedDate, setSelectedDate] = useState<Date>();

  const eventsOnDate = selectedDate
    ? events.filter(
        (e) =>
          e.date.getFullYear() === selectedDate.getFullYear() &&
          e.date.getMonth() === selectedDate.getMonth() &&
          e.date.getDate() === selectedDate.getDate()
      )
    : [];

  const highlightedDates = events.map((e) => ({
    date: e.date,
    color: e.color,
    label: e.title,
  }));

  return (
    <div className="space-y-4">
      <Calendar
        value={selectedDate}
        onChange={setSelectedDate}
        highlightedDates={highlightedDates}
      />

      {eventsOnDate.length > 0 && (
        <div className="space-y-2">
          <h4 className="font-bold text-gray-900 dark:text-white">
            Events on {selectedDate?.toLocaleDateString()}
          </h4>
          {eventsOnDate.map((event) => (
            <button
              key={event.id}
              onClick={() => onEventClick?.(event.id)}
              className="w-full p-3 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-border rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors text-left"
            >
              <div className="flex items-center gap-3">
                <div
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: event.color || '#D3000D' }}
                />
                <span className="font-medium text-gray-900 dark:text-white">
                  {event.title}
                </span>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

/**
 * CompactCalendar - Minimal inline calendar
 */
export const CompactCalendar = ({
  value,
  onChange,
}: {
  value?: Date;
  onChange: (date: Date) => void;
}) => {
  return (
    <Calendar
      value={value}
      onChange={onChange}
      showToday={false}
      className="border-0 p-0"
    />
  );
};
