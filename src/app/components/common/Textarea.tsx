import React, { useState, useRef, useEffect } from 'react';
import { AlertCircle } from 'lucide-react';

interface TextareaProps extends Omit<React.TextareaHTMLAttributes<HTMLTextAreaElement>, 'size'> {
  label?: string;
  error?: string;
  helperText?: string;
  showCount?: boolean;
  maxLength?: number;
  autoResize?: boolean;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'default' | 'filled' | 'outlined';
}

/**
 * Textarea - Enhanced textarea with NovaNews branding
 */
export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  (
    {
      label,
      error,
      helperText,
      showCount = false,
      maxLength,
      autoResize = false,
      size = 'md',
      variant = 'default',
      className = '',
      value,
      onChange,
      required,
      disabled,
      rows = 4,
      ...props
    },
    ref
  ) => {
    const [localValue, setLocalValue] = useState(value || '');
    const textareaRef = useRef<HTMLTextAreaElement | null>(null);

    const sizes = {
      sm: 'text-sm px-3 py-1.5 min-h-[80px]',
      md: 'text-base px-4 py-2 min-h-[100px]',
      lg: 'text-lg px-5 py-3 min-h-[120px]',
    };

    const variants = {
      default: 'bg-white dark:bg-card border border-gray-300 dark:border-border',
      filled: 'bg-gray-100 dark:bg-gray-800 border border-transparent',
      outlined: 'bg-transparent border-2 border-gray-300 dark:border-border',
    };

    const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
      setLocalValue(e.target.value);
      onChange?.(e);

      if (autoResize && textareaRef.current) {
        textareaRef.current.style.height = 'auto';
        textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
      }
    };

    useEffect(() => {
      if (autoResize && textareaRef.current) {
        textareaRef.current.style.height = 'auto';
        textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
      }
    }, [autoResize]);

    const charCount = (value as string)?.length || 0;
    const isNearLimit = maxLength && charCount >= maxLength * 0.9;

    return (
      <div className="w-full">
        {label && (
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            {label}
            {required && <span className="text-[#D3000D] dark:text-[#D70025] ml-1">*</span>}
          </label>
        )}

        <div className="relative">
          <textarea
            ref={(node) => {
              if (typeof ref === 'function') {
                ref(node);
              } else if (ref) {
                ref.current = node;
              }
              textareaRef.current = node;
            }}
            value={value}
            onChange={handleChange}
            disabled={disabled}
            rows={autoResize ? 1 : rows}
            maxLength={maxLength}
            className={`w-full ${sizes[size]} ${variants[variant]} ${
              error
                ? 'border-red-500 dark:border-red-500 focus:border-red-500 focus:ring-red-500'
                : 'focus:border-[#D3000D] dark:focus:border-[#D70025] focus:ring-2 focus:ring-[#D3000D]/20 dark:focus:ring-[#D70025]/20'
            } ${
              disabled
                ? 'bg-gray-100 dark:bg-gray-800 cursor-not-allowed opacity-60'
                : ''
            } rounded-lg text-gray-900 dark:text-white placeholder:text-gray-400 transition-all focus:outline-none resize-${
              autoResize ? 'none' : 'y'
            } ${className}`}
            {...props}
          />
        </div>

        <div className="flex items-center justify-between mt-1">
          <div className="flex-1">
            {error && (
              <p className="text-sm text-red-600 dark:text-red-400 flex items-center gap-1">
                <AlertCircle size={14} />
                {error}
              </p>
            )}

            {helperText && !error && (
              <p className="text-sm text-gray-500 dark:text-gray-400">{helperText}</p>
            )}
          </div>

          {showCount && maxLength && (
            <p
              className={`text-sm ${
                isNearLimit
                  ? 'text-[#D3000D] dark:text-[#D70025] font-medium'
                  : 'text-gray-500 dark:text-gray-400'
              }`}
            >
              {charCount} / {maxLength}
            </p>
          )}
        </div>
      </div>
    );
  }
);

Textarea.displayName = 'Textarea';

/**
 * AutoResizeTextarea - Textarea that auto-resizes to content
 */
export const AutoResizeTextarea = ({
  minRows = 2,
  maxRows = 10,
  ...props
}: Omit<TextareaProps, 'autoResize' | 'rows'> & {
  minRows?: number;
  maxRows?: number;
}) => {
  return <Textarea {...props} autoResize rows={minRows} />;
};

