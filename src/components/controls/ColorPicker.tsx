import { useState, useCallback } from 'react';
import { HexColorPicker, HexColorInput } from 'react-colorful';
import * as Popover from '@radix-ui/react-popover';
import { X } from 'lucide-react';
import { cn } from '../../utils/cn';
import { COLOR_PRESETS, getContrastColor, isValidHex } from '../../utils/colorUtils';

interface ColorPickerProps {
  value: string;
  onChange: (color: string) => void;
  onClear?: () => void;
  label?: string;
  presets?: string[];
  className?: string;
  disabled?: boolean;
  showClear?: boolean;
}

export function ColorPicker({
  value,
  onChange,
  onClear,
  label,
  presets = COLOR_PRESETS,
  className,
  disabled = false,
  showClear = false,
}: ColorPickerProps) {
  const [isOpen, setIsOpen] = useState(false);

  const handleChange = useCallback(
    (color: string) => {
      if (isValidHex(color)) {
        onChange(color);
      }
    },
    [onChange]
  );

  const contrastColor = getContrastColor(value);

  return (
    <div className={cn('flex flex-col gap-1', className)}>
      {label && (
        <label className="text-sm font-medium text-muted-foreground">{label}</label>
      )}
      <div className="flex items-center gap-1">
        <Popover.Root open={isOpen} onOpenChange={setIsOpen}>
          <Popover.Trigger asChild disabled={disabled}>
            <button
              className={cn(
                'flex items-center gap-2 px-3 py-2 rounded-md border border-input',
                'hover:bg-accent hover:text-accent-foreground transition-colors',
                'focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2',
                disabled && 'opacity-50 cursor-not-allowed'
              )}
            >
              <div
                className="w-6 h-6 rounded border border-border shadow-sm"
                style={{ backgroundColor: value }}
              />
              <span
                className="text-sm font-mono uppercase"
                style={{ color: 'inherit' }}
              >
                {value}
              </span>
            </button>
          </Popover.Trigger>

        <Popover.Portal>
          <Popover.Content
            className="z-50 bg-popover border border-border rounded-lg shadow-lg p-4 w-64"
            sideOffset={5}
            align="start"
          >
            <div className="space-y-4">
              {/* Color picker */}
              <HexColorPicker
                color={value}
                onChange={handleChange}
                className="!w-full"
              />

              {/* Hex input */}
              <div className="flex items-center gap-2">
                <span className="text-sm text-muted-foreground">#</span>
                <HexColorInput
                  color={value}
                  onChange={handleChange}
                  prefixed={false}
                  className={cn(
                    'flex-1 px-2 py-1 rounded border border-input',
                    'bg-background text-foreground text-sm font-mono uppercase',
                    'focus:outline-none focus:ring-2 focus:ring-ring'
                  )}
                />
              </div>

              {/* Color presets */}
              {presets.length > 0 && (
                <div className="space-y-2">
                  <span className="text-xs text-muted-foreground">Presets</span>
                  <div className="grid grid-cols-8 gap-1">
                    {presets.map((preset) => (
                      <button
                        key={preset}
                        onClick={() => handleChange(preset)}
                        className={cn(
                          'w-6 h-6 rounded border border-border',
                          'hover:scale-110 transition-transform',
                          'focus:outline-none focus:ring-2 focus:ring-ring',
                          value.toLowerCase() === preset.toLowerCase() &&
                            'ring-2 ring-primary'
                        )}
                        style={{ backgroundColor: preset }}
                        title={preset}
                      />
                    ))}
                  </div>
                </div>
              )}

              {/* Preview */}
              <div
                className="h-8 rounded flex items-center justify-center text-sm font-medium"
                style={{
                  backgroundColor: value,
                  color: contrastColor,
                }}
              >
                Preview Text
              </div>
            </div>

            <Popover.Arrow className="fill-popover" />
          </Popover.Content>
        </Popover.Portal>
      </Popover.Root>

      {/* Clear button */}
      {showClear && onClear && (
        <button
          onClick={onClear}
          className={cn(
            'p-2 rounded-md border border-input',
            'hover:bg-destructive/10 hover:border-destructive hover:text-destructive',
            'transition-colors',
            'focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2'
          )}
          title="Reset to inherited value"
        >
          <X className="h-4 w-4" />
        </button>
      )}
      </div>
    </div>
  );
}
