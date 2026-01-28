import { useState } from 'react';
import * as Select from '@radix-ui/react-select';
import { ChevronDown, Check } from 'lucide-react';
import { cn } from '../../utils/cn';

const COMMON_FONTS = [
  { value: '"Arial", sans-serif', label: 'Arial' },
  { value: '"Helvetica Neue", Helvetica, sans-serif', label: 'Helvetica' },
  { value: '"Segoe UI", sans-serif', label: 'Segoe UI' },
  { value: '"Roboto", sans-serif', label: 'Roboto' },
  { value: '"Open Sans", sans-serif', label: 'Open Sans' },
  { value: '"Lato", sans-serif', label: 'Lato' },
  { value: '"Montserrat", sans-serif', label: 'Montserrat' },
  { value: '"Source Sans Pro", sans-serif', label: 'Source Sans Pro' },
  { value: '"Inter", sans-serif', label: 'Inter' },
  { value: '"Poppins", sans-serif', label: 'Poppins' },
  { value: '"Georgia", serif', label: 'Georgia' },
  { value: '"Times New Roman", serif', label: 'Times New Roman' },
  { value: '"Playfair Display", serif', label: 'Playfair Display' },
  { value: '"Merriweather", serif', label: 'Merriweather' },
  { value: '"Monaco", "Consolas", monospace', label: 'Monaco' },
  { value: '"Fira Code", monospace', label: 'Fira Code' },
  { value: '"JetBrains Mono", monospace', label: 'JetBrains Mono' },
  { value: 'system-ui, sans-serif', label: 'System UI' },
];

interface FontSelectorProps {
  value: string;
  onChange: (font: string) => void;
  label?: string;
  showPreview?: boolean;
  className?: string;
  disabled?: boolean;
}

