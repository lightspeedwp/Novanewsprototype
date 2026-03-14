import React, { useState } from 'react';
import { Calendar, Clock, ChevronLeft, ChevronRight } from 'lucide-react';

interface DatePickerProps {
  value?: Date;
  onChange?: (date: Date) => void;
  label?: string;
  placeholder?: string;
  error?: string;
  helperText?: string;
  required?: boolean;
  disabled?: boolean;
  minDate?: Date;
  maxDate?: Date;
  showTime?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

/**
 * DatePicker - Date selection with NovaNews branding
 */
export const DatePicker = ({
  value,
  onChange,
  label,
  placeholder = 'Select date',
  error,
  helperText,
  required = false,
  disabled = false,
  minDate,
  maxDate,
  showTime = false,
  size = 'md',
}: DatePickerProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [currentMonth, setCurrentMonth] = useState(value || new Date());
  const [selectedTime, setSelectedTime] = useState({
    hours: value?.getHours() || 0,
    minutes: value?.getMinutes() || 0,
  });

  const sizes = {
    sm: 'text-sm px-3 py-1.5',
    md: 'text-base px-4 py-2',
    lg: 'text-lg px-5 py-3',
  };

  const formatDate = (date: Date | undefined) => {
    if (!date) return '';
    const options: Intl.DateTimeFormatOptions = {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    };
    if (showTime) {
      options.hour = '2-digit';
      options.minute = '2-digit';
    }
    return date.toLocaleDateString('en-US', options);
  };

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    const days: (number | null)[] = [];

    // Add empty cells for days before month starts
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(null);
    }

    // Add all days in month
    for (let i = 1; i <= daysInMonth; i++) {
      days.push(i);
    }

