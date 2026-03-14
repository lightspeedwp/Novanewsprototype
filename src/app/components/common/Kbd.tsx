import React from 'react';
import { Command } from 'lucide-react';

interface KbdProps {
  keys: string | string[];
  size?: 'sm' | 'md' | 'lg';
  variant?: 'default' | 'minimal' | 'outlined';
}

/**
 * Kbd - Keyboard shortcut display with NovaNews branding
 */
export const Kbd = ({
  keys,
  size = 'md',
  variant = 'default',
}: KbdProps) => {
  const keyArray = Array.isArray(keys) ? keys : [keys];

  const sizes = {
    sm: 'text-xs px-1.5 py-0.5 min-w-[1.25rem]',
    md: 'text-sm px-2 py-1 min-w-[1.5rem]',
    lg: 'text-base px-2.5 py-1.5 min-w-[2rem]',
  };

  const variants = {
    default: 'bg-gray-100 dark:bg-gray-800 border border-gray-300 dark:border-border shadow-sm',
    minimal: 'bg-gray-50 dark:bg-gray-900 text-gray-600 dark:text-gray-400',
    outlined: 'border-2 border-gray-300 dark:border-border',
  };

  const getKeyDisplay = (key: string) => {
    const keyMap: Record<string, string | React.ReactNode> = {
      cmd: '⌘',
      command: '⌘',
      ctrl: 'Ctrl',
      control: 'Ctrl',
      shift: '⇧',
      alt: '⌥',
      option: '⌥',
      enter: '↵',
      return: '↵',
      delete: '⌫',
      backspace: '⌫',
      escape: 'Esc',
      esc: 'Esc',
      tab: '⇥',
      space: 'Space',
      up: '↑',
      down: '↓',
      left: '←',
      right: '→',
    };

    return keyMap[key.toLowerCase()] || key;
  };

  return (
    <span className="inline-flex items-center gap-1">
      {keyArray.map((key, index) => (
        <React.Fragment key={index}>
          <kbd
            className={`${sizes[size]} ${variants[variant]} font-mono font-semibold text-gray-700 dark:text-gray-300 rounded inline-flex items-center justify-center`}
          >
            {getKeyDisplay(key)}
          </kbd>
          {index < keyArray.length - 1 && (
            <span className="text-gray-400 dark:text-gray-500 text-sm">+</span>
          )}
        </React.Fragment>
      ))}
    </span>
  );
};

/**
 * ShortcutHint - Keyboard shortcut with description
 */
export const ShortcutHint = ({
  keys,
  description,
  size = 'sm',
}: {
  keys: string | string[];
  description: string;
  size?: 'sm' | 'md';
}) => {
  return (
    <div className="flex items-center justify-between gap-4">
      <span className={`${size === 'sm' ? 'text-sm' : 'text-base'} text-gray-700 dark:text-gray-300`}>
        {description}
      </span>
      <Kbd keys={keys} size={size} />
    </div>
  );
};

/**
 * ShortcutList - List of keyboard shortcuts
 */
export const ShortcutList = ({
  shortcuts,
  title,
}: {
  shortcuts: Array<{ keys: string | string[]; description: string }>;
  title?: string;
}) => {
  return (
    <div className="space-y-3">
      {title && (
        <h3 className="text-sm font-bold text-gray-900 dark:text-white uppercase tracking-wide mb-4">
          {title}
        </h3>
      )}
      {shortcuts.map((shortcut, index) => (
        <ShortcutHint key={index} keys={shortcut.keys} description={shortcut.description} />
      ))}
    </div>
  );
};

/**
 * ShortcutCard - Card with grouped shortcuts
 */
export const ShortcutCard = ({
  title,
  shortcuts,
  icon,
}: {
  title: string;
  shortcuts: Array<{ keys: string | string[]; description: string }>;
  icon?: React.ReactNode;
}) => {
  return (
    <div className="bg-white dark:bg-card border border-gray-200 dark:border-border rounded-lg p-6">
      <div className="flex items-center gap-2 mb-4">
        {icon && <span className="text-gray-600 dark:text-gray-400">{icon}</span>}
        <h3 className="font-bold text-gray-900 dark:text-white">{title}</h3>
      </div>
      <ShortcutList shortcuts={shortcuts} />
    </div>
  );
};

