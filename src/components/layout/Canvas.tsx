import { useState, useMemo } from 'react';
import * as Select from '@radix-ui/react-select';
import { ChevronDown, Check, ZoomIn, ZoomOut, Sun, Moon } from 'lucide-react';
import Editor from '@monaco-editor/react';
import { cn } from '../../utils/cn';
import { useThemeStore } from '../../store/themeStore';
import { generateCSS } from '../../generators/cssGenerator';
import { PreviewFrame } from '../preview/PreviewFrame';
import { SLIDE_TYPES, SLIDE_TYPE_LABELS } from '../../constants/defaultConfig';
import type { SlideType } from '../../types/theme';

interface CanvasProps {
  showCode: boolean;
}

const ZOOM_LEVELS = [25, 50, 75, 100];

export function Canvas({ showCode }: CanvasProps) {
  const { config, selectedSlideType, setSelectedSlideType } = useThemeStore();
  const [zoom, setZoom] = useState(75);
  const [vscodeTheme, setVscodeTheme] = useState<'light' | 'dark'>('dark');

  const css = useMemo(() => generateCSS(config), [config]);

  const currentSlideType = selectedSlideType || 'default';

  const handleZoomIn = () => {
    const idx = ZOOM_LEVELS.indexOf(zoom);
    if (idx < ZOOM_LEVELS.length - 1) {
      setZoom(ZOOM_LEVELS[idx + 1]);
    }
  };

  const handleZoomOut = () => {
    const idx = ZOOM_LEVELS.indexOf(zoom);
    if (idx > 0) {
      setZoom(ZOOM_LEVELS[idx - 1]);
    }
  };

  const toggleVscodeTheme = () => {
    setVscodeTheme(vscodeTheme === 'dark' ? 'light' : 'dark');
  };

  return (
    <div className="flex-1 flex flex-col h-full overflow-hidden bg-muted/20">
      {/* Toolbar */}
      <div className="h-12 border-b border-border bg-card px-4 flex items-center justify-between gap-4">
        {/* Left: Slide type selector */}
        <div className="flex items-center gap-2">
          <span className="text-sm text-muted-foreground">Preview:</span>
          <Select.Root
            value={currentSlideType}
            onValueChange={(v) => setSelectedSlideType(v as SlideType)}
          >
            <Select.Trigger
              className={cn(
                'flex items-center gap-2 px-3 py-1.5 rounded-md border border-input',
                'bg-background text-foreground text-sm',
                'hover:bg-accent transition-colors'
              )}
            >
              <Select.Value />
              <Select.Icon>
                <ChevronDown className="h-4 w-4 opacity-50" />
              </Select.Icon>
            </Select.Trigger>
            <Select.Portal>
              <Select.Content className="z-50 bg-popover border border-border rounded-lg shadow-lg">
                <Select.Viewport className="p-1">
                  {SLIDE_TYPES.map((type) => (
                    <Select.Item
                      key={type}
                      value={type}
                      className={cn(
                        'relative flex items-center px-8 py-2 rounded-md text-sm',
                        'cursor-pointer outline-none',
                        'hover:bg-accent focus:bg-accent'
                      )}
                    >
                      <Select.ItemIndicator className="absolute left-2">
                        <Check className="h-4 w-4" />
                      </Select.ItemIndicator>
                      <Select.ItemText>{SLIDE_TYPE_LABELS[type]}</Select.ItemText>
                    </Select.Item>
                  ))}
                </Select.Viewport>
              </Select.Content>
            </Select.Portal>
          </Select.Root>
        </div>

        {/* Right: VS Code theme toggle and Zoom controls (only for preview) */}
        {!showCode && (
          <div className="flex items-center gap-4">
            {/* VS Code Theme Toggle */}
            <div className="flex items-center gap-2">
              <span className="text-xs text-muted-foreground">VS Code:</span>
              <button
                onClick={toggleVscodeTheme}
                className={cn(
                  'flex items-center gap-1.5 px-2 py-1 rounded-md text-xs border border-input',
                  'hover:bg-accent transition-colors'
                )}
                title={`Switch to ${vscodeTheme === 'dark' ? 'light' : 'dark'} theme`}
              >
                {vscodeTheme === 'dark' ? (
                  <>
                    <Moon className="h-3.5 w-3.5" />
                    <span>Dark</span>
                  </>
                ) : (
                  <>
                    <Sun className="h-3.5 w-3.5" />
                    <span>Light</span>
                  </>
                )}
              </button>
            </div>

            {/* Divider */}
            <div className="h-6 w-px bg-border" />

            {/* Zoom controls */}
            <div className="flex items-center gap-2">
              <button
                onClick={handleZoomOut}
                disabled={zoom === ZOOM_LEVELS[0]}
                className={cn(
                  'p-1.5 rounded hover:bg-accent transition-colors',
                  zoom === ZOOM_LEVELS[0] && 'opacity-50 cursor-not-allowed'
                )}
              >
                <ZoomOut className="h-4 w-4" />
              </button>

              <div className="flex items-center gap-1">
                {ZOOM_LEVELS.map((level) => (
                  <button
                    key={level}
                    onClick={() => setZoom(level)}
                    className={cn(
                      'px-2 py-1 rounded text-xs transition-colors',
                      zoom === level
                        ? 'bg-primary text-primary-foreground'
                        : 'hover:bg-accent'
                    )}
                  >
                    {level}%
                  </button>
                ))}
              </div>

              <button
                onClick={handleZoomIn}
                disabled={zoom === ZOOM_LEVELS[ZOOM_LEVELS.length - 1]}
                className={cn(
                  'p-1.5 rounded hover:bg-accent transition-colors',
                  zoom === ZOOM_LEVELS[ZOOM_LEVELS.length - 1] && 'opacity-50 cursor-not-allowed'
                )}
              >
                <ZoomIn className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex-1 overflow-hidden">
        {showCode ? (
          <Editor
            height="100%"
            defaultLanguage="css"
            value={css}
            theme="vs-dark"
            options={{
              readOnly: true,
              minimap: { enabled: false },
              fontSize: 14,
              lineNumbers: 'on',
              scrollBeyondLastLine: false,
              wordWrap: 'on',
              padding: { top: 16 },
            }}
          />
        ) : (
          <PreviewFrame slideType={currentSlideType} zoom={zoom} vscodeTheme={vscodeTheme} />
        )}
      </div>
    </div>
  );
}