    return days;
  };

  const handleDateSelect = (day: number) => {
    const newDate = new Date(
      currentMonth.getFullYear(),
      currentMonth.getMonth(),
      day,
      selectedTime.hours,
      selectedTime.minutes
    );

    // Check min/max date constraints
    if (minDate && newDate < minDate) return;
    if (maxDate && newDate > maxDate) return;

    onChange?.(newDate);
    if (!showTime) {
      setIsOpen(false);
    }
  };

  const handleTimeChange = (hours: number, minutes: number) => {
    setSelectedTime({ hours, minutes });
    if (value) {
      const newDate = new Date(value);
      newDate.setHours(hours);
      newDate.setMinutes(minutes);
      onChange?.(newDate);
    }
  };

  const previousMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1));
  };

  const nextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1));
  };

  const isDateDisabled = (day: number) => {
    const date = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
    if (minDate && date < minDate) return true;
    if (maxDate && date > maxDate) return true;
    return false;
  };

  const isToday = (day: number) => {
    const today = new Date();
    return (
      day === today.getDate() &&
      currentMonth.getMonth() === today.getMonth() &&
      currentMonth.getFullYear() === today.getFullYear()
    );
  };

  const isSelected = (day: number) => {
    if (!value) return false;
    return (
      day === value.getDate() &&
      currentMonth.getMonth() === value.getMonth() &&
      currentMonth.getFullYear() === value.getFullYear()
    );
  };

  const days = getDaysInMonth(currentMonth);
  const weekDays = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];

  return (
    <div className="relative">
      {label && (
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          {label}
          {required && <span className="text-[#D3000D] dark:text-[#D70025] ml-1">*</span>}
        </label>
      )}

      <button
        type="button"
        onClick={() => !disabled && setIsOpen(!isOpen)}
        disabled={disabled}
        className={`w-full ${sizes[size]} bg-white dark:bg-card border rounded-lg flex items-center gap-3 transition-all text-left ${
          disabled
            ? 'bg-gray-100 dark:bg-gray-800 cursor-not-allowed opacity-60'
            : error
            ? 'border-red-500 dark:border-red-500'
            : isOpen
            ? 'border-[#D3000D] dark:border-[#D70025] ring-2 ring-[#D3000D]/20 dark:ring-[#D70025]/20'
            : 'border-gray-300 dark:border-border hover:border-gray-400 dark:hover:border-gray-600'
        }`}
      >
        <Calendar size={18} className="text-gray-400" />
        <span className={value ? 'text-gray-900 dark:text-white' : 'text-gray-400'}>
          {value ? formatDate(value) : placeholder}
        </span>
      </button>

      {error && (
        <p className="mt-1 text-sm text-red-600 dark:text-red-400">{error}</p>
      )}

      {helperText && !error && (
        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">{helperText}</p>
      )}

      {isOpen && (
        <div className="absolute z-50 mt-2 bg-white dark:bg-card border border-gray-200 dark:border-border rounded-lg shadow-xl dark:shadow-[var(--shadow-dark-400)] p-4 animate-fade-in">
          {/* Month/Year Navigation */}
          <div className="flex items-center justify-between mb-4">
            <button
              type="button"
              onClick={previousMonth}
              className="p-1 hover:bg-gray-100 dark:hover:bg-gray-800 rounded transition-colors"
            >
              <ChevronLeft size={20} className="text-gray-600 dark:text-gray-400" />
            </button>
            <h3 className="font-bold text-gray-900 dark:text-white">
              {currentMonth.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
            </h3>
            <button
              type="button"
              onClick={nextMonth}
              className="p-1 hover:bg-gray-100 dark:hover:bg-gray-800 rounded transition-colors"
            >
              <ChevronRight size={20} className="text-gray-600 dark:text-gray-400" />
            </button>
          </div>

          {/* Week Days */}
          <div className="grid grid-cols-7 gap-1 mb-2">
            {weekDays.map((day) => (
              <div
                key={day}
                className="text-center text-xs font-medium text-gray-500 dark:text-gray-400 py-1"
              >
                {day}
              </div>
            ))}
          </div>

          {/* Calendar Days */}
          <div className="grid grid-cols-7 gap-1">
            {days.map((day, index) => (
              <button
                key={index}
                type="button"
                onClick={() => day && handleDateSelect(day)}
                disabled={!day || isDateDisabled(day)}
                className={`aspect-square flex items-center justify-center text-sm rounded-lg transition-all ${
                  !day
                    ? 'invisible'
                    : isSelected(day)
                    ? 'bg-gradient-to-r from-[#D3000D] to-[#D70025] text-white font-bold'
                    : isToday(day)
                    ? 'bg-gray-100 dark:bg-gray-800 font-bold text-[#D3000D] dark:text-[#D70025]'
                    : isDateDisabled(day)
                    ? 'text-gray-300 dark:text-gray-700 cursor-not-allowed'
                    : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
                }`}
              >
                {day}
              </button>
            ))}
          </div>

          {/* Time Picker */}
          {showTime && (
            <div className="mt-4 pt-4 border-t border-gray-200 dark:border-border">
              <div className="flex items-center gap-2">
                <Clock size={16} className="text-gray-400" />
                <input
                  type="number"
                  min={0}
                  max={23}
                  value={selectedTime.hours}
                  onChange={(e) =>
                    handleTimeChange(Number(e.target.value), selectedTime.minutes)
                  }
                  className="w-16 px-2 py-1 text-center bg-gray-50 dark:bg-gray-800 border border-gray-300 dark:border-border rounded text-sm"
                />
                <span className="text-gray-600 dark:text-gray-400">:</span>
                <input
                  type="number"
                  min={0}
                  max={59}
                  value={selectedTime.minutes}
                  onChange={(e) =>
                    handleTimeChange(selectedTime.hours, Number(e.target.value))
                  }
                  className="w-16 px-2 py-1 text-center bg-gray-50 dark:bg-gray-800 border border-gray-300 dark:border-border rounded text-sm"
                />
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="mt-4 flex gap-2">
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="flex-1 px-3 py-2 border border-gray-300 dark:border-border rounded-lg text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={() => {
                onChange?.(new Date());
                setIsOpen(false);
              }}
              className="flex-1 px-3 py-2 bg-gradient-to-r from-[#D3000D] to-[#D70025] text-white font-bold rounded-lg hover:shadow-md transition-shadow text-sm"
            >
              Today
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

/**
 * TimePicker - Time selection only
 */
export const TimePicker = ({
  value,
  onChange,
  label,
  error,
  required = false,
  disabled = false,
}: {
  value?: { hours: number; minutes: number };
  onChange?: (time: { hours: number; minutes: number }) => void;
  label?: string;
  error?: string;
  required?: boolean;
  disabled?: boolean;
}) => {
  const [time, setTime] = useState(value || { hours: 0, minutes: 0 });

  const handleChange = (newTime: { hours: number; minutes: number }) => {
    setTime(newTime);
    onChange?.(newTime);
  };

  return (
    <div>
      {label && (
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          {label}
          {required && <span className="text-[#D3000D] dark:text-[#D70025] ml-1">*</span>}
        </label>
      )}

      <div className="flex items-center gap-2">
        <Clock size={18} className="text-gray-400" />
        <input
          type="number"
          min={0}
          max={23}
          value={time.hours}
          onChange={(e) => handleChange({ ...time, hours: Number(e.target.value) })}
          disabled={disabled}
          className={`w-20 px-3 py-2 text-center bg-white dark:bg-card border rounded-lg ${
            error
              ? 'border-red-500 dark:border-red-500'
              : 'border-gray-300 dark:border-border focus:border-[#D3000D] dark:focus:border-[#D70025] focus:ring-2 focus:ring-[#D3000D]/20'
          } ${disabled ? 'bg-gray-100 dark:bg-gray-800 cursor-not-allowed opacity-60' : ''}`}
        />
        <span className="text-gray-600 dark:text-gray-400 font-medium">:</span>
        <input
          type="number"
          min={0}
          max={59}
          value={time.minutes}
          onChange={(e) => handleChange({ ...time, minutes: Number(e.target.value) })}
          disabled={disabled}
          className={`w-20 px-3 py-2 text-center bg-white dark:bg-card border rounded-lg ${
            error
              ? 'border-red-500 dark:border-red-500'
              : 'border-gray-300 dark:border-border focus:border-[#D3000D] dark:focus:border-[#D70025] focus:ring-2 focus:ring-[#D3000D]/20'
          } ${disabled ? 'bg-gray-100 dark:bg-gray-800 cursor-not-allowed opacity-60' : ''}`}
        />
      </div>

      {error && (
        <p className="mt-1 text-sm text-red-600 dark:text-red-400">{error}</p>
      )}
    </div>
  );
};

/**
 * DateRangePicker - Date range selection
 */
export const DateRangePicker = ({
  startDate,
  endDate,
  onChange,
  label,
  placeholder = 'Select date range',
}: {
  startDate?: Date;
  endDate?: Date;
  onChange?: (start: Date | undefined, end: Date | undefined) => void;
  label?: string;
  placeholder?: string;
}) => {
  return (
    <div>
      {label && (
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          {label}
        </label>
      )}

      <div className="grid grid-cols-2 gap-3">
        <DatePicker
          value={startDate}
          onChange={(date) => onChange?.(date, endDate)}
          placeholder="Start date"
          maxDate={endDate}
        />
        <DatePicker
          value={endDate}
          onChange={(date) => onChange?.(startDate, date)}
          placeholder="End date"
          minDate={startDate}
        />
      </div>
    </div>
  );
};
