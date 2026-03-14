import React, { useState } from 'react';
import { Pipette, Check } from 'lucide-react';

interface ColorPickerProps {
  value?: string;
  onChange?: (color: string) => void;
  label?: string;
  error?: string;
  helperText?: string;
  required?: boolean;
  disabled?: boolean;
  presets?: string[];
  showInput?: boolean;
  format?: 'hex' | 'rgb';
}

/**
 * ColorPicker - Color selection with NovaNews branding
 */
export const ColorPicker = ({
  value = '#D3000D',
  onChange,
  label,
  error,
  helperText,
  required = false,
  disabled = false,
  presets,
  showInput = true,
  format = 'hex',
}: ColorPickerProps) => {
  const [isOpen, setIsOpen] = useState(false);

  const defaultPresets = [
    '#D3000D', // NovaNews Primary Red
    '#D70025', // NovaNews Primary Alt
    '#09082F', // NovaNews Navy
    '#11104D', // NovaNews Navy Light
    '#000000', // Black
    '#FFFFFF', // White
    '#F3F4F6', // Gray 100
    '#9CA3AF', // Gray 400
    '#4B5563', // Gray 600
    '#1F2937', // Gray 800
    '#EF4444', // Red
    '#F59E0B', // Amber
    '#10B981', // Green
    '#3B82F6', // Blue
    '#8B5CF6', // Purple
    '#EC4899', // Pink
  ];

  const colorPresets = presets || defaultPresets;

  const handleColorChange = (newColor: string) => {
    onChange?.(newColor);
  };

  return (
    <div className="relative">
      {label && (
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          {label}
          {required && <span className="text-[#D3000D] dark:text-[#D70025] ml-1">*</span>}
        </label>
      )}

      <div className="flex items-center gap-2">
        {/* Color Preview Button */}
        <button
          type="button"
          onClick={() => !disabled && setIsOpen(!isOpen)}
          disabled={disabled}
          className={`w-12 h-12 rounded-lg border-2 transition-all ${
            disabled
              ? 'opacity-60 cursor-not-allowed border-gray-300 dark:border-border'
              : isOpen
              ? 'border-[#D3000D] dark:border-[#D70025] ring-2 ring-[#D3000D]/20 dark:ring-[#D70025]/20'
              : 'border-gray-300 dark:border-border hover:border-[#D3000D] dark:hover:border-[#D70025]'
          }`}
          style={{ backgroundColor: value }}
        >
          <span className="sr-only">Select color</span>
        </button>

        {/* Color Input */}
        {showInput && (
          <input
            type="text"
            value={value}
            onChange={(e) => handleColorChange(e.target.value)}
            disabled={disabled}
            className={`flex-1 px-4 py-2 bg-white dark:bg-card border rounded-lg text-gray-900 dark:text-white font-mono text-sm transition-all ${
              disabled
                ? 'bg-gray-100 dark:bg-gray-800 cursor-not-allowed opacity-60'
                : error
                ? 'border-red-500 dark:border-red-500'
                : 'border-gray-300 dark:border-border focus:border-[#D3000D] dark:focus:border-[#D70025] focus:ring-2 focus:ring-[#D3000D]/20 dark:focus:ring-[#D70025]/20'
            } focus:outline-none`}
            placeholder="#000000"
          />
        )}

        {/* Native Color Picker */}
        <input
          type="color"
          value={value}
          onChange={(e) => handleColorChange(e.target.value)}
          disabled={disabled}
          className="w-12 h-12 rounded-lg cursor-pointer border-2 border-gray-300 dark:border-border"
        />
      </div>

      {error && (
        <p className="mt-1 text-sm text-red-600 dark:text-red-400">{error}</p>
      )}

      {helperText && !error && (
        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">{helperText}</p>
      )}

      {/* Color Presets Dropdown */}
      {isOpen && (
        <div className="absolute z-50 mt-2 p-4 bg-white dark:bg-card border border-gray-200 dark:border-border rounded-lg shadow-xl dark:shadow-[var(--shadow-dark-400)] animate-fade-in">
          <p className="text-xs font-medium text-gray-600 dark:text-gray-400 mb-3">
            Preset Colors
          </p>
          <div className="grid grid-cols-8 gap-2 w-80">
            {colorPresets.map((color) => (
              <button
                key={color}
                type="button"
                onClick={() => {
                  handleColorChange(color);
                  setIsOpen(false);
                }}
                className="relative w-10 h-10 rounded-lg border-2 border-gray-200 dark:border-gray-700 hover:border-[#D3000D] dark:hover:border-[#D70025] transition-all hover:scale-110"
                style={{ backgroundColor: color }}
              >
                {value === color && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Check
                      size={18}
                      className={`${
                        color === '#FFFFFF' || color === '#F3F4F6'
                          ? 'text-gray-900'
                          : 'text-white'
                      }`}
                    />
                  </div>
                )}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

/**
 * GradientPicker - Gradient color picker
 */
export const GradientPicker = ({
  startColor = '#D3000D',
  endColor = '#D70025',
  onChange,
  label,
}: {
  startColor?: string;
  endColor?: string;
  onChange?: (start: string, end: string) => void;
  label?: string;
}) => {
  const [start, setStart] = useState(startColor);
  const [end, setEnd] = useState(endColor);

  const handleStartChange = (color: string) => {
    setStart(color);
    onChange?.(color, end);
  };

  const handleEndChange = (color: string) => {
    setEnd(color);
    onChange?.(start, color);
  };

  return (
    <div>
      {label && (
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          {label}
        </label>
      )}

      {/* Gradient Preview */}
      <div
        className="w-full h-16 rounded-lg mb-4 border-2 border-gray-200 dark:border-border"
        style={{
          background: `linear-gradient(to right, ${start}, ${end})`,
        }}
      />

      {/* Color Inputs */}
      <div className="grid grid-cols-2 gap-4">
        <ColorPicker
          label="Start Color"
          value={start}
          onChange={handleStartChange}
          showInput={false}
        />
        <ColorPicker
          label="End Color"
          value={end}
          onChange={handleEndChange}
          showInput={false}
        />
      </div>
    </div>
  );
};

/**
 * PaletteBuilder - Multi-color palette builder
 */
export const PaletteBuilder = ({
  colors: initialColors = ['#D3000D', '#D70025', '#09082F'],
  onChange,
  maxColors = 6,
  label,
}: {
  colors?: string[];
  onChange?: (colors: string[]) => void;
  maxColors?: number;
  label?: string;
}) => {
  const [colors, setColors] = useState(initialColors);

  const handleColorChange = (index: number, color: string) => {
    const newColors = [...colors];
    newColors[index] = color;
    setColors(newColors);
    onChange?.(newColors);
  };

  const addColor = () => {
    if (colors.length < maxColors) {
      const newColors = [...colors, '#000000'];
      setColors(newColors);
      onChange?.(newColors);
    }
  };

  const removeColor = (index: number) => {
    if (colors.length > 1) {
      const newColors = colors.filter((_, i) => i !== index);
      setColors(newColors);
      onChange?.(newColors);
    }
  };

  return (
    <div>
      {label && (
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
          {label}
        </label>
      )}

      {/* Palette Preview */}
      <div className="flex h-16 rounded-lg overflow-hidden border-2 border-gray-200 dark:border-border mb-4">
        {colors.map((color, index) => (
          <div
            key={index}
            className="flex-1"
            style={{ backgroundColor: color }}
          />
        ))}
      </div>

      {/* Color Controls */}
      <div className="space-y-3">
        {colors.map((color, index) => (
          <div key={index} className="flex items-center gap-3">
            <ColorPicker
              value={color}
              onChange={(newColor) => handleColorChange(index, newColor)}
              showInput={true}
            />
            {colors.length > 1 && (
              <button
                type="button"
                onClick={() => removeColor(index)}
                className="px-3 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
              >
                Remove
              </button>
            )}
          </div>
        ))}
      </div>

      {/* Add Color Button */}
      {colors.length < maxColors && (
        <button
          type="button"
          onClick={addColor}
          className="mt-3 w-full px-4 py-2 border border-dashed border-gray-300 dark:border-border text-gray-600 dark:text-gray-400 rounded-lg hover:border-[#D3000D] dark:hover:border-[#D70025] hover:text-[#D3000D] dark:hover:text-[#D70025] transition-colors"
        >
          + Add Color
        </button>
      )}
    </div>
  );
};

/**
 * ThemeColorPicker - Theme color preset picker
 */
export const ThemeColorPicker = ({
  value,
  onChange,
  label,
}: {
  value?: string;
  onChange?: (theme: string, color: string) => void;
  label?: string;
}) => {
  const themes = [
    { name: 'NovaNews Red', color: '#D3000D', gradient: 'from-[#D3000D] to-[#D70025]' },
    { name: 'Ocean Blue', color: '#0EA5E9', gradient: 'from-[#0EA5E9] to-[#06B6D4]' },
    { name: 'Forest Green', color: '#10B981', gradient: 'from-[#10B981] to-[#059669]' },
    { name: 'Sunset Orange', color: '#F59E0B', gradient: 'from-[#F59E0B] to-[#EF4444]' },
    { name: 'Royal Purple', color: '#8B5CF6', gradient: 'from-[#8B5CF6] to-[#A855F7]' },
    { name: 'Rose Pink', color: '#EC4899', gradient: 'from-[#EC4899] to-[#F43F5E]' },
  ];

  return (
    <div>
      {label && (
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
          {label}
        </label>
      )}

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {themes.map((theme) => (
          <button
            key={theme.name}
            type="button"
            onClick={() => onChange?.(theme.name, theme.color)}
            className={`relative p-4 rounded-lg border-2 transition-all ${
              value === theme.color
                ? 'border-[#D3000D] dark:border-[#D70025] ring-2 ring-[#D3000D]/20 dark:ring-[#D70025]/20'
                : 'border-gray-200 dark:border-border hover:border-gray-300 dark:hover:border-gray-600'
            }`}
          >
            <div
              className={`w-full h-12 rounded-lg bg-gradient-to-r ${theme.gradient} mb-2`}
            />
            <p className="text-sm font-medium text-gray-900 dark:text-white">
              {theme.name}
            </p>
            {value === theme.color && (
              <div className="absolute top-2 right-2 w-6 h-6 bg-white dark:bg-card rounded-full flex items-center justify-center">
                <Check size={16} className="text-[#D3000D] dark:text-[#D70025]" />
              </div>
            )}
          </button>
        ))}
      </div>
    </div>
  );
};
