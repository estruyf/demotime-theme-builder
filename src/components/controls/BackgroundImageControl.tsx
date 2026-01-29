import * as Select from '@radix-ui/react-select';
import { ChevronDown, Check, Image as ImageIcon, X } from 'lucide-react';
import { cn } from '../../utils/cn';
import { useThemeStore } from '../../store/themeStore';
import type { BackgroundImageSettings } from '../../types/theme';

interface BackgroundImageControlProps {
  value?: BackgroundImageSettings | null;
  onChange: (settings: BackgroundImageSettings | undefined) => void;
  onClear?: () => void;
  showClear?: boolean;
}

const defaultSettings: BackgroundImageSettings = {
  image: '',
  repeat: 'no-repeat',
  size: 'cover',
  position: 'center center',
  opacity: 1,
};

export function BackgroundImageControl({
  value,
  onChange,
  onClear,
  showClear = false,
}: BackgroundImageControlProps) {
  const { config } = useThemeStore();
  const imageAssets = config.assets.assets.filter((a) => a.type === 'image');

  const settings: BackgroundImageSettings = value || defaultSettings;

  const updateSetting = <K extends keyof BackgroundImageSettings>(
    key: K,
    newValue: BackgroundImageSettings[K]
  ) => {
    onChange({
      ...settings,
      [key]: newValue,
    });
  };

  const handleAssetSelect = (assetPath: string) => {
    onChange({
      ...settings,
      image: assetPath,
    });
  };

  // Get preview URL - use dataUrl for assets, otherwise use the path directly
  const getPreviewUrl = (imagePath: string): string => {
    // Check if this path matches an asset
    const matchingAsset = config.assets.assets.find(
      (a) => a.path === imagePath || a.filename === imagePath.split('/').pop()
    );
    if (matchingAsset?.dataUrl) {
      return matchingAsset.dataUrl;
    }
    // If it starts with data: it's already a data URL
    if (imagePath.startsWith('data:')) {
      return imagePath;
    }
    // If it's a full URL, use it
    if (imagePath.startsWith('http://') || imagePath.startsWith('https://')) {
      return imagePath;
    }
    // For relative paths like .demo/assets/file.png, we can't preview them
    // Return empty to hide the preview
    return '';
  };

  return (
    <div className="space-y-3 p-3 rounded-lg border border-border">
      <div className="flex items-center justify-between">
        <h4 className="text-sm font-medium">Background Image</h4>
        {showClear && onClear && (
          <button
            onClick={onClear}
            className={cn(
              'flex items-center gap-1 px-2 py-1 rounded text-xs',
              'text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors'
            )}
          >
            <X className="h-3 w-3" />
            Clear
          </button>
        )}
      </div>

      {/* Image Source */}
      <div>
        <label className="text-xs text-muted-foreground block mb-1">Image Source</label>
        <div className="flex gap-2">
          <input
            type="text"
            value={settings.image || ''}
            onChange={(e) => updateSetting('image', e.target.value)}
            placeholder="URL or asset path..."
            className={cn(
              'flex-1 px-3 py-2 rounded-md border border-input',
              'bg-background text-foreground text-sm',
              'focus:outline-none focus:ring-2 focus:ring-ring'
            )}
          />
          {imageAssets.length > 0 && (
            <Select.Root onValueChange={handleAssetSelect}>
              <Select.Trigger
                className={cn(
                  'flex items-center gap-1 px-2 py-2 rounded-md border border-input',
                  'bg-background text-foreground text-sm',
                  'hover:bg-accent transition-colors'
                )}
                title="Select from assets"
              >
                <ImageIcon className="h-4 w-4" />
                <Select.Icon>
                  <ChevronDown className="h-3 w-3" />
                </Select.Icon>
              </Select.Trigger>
              <Select.Portal>
                <Select.Content
                  className="bg-popover border border-border rounded-lg shadow-lg max-h-64 overflow-auto"
                  position="popper"
                  sideOffset={5}
                  style={{ zIndex: 9999 }}
                >
                  <Select.Viewport className="p-1">
                    {imageAssets.map((asset) => (
                      <Select.Item
                        key={asset.id}
                        value={asset.path}
                        className={cn(
                          'relative flex items-center gap-2 px-3 py-2 rounded-md text-sm',
                          'cursor-pointer outline-none',
                          'hover:bg-accent focus:bg-accent',
                          'data-[highlighted]:bg-accent'
                        )}
                      >
                        {asset.dataUrl && (
                          <img
                            src={asset.dataUrl}
                            alt={asset.filename}
                            className="w-6 h-6 rounded object-cover"
                          />
                        )}
                        <Select.ItemText>{asset.filename}</Select.ItemText>
                        <Select.ItemIndicator className="absolute right-2">
                          <Check className="h-4 w-4" />
                        </Select.ItemIndicator>
                      </Select.Item>
                    ))}
                  </Select.Viewport>
                </Select.Content>
              </Select.Portal>
            </Select.Root>
          )}
        </div>
      </div>

      {/* Preview */}
      {settings.image && (
        (() => {
          const previewUrl = getPreviewUrl(settings.image);
          if (!previewUrl) {
            return (
              <div className="h-20 rounded-md border border-border bg-muted flex items-center justify-center">
                <span className="text-xs text-muted-foreground">
                  Preview unavailable for: {settings.image}
                </span>
              </div>
            );
          }
          return (
            <div
              className="h-20 rounded-md border border-border"
              style={{
                backgroundImage: `url(${previewUrl})`,
                backgroundRepeat: settings.repeat,
                backgroundSize: settings.size,
                backgroundPosition: settings.position,
              }}
            />
          );
        })()
      )}

      {/* Settings Grid */}
      <div className="grid grid-cols-2 gap-3">
        {/* Size */}
        <div>
          <label className="text-xs text-muted-foreground block mb-1">Size</label>
          <Select.Root
            value={settings.size}
            onValueChange={(v) => updateSetting('size', v)}
          >
            <Select.Trigger
              className={cn(
                'flex items-center justify-between w-full px-2 py-1.5 rounded-md border border-input',
                'bg-background text-foreground text-sm'
              )}
            >
              <Select.Value />
              <Select.Icon>
                <ChevronDown className="h-4 w-4" />
              </Select.Icon>
            </Select.Trigger>
            <Select.Portal>
              <Select.Content className="z-50 bg-popover border border-border rounded-lg shadow-lg">
                <Select.Viewport className="p-1">
                  {['cover', 'contain', 'auto', '100%'].map((v) => (
                    <Select.Item
                      key={v}
                      value={v}
                      className={cn(
                        'relative flex items-center px-6 py-1.5 rounded-md text-sm',
                        'cursor-pointer outline-none',
                        'hover:bg-accent focus:bg-accent'
                      )}
                    >
                      <Select.ItemIndicator className="absolute left-1">
                        <Check className="h-3 w-3" />
                      </Select.ItemIndicator>
                      <Select.ItemText>{v}</Select.ItemText>
                    </Select.Item>
                  ))}
                </Select.Viewport>
              </Select.Content>
            </Select.Portal>
          </Select.Root>
        </div>

        {/* Repeat */}
        <div>
          <label className="text-xs text-muted-foreground block mb-1">Repeat</label>
          <Select.Root
            value={settings.repeat}
            onValueChange={(v) => updateSetting('repeat', v as BackgroundImageSettings['repeat'])}
          >
            <Select.Trigger
              className={cn(
                'flex items-center justify-between w-full px-2 py-1.5 rounded-md border border-input',
                'bg-background text-foreground text-sm'
              )}
            >
              <Select.Value />
              <Select.Icon>
                <ChevronDown className="h-4 w-4" />
              </Select.Icon>
            </Select.Trigger>
            <Select.Portal>
              <Select.Content className="z-50 bg-popover border border-border rounded-lg shadow-lg">
                <Select.Viewport className="p-1">
                  {['no-repeat', 'repeat', 'repeat-x', 'repeat-y'].map((v) => (
                    <Select.Item
                      key={v}
                      value={v}
                      className={cn(
                        'relative flex items-center px-6 py-1.5 rounded-md text-sm',
                        'cursor-pointer outline-none',
                        'hover:bg-accent focus:bg-accent'
                      )}
                    >
                      <Select.ItemIndicator className="absolute left-1">
                        <Check className="h-3 w-3" />
                      </Select.ItemIndicator>
                      <Select.ItemText>{v}</Select.ItemText>
                    </Select.Item>
                  ))}
                </Select.Viewport>
              </Select.Content>
            </Select.Portal>
          </Select.Root>
        </div>
      </div>

      {/* Position */}
      <div>
        <label className="text-xs text-muted-foreground block mb-1">Position</label>
        <input
          type="text"
          value={settings.position}
          onChange={(e) => updateSetting('position', e.target.value)}
          placeholder="center center"
          className={cn(
            'w-full px-2 py-1.5 rounded-md border border-input',
            'bg-background text-foreground text-sm',
            'focus:outline-none focus:ring-2 focus:ring-ring'
          )}
        />
      </div>

      {/* Opacity */}
      <div>
        <label className="text-xs text-muted-foreground block mb-1">
          Opacity: {(settings.opacity ?? 1) * 100}%
        </label>
        <input
          type="range"
          min="0"
          max="1"
          step="0.1"
          value={settings.opacity ?? 1}
          onChange={(e) => updateSetting('opacity', parseFloat(e.target.value))}
          className="w-full"
        />
      </div>
    </div>
  );
}
