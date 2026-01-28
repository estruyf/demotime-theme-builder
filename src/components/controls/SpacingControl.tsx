import { useState } from 'react';
import { Link2, Unlink } from 'lucide-react';
import * as Select from '@radix-ui/react-select';
import { ChevronDown, Check } from 'lucide-react';
import { cn } from '../../utils/cn';
import type { Spacing } from '../../types/theme';

interface SpacingControlProps {
  value: Spacing;
  onChange: (spacing: Spacing) => void;
  label?: string;
  className?: string;
  disabled?: boolean;
}

const UNITS: { value: Spacing['unit']; label: string }[] = [
  { value: 'px', label: 'px' },
  { value: 'em', label: 'em' },
  { value: 'rem', label: 'rem' },
  { value: '%', label: '%' },
];

export function SpacingControl({
  value,
  onChange,
  label,
  className,
  disabled = false,
}: SpacingControlProps) {
  const [linked, setLinked] = useState(
    value.top === value.right && value.right === value.bottom && value.bottom === value.left
  );

  const handleValueChange = (side: keyof Omit<Spacing, 'unit'>, newValue: number) => {
    if (linked) {
      onChange({
        ...value,
        top: newValue,
        right: newValue,
        bottom: newValue,
        left: newValue,
      });
    } else {
      onChange({
        ...value,
        [side]: newValue,
      });
    }
  };

  const handleUnitChange = (unit: Spacing['unit']) => {
    onChange({ ...value, unit });
  };

  const toggleLinked = () => {
    if (!linked) {
      // When linking, set all values to top value
      onChange({
        ...value,
        right: value.top,
        bottom: value.top,
        left: value.top,
      });
    }
    setLinked(!linked);
  };

  return (
    <div className={cn('flex flex-col gap-2', className)}>
      {label && (
        <label className="text-sm font-medium text-muted-foreground">{label}</label>
      )}

      <div className="flex items-center gap-4">
        {/* Visual box model */}
        <div className="relative w-32 h-32 border-2 border-dashed border-border rounded-md flex items-center justify-center">
          {/* Top */}
          <input
            type="number"
            value={value.top}
            onChange={(e) => handleValueChange('top', Number(e.target.value))}
            disabled={disabled}
            className={cn(
              'absolute top-1 left-1/2 -translate-x-1/2 w-12 text-center',
              'px-1 py-0.5 rounded text-xs border border-input bg-background',
              'focus:outline-none focus:ring-1 focus:ring-ring',
              disabled && 'opacity-50'
            )}
          />

          {/* Right */}
          <input
            type="number"
            value={linked ? value.top : value.right}
            onChange={(e) => handleValueChange('right', Number(e.target.value))}
            disabled={disabled || linked}
            className={cn(
              'absolute right-1 top-1/2 -translate-y-1/2 w-12 text-center',
              'px-1 py-0.5 rounded text-xs border border-input bg-background',
              'focus:outline-none focus:ring-1 focus:ring-ring',
              (disabled || linked) && 'opacity-50'
            )}
          />

          {/* Bottom */}
          <input
            type="number"
            value={linked ? value.top : value.bottom}
            onChange={(e) => handleValueChange('bottom', Number(e.target.value))}
            disabled={disabled || linked}
            className={cn(
              'absolute bottom-1 left-1/2 -translate-x-1/2 w-12 text-center',
              'px-1 py-0.5 rounded text-xs border border-input bg-background',
              'focus:outline-none focus:ring-1 focus:ring-ring',
              (disabled || linked) && 'opacity-50'
            )}
          />

          {/* Left */}
          <input
            type="number"
            value={linked ? value.top : value.left}
            onChange={(e) => handleValueChange('left', Number(e.target.value))}
            disabled={disabled || linked}
            className={cn(
              'absolute left-1 top-1/2 -translate-y-1/2 w-12 text-center',
              'px-1 py-0.5 rounded text-xs border border-input bg-background',
              'focus:outline-none focus:ring-1 focus:ring-ring',
              (disabled || linked) && 'opacity-50'
            )}
          />

          {/* Center (content indicator) */}
          <div className="w-8 h-8 bg-muted rounded border border-border" />
        </div>

        {/* Controls */}
        <div className="flex flex-col gap-2">
          {/* Link toggle */}
          <button
            type="button"
            onClick={toggleLinked}
            disabled={disabled}
            className={cn(
              'flex items-center gap-2 px-3 py-1.5 rounded-md text-sm',
              'border border-input transition-colors',
              linked ? 'bg-primary text-primary-foreground' : 'bg-background hover:bg-accent',
              disabled && 'opacity-50 cursor-not-allowed'
            )}
          >
            {linked ? <Link2 className="h-4 w-4" /> : <Unlink className="h-4 w-4" />}
            {linked ? 'Linked' : 'Unlinked'}
          </button>

          {/* Unit selector */}
          <Select.Root value={value.unit} onValueChange={(v) => handleUnitChange(v as Spacing['unit'])} disabled={disabled}>
            <Select.Trigger
              className={cn(
                'flex items-center justify-between px-3 py-1.5 rounded-md border border-input',
                'bg-background text-foreground text-sm',
                'hover:bg-accent transition-colors',
                'focus:outline-none focus:ring-2 focus:ring-ring',
                disabled && 'opacity-50 cursor-not-allowed'
              )}
            >
              <Select.Value />
              <Select.Icon>
                <ChevronDown className="h-4 w-4 opacity-50" />
              </Select.Icon>
            </Select.Trigger>

            <Select.Portal>
              <Select.Content
                className="z-50 bg-popover border border-border rounded-lg shadow-lg"
                position="popper"
                sideOffset={5}
              >
                <Select.Viewport className="p-1">
                  {UNITS.map((unit) => (
                    <Select.Item
                      key={unit.value}
                      value={unit.value}
                      className={cn(
                        'relative flex items-center px-8 py-2 rounded-md text-sm',
                        'cursor-pointer outline-none',
                        'hover:bg-accent focus:bg-accent'
                      )}
                    >
                      <Select.ItemIndicator className="absolute left-2">
                        <Check className="h-4 w-4" />
                      </Select.ItemIndicator>
                      <Select.ItemText>{unit.label}</Select.ItemText>
                    </Select.Item>
                  ))}
                </Select.Viewport>
              </Select.Content>
            </Select.Portal>
          </Select.Root>
        </div>
      </div>

      {/* Numeric display */}
      <div className="text-xs text-muted-foreground">
        {linked ? (
          <span>All sides: {value.top}{value.unit}</span>
        ) : (
          <span>
            T: {value.top}{value.unit} R: {value.right}{value.unit} B: {value.bottom}{value.unit} L: {value.left}{value.unit}
          </span>
        )}
      </div>
    </div>
  );
}
