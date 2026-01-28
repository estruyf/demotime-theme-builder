import * as Slider from '@radix-ui/react-slider';
import { cn } from '../../utils/cn';

interface SliderInputProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  label?: string;
  unit?: string;
  showInput?: boolean;
  className?: string;
  disabled?: boolean;
}

export function SliderInput({
  value,
  onChange,
  min = 0,
  max = 100,
  step = 1,
  label,
  unit = '',
  showInput = true,
  className,
  disabled = false,
}: SliderInputProps) {
  return (
    <div className={cn('flex flex-col gap-2', className)}>
      {label && (
        <div className="flex items-center justify-between">
          <label className="text-sm font-medium text-muted-foreground">{label}</label>
          {showInput && (
            <div className="flex items-center gap-1">
              <input
                type="number"
                value={value}
                onChange={(e) => onChange(Number(e.target.value))}
                min={min}
                max={max}
                step={step}
                disabled={disabled}
                className={cn(
                  'w-16 px-2 py-1 rounded border border-input',
                  'bg-background text-foreground text-sm text-right',
                  'focus:outline-none focus:ring-2 focus:ring-ring',
                  disabled && 'opacity-50 cursor-not-allowed'
                )}
              />
              {unit && <span className="text-sm text-muted-foreground">{unit}</span>}
            </div>
          )}
        </div>
      )}

      <Slider.Root
        value={[value]}
        onValueChange={([v]) => onChange(v)}
        min={min}
        max={max}
        step={step}
        disabled={disabled}
        className={cn(
          'relative flex items-center select-none touch-none w-full h-5',
          disabled && 'opacity-50'
        )}
      >
        <Slider.Track className="bg-muted relative grow rounded-full h-2">
          <Slider.Range className="absolute bg-primary rounded-full h-full" />
        </Slider.Track>
        <Slider.Thumb
          className={cn(
            'block w-5 h-5 bg-background border-2 border-primary rounded-full',
            'hover:bg-accent transition-colors',
            'focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2',
            disabled && 'cursor-not-allowed'
          )}
        />
      </Slider.Root>
    </div>
  );
}
