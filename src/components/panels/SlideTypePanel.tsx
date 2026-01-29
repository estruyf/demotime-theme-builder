import * as ScrollArea from '@radix-ui/react-scroll-area';
import * as Select from '@radix-ui/react-select';
import { ChevronDown, Check, RotateCcw, Copy } from 'lucide-react';
import { cn } from '../../utils/cn';
import { useThemeStore } from '../../store/themeStore';
import { SLIDE_TYPE_LABELS, SLIDE_TYPE_DESCRIPTIONS, SLIDE_TYPES } from '../../constants/defaultConfig';
import { ColorPicker, SpacingControl, BackgroundImageControl } from '../controls';
import { OverridableProperty } from '../controls/OverridableProperty';
import type { SlideType, SlideTypeConfig } from '../../types/theme';

interface SlideTypePanelProps {
  slideType: SlideType;
}

export function SlideTypePanel({ slideType }: SlideTypePanelProps) {
  const {
    config,
    setSlideOverride,
    resetSlideProperty,
    resetAllSlideOverrides,
    copyOverridesFromSlide,
    getOverriddenProperties,
    toggleSlideEnabled,
  } = useThemeStore();

  const slideConfig = config.slideTypes[slideType];
  const globalConfig = config.global;
  const overriddenProperties = getOverriddenProperties(slideType);

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-lg font-semibold">{SLIDE_TYPE_LABELS[slideType]}</h2>
          <div className="flex items-center gap-2">
            {/* Enable toggle */}
            <button
              onClick={() => toggleSlideEnabled(slideType)}
              className={cn(
                'px-3 py-1 rounded-md text-sm transition-colors',
                slideConfig.enabled
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted text-muted-foreground'
              )}
            >
              {slideConfig.enabled ? 'Enabled' : 'Disabled'}
            </button>
          </div>
        </div>
        <p className="text-sm text-muted-foreground">
          {SLIDE_TYPE_DESCRIPTIONS[slideType]}
        </p>

        {/* Override summary */}
        {overriddenProperties.length > 0 && (
          <div className="mt-3 flex items-center gap-2">
            <span className="text-sm text-muted-foreground">
              {overriddenProperties.length} override{overriddenProperties.length !== 1 ? 's' : ''}
            </span>
            <button
              onClick={() => resetAllSlideOverrides(slideType)}
              className={cn(
                'flex items-center gap-1 px-2 py-1 rounded text-xs',
                'text-muted-foreground hover:text-foreground hover:bg-accent transition-colors'
              )}
            >
              <RotateCcw className="h-3 w-3" />
              Reset All
            </button>
          </div>
        )}

        {/* Copy from another slide */}
        <div className="mt-3">
          <Select.Root onValueChange={(value) => copyOverridesFromSlide(value as SlideType, slideType)}>
            <Select.Trigger
              className={cn(
                'flex items-center gap-2 px-3 py-1.5 rounded-md border border-input',
                'text-sm text-muted-foreground hover:bg-accent transition-colors'
              )}
            >
              <Copy className="h-4 w-4" />
              <span>Copy from...</span>
              <Select.Icon>
                <ChevronDown className="h-4 w-4" />
              </Select.Icon>
            </Select.Trigger>
            <Select.Portal>
              <Select.Content className="z-50 bg-popover border border-border rounded-lg shadow-lg">
                <Select.Viewport className="p-1">
                  {SLIDE_TYPES.filter(t => t !== slideType).map((type) => (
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
      </div>

      {/* Content */}
      <ScrollArea.Root className="flex-1 overflow-hidden">
        <ScrollArea.Viewport className="h-full w-full p-4">
          <div className="space-y-6">
            {/* Colors Section */}
            <section className="space-y-4">
              <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
                Colors
              </h3>

              <div className="grid grid-cols-1 gap-4">
                <OverridableProperty
                  label="Background Color"
                  globalValue={globalConfig.backgroundColor}
                  overrideValue={slideConfig.backgroundColor}
                  onOverride={(value) => setSlideOverride(slideType, 'backgroundColor', value)}
                  onReset={() => resetSlideProperty(slideType, 'backgroundColor')}
                  renderControl={(value, onChange) => (
                    <ColorPicker value={value} onChange={onChange} />
                  )}
                />

                <OverridableProperty
                  label="Text Color"
                  globalValue={globalConfig.textColor}
                  overrideValue={slideConfig.textColor}
                  onOverride={(value) => setSlideOverride(slideType, 'textColor', value)}
                  onReset={() => resetSlideProperty(slideType, 'textColor')}
                  renderControl={(value, onChange) => (
                    <ColorPicker value={value} onChange={onChange} />
                  )}
                />

                <OverridableProperty
                  label="Heading Color"
                  globalValue={globalConfig.headingColor}
                  overrideValue={slideConfig.headingColor}
                  onOverride={(value) => setSlideOverride(slideType, 'headingColor', value)}
                  onReset={() => resetSlideProperty(slideType, 'headingColor')}
                  renderControl={(value, onChange) => (
                    <ColorPicker value={value} onChange={onChange} />
                  )}
                />

                <OverridableProperty
                  label="Heading Background"
                  globalValue={globalConfig.headingBackgroundColor}
                  overrideValue={slideConfig.headingBackgroundColor}
                  onOverride={(value) => setSlideOverride(slideType, 'headingBackgroundColor', value)}
                  onReset={() => resetSlideProperty(slideType, 'headingBackgroundColor')}
                  renderControl={(value, onChange) => (
                    <ColorPicker value={value} onChange={onChange} />
                  )}
                />
              </div>
            </section>

            {/* Background Image Section */}
            <section className="space-y-4">
              <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
                Background Image
              </h3>
              <BackgroundImageControl
                value={slideConfig.backgroundImage === null ? undefined : slideConfig.backgroundImage}
                onChange={(settings) => setSlideOverride(slideType, 'backgroundImage', settings || null)}
                onClear={() => resetSlideProperty(slideType, 'backgroundImage')}
                showClear={slideConfig.backgroundImage !== undefined}
              />
            </section>

            {/* Typography Section */}
            <section className="space-y-4">
              <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
                Typography
              </h3>

              <div className="grid grid-cols-1 gap-4">
                <OverridableProperty
                  label="Font Size"
                  globalValue={globalConfig.fontSize}
                  overrideValue={slideConfig.fontSize}
                  onOverride={(value) => setSlideOverride(slideType, 'fontSize', value)}
                  onReset={() => resetSlideProperty(slideType, 'fontSize')}
                  renderControl={(value, onChange) => (
                    <input
                      type="text"
                      value={value}
                      onChange={(e) => onChange(e.target.value)}
                      className={cn(
                        'w-full px-3 py-2 rounded-md border border-input',
                        'bg-background text-foreground text-sm',
                        'focus:outline-none focus:ring-2 focus:ring-ring'
                      )}
                    />
                  )}
                />

                <OverridableProperty
                  label="Line Height"
                  globalValue={globalConfig.lineHeight}
                  overrideValue={slideConfig.lineHeight}
                  onOverride={(value) => setSlideOverride(slideType, 'lineHeight', value)}
                  onReset={() => resetSlideProperty(slideType, 'lineHeight')}
                  renderControl={(value, onChange) => (
                    <input
                      type="text"
                      value={value}
                      onChange={(e) => onChange(e.target.value)}
                      className={cn(
                        'w-full px-3 py-2 rounded-md border border-input',
                        'bg-background text-foreground text-sm',
                        'focus:outline-none focus:ring-2 focus:ring-ring'
                      )}
                    />
                  )}
                />
              </div>
            </section>

            {/* Spacing Section */}
            <section className="space-y-4">
              <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
                Spacing
              </h3>

              <OverridableProperty
                label="Content Padding"
                globalValue={globalConfig.contentPadding}
                overrideValue={slideConfig.contentPadding}
                onOverride={(value) => setSlideOverride(slideType, 'contentPadding', value)}
                onReset={() => resetSlideProperty(slideType, 'contentPadding')}
                renderControl={(value, onChange) => (
                  <SpacingControl value={value} onChange={onChange} />
                )}
              />

              <OverridableProperty
                label="Element Spacing"
                globalValue={globalConfig.elementSpacing}
                overrideValue={slideConfig.elementSpacing}
                onOverride={(value) => setSlideOverride(slideType, 'elementSpacing', value)}
                onReset={() => resetSlideProperty(slideType, 'elementSpacing')}
                renderControl={(value, onChange) => (
                  <input
                    type="text"
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    className={cn(
                      'w-full px-3 py-2 rounded-md border border-input',
                      'bg-background text-foreground text-sm',
                      'focus:outline-none focus:ring-2 focus:ring-ring'
                    )}
                  />
                )}
              />
            </section>

            {/* Layout-Specific Settings */}
            <section className="space-y-4">
              <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
                Layout Settings
              </h3>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium mb-1 block">Content Alignment</label>
                  <Select.Root
                    value={slideConfig.contentAlignment}
                    onValueChange={(v) => setSlideOverride(slideType, 'contentAlignment', v as SlideTypeConfig['contentAlignment'])}
                  >
                    <Select.Trigger className={cn(
                      'flex items-center justify-between w-full px-3 py-2 rounded-md border border-input',
                      'bg-background text-foreground text-sm'
                    )}>
                      <Select.Value />
                      <Select.Icon><ChevronDown className="h-4 w-4" /></Select.Icon>
                    </Select.Trigger>
                    <Select.Portal>
                      <Select.Content className="z-50 bg-popover border border-border rounded-lg shadow-lg">
                        <Select.Viewport className="p-1">
                          {['start', 'center', 'end'].map((v) => (
                            <Select.Item key={v} value={v} className={cn(
                              'relative flex items-center px-8 py-2 rounded-md text-sm cursor-pointer outline-none',
                              'hover:bg-accent focus:bg-accent'
                            )}>
                              <Select.ItemIndicator className="absolute left-2">
                                <Check className="h-4 w-4" />
                              </Select.ItemIndicator>
                              <Select.ItemText>{v.charAt(0).toUpperCase() + v.slice(1)}</Select.ItemText>
                            </Select.Item>
                          ))}
                        </Select.Viewport>
                      </Select.Content>
                    </Select.Portal>
                  </Select.Root>
                </div>

                <div>
                  <label className="text-sm font-medium mb-1 block">Text Align</label>
                  <Select.Root
                    value={slideConfig.textAlign}
                    onValueChange={(v) => setSlideOverride(slideType, 'textAlign', v as SlideTypeConfig['textAlign'])}
                  >
                    <Select.Trigger className={cn(
                      'flex items-center justify-between w-full px-3 py-2 rounded-md border border-input',
                      'bg-background text-foreground text-sm'
                    )}>
                      <Select.Value />
                      <Select.Icon><ChevronDown className="h-4 w-4" /></Select.Icon>
                    </Select.Trigger>
                    <Select.Portal>
                      <Select.Content className="z-50 bg-popover border border-border rounded-lg shadow-lg">
                        <Select.Viewport className="p-1">
                          {['left', 'center', 'right'].map((v) => (
                            <Select.Item key={v} value={v} className={cn(
                              'relative flex items-center px-8 py-2 rounded-md text-sm cursor-pointer outline-none',
                              'hover:bg-accent focus:bg-accent'
                            )}>
                              <Select.ItemIndicator className="absolute left-2">
                                <Check className="h-4 w-4" />
                              </Select.ItemIndicator>
                              <Select.ItemText>{v.charAt(0).toUpperCase() + v.slice(1)}</Select.ItemText>
                            </Select.Item>
                          ))}
                        </Select.Viewport>
                      </Select.Content>
                    </Select.Portal>
                  </Select.Root>
                </div>
              </div>

              {/* Slide-specific options based on type */}
              {renderSpecialConfig(slideType, slideConfig, setSlideOverride)}
            </section>
          </div>
        </ScrollArea.Viewport>
        <ScrollArea.Scrollbar
          className="flex select-none touch-none p-0.5 bg-muted transition-colors hover:bg-muted/80 data-[orientation=vertical]:w-2.5"
          orientation="vertical"
        >
          <ScrollArea.Thumb className="flex-1 bg-border rounded-full relative" />
        </ScrollArea.Scrollbar>
      </ScrollArea.Root>
    </div>
  );
}

function renderSpecialConfig(
  slideType: SlideType,
  slideConfig: SlideTypeConfig,
  setSlideOverride: <K extends keyof SlideTypeConfig>(type: SlideType, property: K, value: SlideTypeConfig[K]) => void
) {
  const specialConfig = slideConfig.specialConfig || {};

  const updateSpecialConfig = (key: string, value: unknown) => {
    setSlideOverride(slideType, 'specialConfig', {
      ...specialConfig,
      [key]: value,
    });
  };

  switch (slideType) {
    case 'intro':
    case 'section':
      return (
        <div className="mt-4">
          <label className="text-sm font-medium mb-1 block">Max Width</label>
          <input
            type="text"
            value={specialConfig.maxWidth || '80%'}
            onChange={(e) => updateSpecialConfig('maxWidth', e.target.value)}
            placeholder="80%"
            className={cn(
              'w-full px-3 py-2 rounded-md border border-input',
              'bg-background text-foreground text-sm',
              'focus:outline-none focus:ring-2 focus:ring-ring'
            )}
          />
        </div>
      );

    case 'image-left':
    case 'image-right':
      return (
        <div className="mt-4 space-y-3">
          <div>
            <label className="text-sm font-medium mb-1 block">Split Ratio</label>
            <input
              type="text"
              value={specialConfig.splitRatio || '1fr 1fr'}
              onChange={(e) => updateSpecialConfig('splitRatio', e.target.value)}
              placeholder="1fr 1fr"
              className={cn(
                'w-full px-3 py-2 rounded-md border border-input',
                'bg-background text-foreground text-sm',
                'focus:outline-none focus:ring-2 focus:ring-ring'
              )}
            />
            <p className="text-xs text-muted-foreground mt-1">CSS grid template columns</p>
          </div>
          <div>
            <label className="text-sm font-medium mb-1 block">Image Position</label>
            <input
              type="text"
              value={specialConfig.imagePosition || 'center center'}
              onChange={(e) => updateSpecialConfig('imagePosition', e.target.value)}
              placeholder="center center"
              className={cn(
                'w-full px-3 py-2 rounded-md border border-input',
                'bg-background text-foreground text-sm',
                'focus:outline-none focus:ring-2 focus:ring-ring'
              )}
            />
          </div>
          <div>
            <label className="text-sm font-medium mb-1 block">Image Size Mode</label>
            <Select.Root
              value={specialConfig.imageSizeMode || 'cover'}
              onValueChange={(v) => updateSpecialConfig('imageSizeMode', v)}
            >
              <Select.Trigger className={cn(
                'flex items-center justify-between w-full px-3 py-2 rounded-md border border-input',
                'bg-background text-foreground text-sm'
              )}>
                <Select.Value />
                <Select.Icon><ChevronDown className="h-4 w-4" /></Select.Icon>
              </Select.Trigger>
              <Select.Portal>
                <Select.Content className="z-50 bg-popover border border-border rounded-lg shadow-lg">
                  <Select.Viewport className="p-1">
                    {['cover', 'contain'].map((v) => (
                      <Select.Item key={v} value={v} className={cn(
                        'relative flex items-center px-8 py-2 rounded-md text-sm cursor-pointer outline-none',
                        'hover:bg-accent focus:bg-accent'
                      )}>
                        <Select.ItemIndicator className="absolute left-2">
                          <Check className="h-4 w-4" />
                        </Select.ItemIndicator>
                        <Select.ItemText>{v.charAt(0).toUpperCase() + v.slice(1)}</Select.ItemText>
                      </Select.Item>
                    ))}
                  </Select.Viewport>
                </Select.Content>
              </Select.Portal>
            </Select.Root>
          </div>
        </div>
      );

    case 'two-columns':
      return (
        <div className="mt-4 space-y-3">
          <div>
            <label className="text-sm font-medium mb-1 block">Column Ratio</label>
            <input
              type="text"
              value={specialConfig.columnRatio || '1fr 1fr'}
              onChange={(e) => updateSpecialConfig('columnRatio', e.target.value)}
              placeholder="1fr 1fr"
              className={cn(
                'w-full px-3 py-2 rounded-md border border-input',
                'bg-background text-foreground text-sm',
                'focus:outline-none focus:ring-2 focus:ring-ring'
              )}
            />
          </div>
          <div>
            <label className="text-sm font-medium mb-1 block">Column Gap</label>
            <input
              type="text"
              value={specialConfig.columnGap || '40px'}
              onChange={(e) => updateSpecialConfig('columnGap', e.target.value)}
              placeholder="40px"
              className={cn(
                'w-full px-3 py-2 rounded-md border border-input',
                'bg-background text-foreground text-sm',
                'focus:outline-none focus:ring-2 focus:ring-ring'
              )}
            />
          </div>
        </div>
      );

    case 'video':
      return (
        <div className="mt-4 space-y-3">
          <div>
            <label className="text-sm font-medium mb-1 block">Overlay Opacity</label>
            <input
              type="number"
              min="0"
              max="1"
              step="0.1"
              value={specialConfig.videoOverlayOpacity ?? 0.5}
              onChange={(e) => updateSpecialConfig('videoOverlayOpacity', parseFloat(e.target.value))}
              className={cn(
                'w-full px-3 py-2 rounded-md border border-input',
                'bg-background text-foreground text-sm',
                'focus:outline-none focus:ring-2 focus:ring-ring'
              )}
            />
          </div>
          <div>
            <label className="text-sm font-medium mb-1 block">Video Brightness</label>
            <input
              type="number"
              min="0"
              max="1"
              step="0.1"
              value={specialConfig.videoBrightness ?? 0.7}
              onChange={(e) => updateSpecialConfig('videoBrightness', parseFloat(e.target.value))}
              className={cn(
                'w-full px-3 py-2 rounded-md border border-input',
                'bg-background text-foreground text-sm',
                'focus:outline-none focus:ring-2 focus:ring-ring'
              )}
            />
          </div>
        </div>
      );

    default:
      return null;
  }
}