/**
 * CommentTextarea - Comment/reply textarea with actions
 */
export const CommentTextarea = ({
  onSubmit,
  onCancel,
  submitLabel = 'Comment',
  cancelLabel = 'Cancel',
  placeholder = 'Write a comment...',
  showAvatar = true,
  avatarUrl,
  ...props
}: Omit<TextareaProps, 'autoResize'> & {
  onSubmit: (value: string) => void;
  onCancel?: () => void;
  submitLabel?: string;
  cancelLabel?: string;
  showAvatar?: boolean;
  avatarUrl?: string;
}) => {
  const [value, setValue] = useState('');

  const handleSubmit = () => {
    if (value.trim()) {
      onSubmit(value);
      setValue('');
    }
  };

  const handleCancel = () => {
    setValue('');
    onCancel?.();
  };

  return (
    <div className="flex gap-3">
      {showAvatar && (
        <div className="flex-shrink-0">
          {avatarUrl ? (
            <img
              src={avatarUrl}
              alt="User avatar"
              className="w-10 h-10 rounded-full object-cover"
            />
          ) : (
            <div className="w-10 h-10 rounded-full bg-gradient-to-r from-[#D3000D] to-[#D70025] flex items-center justify-center text-white font-bold">
              U
            </div>
          )}
        </div>
      )}

      <div className="flex-1">
        <Textarea
          {...props}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder={placeholder}
          autoResize
          rows={1}
          className="mb-2"
        />

        {value.trim() && (
          <div className="flex items-center gap-2">
            <button
              onClick={handleSubmit}
              className="px-4 py-2 bg-gradient-to-r from-[#D3000D] to-[#D70025] text-white font-bold rounded-lg hover:shadow-md transition-shadow"
            >
              {submitLabel}
            </button>
            {onCancel && (
              <button
                onClick={handleCancel}
                className="px-4 py-2 border border-gray-300 dark:border-border text-gray-700 dark:text-gray-300 font-medium rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
              >
                {cancelLabel}
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

/**
 * RichTextarea - Textarea with formatting toolbar
 */
export const RichTextarea = ({
  showToolbar = true,
  ...props
}: TextareaProps & { showToolbar?: boolean }) => {
  const [value, setValue] = useState(props.value || '');
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const insertText = (before: string, after: string = '') => {
    const textarea = textareaRef.current;
    if (!textarea) return;

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const text = textarea.value;
    const selectedText = text.substring(start, end);

    const newValue = text.substring(0, start) + before + selectedText + after + text.substring(end);
    setValue(newValue);

    // Set cursor position after inserted text
    setTimeout(() => {
      textarea.focus();
      textarea.setSelectionRange(start + before.length, start + before.length + selectedText.length);
    }, 0);
  };

  const formatButtons = [
    { label: 'B', action: () => insertText('**', '**'), title: 'Bold' },
    { label: 'I', action: () => insertText('*', '*'), title: 'Italic' },
    { label: 'Link', action: () => insertText('[', '](url)'), title: 'Link' },
    { label: 'Quote', action: () => insertText('> '), title: 'Quote' },
    { label: 'Code', action: () => insertText('`', '`'), title: 'Code' },
    { label: 'List', action: () => insertText('- '), title: 'Bullet List' },
  ];

  return (
    <div className="w-full">
      {props.label && (
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          {props.label}
          {props.required && <span className="text-[#D3000D] dark:text-[#D70025] ml-1">*</span>}
        </label>
      )}

      {showToolbar && (
        <div className="flex items-center gap-1 mb-2 p-2 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-border rounded-t-lg">
          {formatButtons.map((button, index) => (
            <button
              key={index}
              type="button"
              onClick={button.action}
              title={button.title}
              className="px-3 py-1 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 rounded transition-colors"
            >
              {button.label}
            </button>
          ))}
        </div>
      )}

      <Textarea
        {...props}
        ref={textareaRef}
        value={value}
        onChange={(e) => {
          setValue(e.target.value);
          props.onChange?.(e);
        }}
        label={undefined}
        className={showToolbar ? 'rounded-t-none' : ''}
      />
    </div>
  );
};