export function FontSelector({
  value,
  onChange,
  label,
  showPreview = true,
  className,
  disabled = false,
}: FontSelectorProps) {
  const [customValue, setCustomValue] = useState('');
  const [showCustom, setShowCustom] = useState(false);

  const selectedFont = COMMON_FONTS.find((f) => f.value === value);

  const handleSelectChange = (newValue: string) => {
    if (newValue === '__custom__') {
      setShowCustom(true);
    } else {
      onChange(newValue);
      setShowCustom(false);
    }
  };

  const handleCustomSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (customValue.trim()) {
      onChange(customValue.trim());
      setShowCustom(false);
    }
  };

  return (
    <div className={cn('flex flex-col gap-1', className)}>
      {label && (
        <label className="text-sm font-medium text-muted-foreground">{label}</label>
      )}

      {showCustom ? (
        <form onSubmit={handleCustomSubmit} className="flex gap-2">
          <input
            type="text"
            value={customValue}
            onChange={(e) => setCustomValue(e.target.value)}
            placeholder='e.g., "Custom Font", sans-serif'
            className={cn(
              'flex-1 px-3 py-2 rounded-md border border-input',
              'bg-background text-foreground text-sm',
              'focus:outline-none focus:ring-2 focus:ring-ring'
            )}
            autoFocus
          />
          <button
            type="submit"
            className={cn(
              'px-3 py-2 rounded-md bg-primary text-primary-foreground',
              'hover:bg-primary/90 transition-colors text-sm'
            )}
          >
            Set
          </button>
          <button
            type="button"
            onClick={() => setShowCustom(false)}
            className={cn(
              'px-3 py-2 rounded-md border border-input',
              'hover:bg-accent transition-colors text-sm'
            )}
          >
            Cancel
          </button>
        </form>
      ) : (
        <Select.Root value={value} onValueChange={handleSelectChange} disabled={disabled}>
          <Select.Trigger
            className={cn(
              'flex items-center justify-between px-3 py-2 rounded-md border border-input',
              'bg-background text-foreground text-sm',
              'hover:bg-accent transition-colors',
              'focus:outline-none focus:ring-2 focus:ring-ring',
              disabled && 'opacity-50 cursor-not-allowed'
            )}
          >
            <span style={{ fontFamily: value }}>
              {selectedFont?.label || value || 'Select font...'}
            </span>
            <Select.Icon>
              <ChevronDown className="h-4 w-4 opacity-50" />
            </Select.Icon>
          </Select.Trigger>

          <Select.Portal>
            <Select.Content
              className={cn(
                'z-50 bg-popover border border-border rounded-lg shadow-lg',
                'max-h-[300px] overflow-auto'
              )}
              position="popper"
              sideOffset={5}
            >
              <Select.Viewport className="p-1">
                <Select.Group>
                  <Select.Label className="px-2 py-1.5 text-xs text-muted-foreground">
                    Sans Serif
                  </Select.Label>
                  {COMMON_FONTS.filter((f) => f.value.includes('sans-serif')).map(
                    (font) => (
                      <Select.Item
                        key={font.value}
                        value={font.value}
                        className={cn(
                          'relative flex items-center px-8 py-2 rounded-md text-sm',
                          'cursor-pointer outline-none',
                          'hover:bg-accent focus:bg-accent',
                          'data-[state=checked]:bg-accent'
                        )}
                      >
                        <Select.ItemIndicator className="absolute left-2 flex items-center">
                          <Check className="h-4 w-4" />
                        </Select.ItemIndicator>
                        <Select.ItemText>
                          <span style={{ fontFamily: font.value }}>{font.label}</span>
                        </Select.ItemText>
                      </Select.Item>
                    )
                  )}
                </Select.Group>

                <Select.Separator className="h-px bg-border my-1" />

                <Select.Group>
                  <Select.Label className="px-2 py-1.5 text-xs text-muted-foreground">
                    Serif
                  </Select.Label>
                  {COMMON_FONTS.filter(
                    (f) => f.value.includes('serif') && !f.value.includes('sans-serif')
                  ).map((font) => (
                    <Select.Item
                      key={font.value}
                      value={font.value}
                      className={cn(
                        'relative flex items-center px-8 py-2 rounded-md text-sm',
                        'cursor-pointer outline-none',
                        'hover:bg-accent focus:bg-accent',
                        'data-[state=checked]:bg-accent'
                      )}
                    >
                      <Select.ItemIndicator className="absolute left-2 flex items-center">
                        <Check className="h-4 w-4" />
                      </Select.ItemIndicator>
                      <Select.ItemText>
                        <span style={{ fontFamily: font.value }}>{font.label}</span>
                      </Select.ItemText>
                    </Select.Item>
                  ))}
                </Select.Group>

                <Select.Separator className="h-px bg-border my-1" />

                <Select.Group>
                  <Select.Label className="px-2 py-1.5 text-xs text-muted-foreground">
                    Monospace
                  </Select.Label>
                  {COMMON_FONTS.filter((f) => f.value.includes('monospace')).map(
                    (font) => (
                      <Select.Item
                        key={font.value}
                        value={font.value}
                        className={cn(
                          'relative flex items-center px-8 py-2 rounded-md text-sm',
                          'cursor-pointer outline-none',
                          'hover:bg-accent focus:bg-accent',
                          'data-[state=checked]:bg-accent'
                        )}
                      >
                        <Select.ItemIndicator className="absolute left-2 flex items-center">
                          <Check className="h-4 w-4" />
                        </Select.ItemIndicator>
                        <Select.ItemText>
                          <span style={{ fontFamily: font.value }}>{font.label}</span>
                        </Select.ItemText>
                      </Select.Item>
                    )
                  )}
                </Select.Group>

                <Select.Separator className="h-px bg-border my-1" />

                <Select.Item
                  value="__custom__"
                  className={cn(
                    'relative flex items-center px-8 py-2 rounded-md text-sm',
                    'cursor-pointer outline-none',
                    'hover:bg-accent focus:bg-accent text-muted-foreground'
                  )}
                >
                  <Select.ItemText>Custom font...</Select.ItemText>
                </Select.Item>
              </Select.Viewport>
            </Select.Content>
          </Select.Portal>
        </Select.Root>
      )}

      {showPreview && !showCustom && (
        <div
          className="mt-2 p-3 rounded-md border border-border bg-muted/30 text-sm"
          style={{ fontFamily: value }}
        >
          The quick brown fox jumps over the lazy dog.
          <br />
          <span className="font-bold">Bold text</span> and{' '}
          <span className="italic">italic text</span>.
        </div>
      )}
    </div>
  );
}
