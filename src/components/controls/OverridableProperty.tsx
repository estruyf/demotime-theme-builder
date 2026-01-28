import type { ReactNode } from 'react';
import { Link2, Pencil, RotateCcw } from 'lucide-react';
import * as Tooltip from '@radix-ui/react-tooltip';
import { cn } from '../../utils/cn';

interface OverridablePropertyProps<T> {
  label: string;
  globalValue: T;
  overrideValue: T | undefined;
  onOverride: (value: T) => void;
  onReset: () => void;
  renderControl: (value: T, onChange: (v: T) => void, isOverridden: boolean) => ReactNode;
  className?: string;
  description?: string;
}

export function OverridableProperty<T>({
  label,
  globalValue,
  overrideValue,
  onOverride,
  onReset,
  renderControl,
  className,
  description,
}: OverridablePropertyProps<T>) {
  const isOverridden = overrideValue !== undefined;
  const currentValue = isOverridden ? overrideValue : globalValue;

  const handleChange = (value: T) => {
    onOverride(value);
  };

  const handleEnableOverride = () => {
    // Copy global value as starting point for override
    onOverride(globalValue);
  };

  return (
    <Tooltip.Provider delayDuration={300}>
      <div
        className={cn(
          'relative group rounded-lg border p-3 transition-colors',
          isOverridden
            ? 'border-primary/50 bg-primary/5'
            : 'border-dashed border-muted-foreground/30 hover:border-muted-foreground/50',
          className
        )}
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            {/* Status icon */}
            <Tooltip.Root>
              <Tooltip.Trigger asChild>
                <button
                  onClick={isOverridden ? undefined : handleEnableOverride}
                  className={cn(
                    'p-1 rounded transition-colors',
                    isOverridden
                      ? 'text-primary cursor-default'
                      : 'text-muted-foreground hover:text-foreground hover:bg-accent cursor-pointer'
                  )}
                >
                  {isOverridden ? (
                    <Pencil className="h-4 w-4" />
                  ) : (
                    <Link2 className="h-4 w-4" />
                  )}
                </button>
              </Tooltip.Trigger>
              <Tooltip.Portal>
                <Tooltip.Content
                  className="z-50 px-3 py-1.5 text-sm bg-popover border border-border rounded-md shadow-md"
                  sideOffset={5}
                >
                  {isOverridden ? 'Overridden value' : 'Inherited from global (click to override)'}
                  <Tooltip.Arrow className="fill-popover" />
                </Tooltip.Content>
              </Tooltip.Portal>
            </Tooltip.Root>

            {/* Label */}
            <span className="text-sm font-medium">{label}</span>
          </div>

          {/* Reset button */}
          {isOverridden && (
            <Tooltip.Root>
              <Tooltip.Trigger asChild>
                <button
                  onClick={onReset}
                  className={cn(
                    'p-1 rounded text-muted-foreground',
                    'hover:text-foreground hover:bg-accent transition-colors'
                  )}
                >
                  <RotateCcw className="h-4 w-4" />
                </button>
              </Tooltip.Trigger>
              <Tooltip.Portal>
                <Tooltip.Content
                  className="z-50 px-3 py-1.5 text-sm bg-popover border border-border rounded-md shadow-md"
                  sideOffset={5}
                >
                  Reset to global value
                  <Tooltip.Arrow className="fill-popover" />
                </Tooltip.Content>
              </Tooltip.Portal>
            </Tooltip.Root>
          )}
        </div>

        {/* Status badge */}
        <div className="mb-2">
          <span
            className={cn(
              'inline-flex items-center px-2 py-0.5 rounded-full text-xs',
              isOverridden
                ? 'bg-primary/10 text-primary'
                : 'bg-muted text-muted-foreground'
            )}
          >
            {isOverridden ? 'Custom' : 'Inherited'}
          </span>
        </div>

        {/* Control */}
        <div className={cn(!isOverridden && 'opacity-60')}>
          {renderControl(currentValue, handleChange, isOverridden)}
        </div>

        {/* Description */}
        {description && (
          <p className="mt-2 text-xs text-muted-foreground">{description}</p>
        )}

        {/* Global value hint when overridden */}
        {isOverridden && (
          <div className="mt-2 text-xs text-muted-foreground">
            Global: {String(globalValue)}
          </div>
        )}
      </div>
    </Tooltip.Provider>
  );
}

// Simplified version for inline use
interface SimpleOverridableProps<T> {
  globalValue: T;
  overrideValue: T | undefined;
  onOverride: (value: T) => void;
  onReset: () => void;
  children: (value: T, onChange: (v: T) => void) => ReactNode;
}

export function SimpleOverridable<T>({
  globalValue,
  overrideValue,
  onOverride,
  onReset,
  children,
}: SimpleOverridableProps<T>) {
  const isOverridden = overrideValue !== undefined;
  const currentValue = isOverridden ? overrideValue : globalValue;

  return (
    <div className="flex items-center gap-2">
      {children(currentValue, onOverride)}
      {isOverridden && (
        <button
          onClick={onReset}
          className="p-1 rounded text-muted-foreground hover:text-foreground hover:bg-accent"
          title="Reset to global"
        >
          <RotateCcw className="h-3 w-3" />
        </button>
      )}
    </div>
  );
}