/**
 * InlineShortcut - Inline keyboard shortcut mention
 */
export const InlineShortcut = ({
  keys,
}: {
  keys: string | string[];
}) => {
  return <Kbd keys={keys} size="sm" variant="minimal" />;
};

/**
 * CommandPalette - Command palette style shortcuts
 */
export const CommandPalette = ({
  commands,
  onCommandClick,
}: {
  commands: Array<{
    label: string;
    description?: string;
    keys: string | string[];
    icon?: React.ReactNode;
  }>;
  onCommandClick?: (index: number) => void;
}) => {
  return (
    <div className="bg-white dark:bg-card border border-gray-200 dark:border-border rounded-lg shadow-xl max-w-2xl">
      {/* Header */}
      <div className="flex items-center gap-2 px-4 py-3 border-b border-gray-200 dark:border-border">
        <Command size={18} className="text-gray-400" />
        <span className="text-sm text-gray-600 dark:text-gray-400">Quick Actions</span>
      </div>

      {/* Commands */}
      <div className="max-h-96 overflow-y-auto">
        {commands.map((command, index) => (
          <button
            key={index}
            onClick={() => onCommandClick?.(index)}
            className="w-full px-4 py-3 flex items-center gap-3 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors text-left border-b border-gray-100 dark:border-gray-800 last:border-b-0"
          >
            {command.icon && (
              <span className="text-gray-400 dark:text-gray-500 flex-shrink-0">
                {command.icon}
              </span>
            )}

            <div className="flex-1 min-w-0">
              <p className="font-medium text-gray-900 dark:text-white">
                {command.label}
              </p>
              {command.description && (
                <p className="text-sm text-gray-600 dark:text-gray-400 truncate">
                  {command.description}
                </p>
              )}
            </div>

            <Kbd keys={command.keys} size="sm" />
          </button>
        ))}
      </div>
    </div>
  );
};

/**
 * MacOSKbd - macOS-style keyboard shortcuts
 */
export const MacOSKbd = ({
  keys,
}: {
  keys: string | string[];
}) => {
  return <Kbd keys={keys} size="md" variant="default" />;
};

/**
 * WindowsKbd - Windows-style keyboard shortcuts
 */
export const WindowsKbd = ({
  keys,
}: {
  keys: string | string[];
}) => {
  // Convert macOS keys to Windows equivalents
  const convertedKeys = (Array.isArray(keys) ? keys : [keys]).map((key) => {
    if (key.toLowerCase() === 'cmd' || key.toLowerCase() === 'command') {
      return 'Ctrl';
    }
    if (key.toLowerCase() === 'option') {
      return 'Alt';
    }
    return key;
  });

  return <Kbd keys={convertedKeys} size="md" variant="default" />;
};

/**
 * KeySequence - Sequential key presses (not simultaneous)
 */
export const KeySequence = ({
  sequence,
}: {
  sequence: string[];
}) => {
  return (
    <span className="inline-flex items-center gap-1">
      {sequence.map((key, index) => (
        <React.Fragment key={index}>
          <Kbd keys={key} size="sm" />
          {index < sequence.length - 1 && (
            <span className="text-gray-400 dark:text-gray-500 text-sm mx-1">then</span>
          )}
        </React.Fragment>
      ))}
    </span>
  );
};

/**
 * ShortcutBadge - Compact shortcut badge
 */
export const ShortcutBadge = ({
  keys,
  label,
}: {
  keys: string | string[];
  label?: string;
}) => {
  return (
    <span className="inline-flex items-center gap-2 px-2 py-1 bg-gray-100 dark:bg-gray-800 rounded text-sm">
      {label && <span className="text-gray-600 dark:text-gray-400">{label}:</span>}
      <Kbd keys={keys} size="sm" variant="minimal" />
    </span>
  );
};
