import * as Tabs from '@radix-ui/react-tabs';
import * as ScrollArea from '@radix-ui/react-scroll-area';
import { cn } from '../../utils/cn';
import { useThemeStore } from '../../store/themeStore';
import { ColorPicker, FontSelector, SpacingControl, BackgroundImageControl } from '../controls';
import { createDefaultThemeConfig } from '../../constants/defaultConfig';

export function GlobalSettingsPanel() {
  const { config, setMetadata, setGlobalConfig, setGlobalTypography, setGlobalBackgroundImage } = useThemeStore();
  const { metadata, global } = config;
  const defaultConfig = createDefaultThemeConfig();

  // Helper to clear a global color property
  const clearGlobalColor = (property: keyof typeof global) => {
    setGlobalConfig({ [property]: defaultConfig.global[property as keyof typeof defaultConfig.global] });
  };

  return (
    <div className="h-full flex flex-col">
      <div className="p-4 border-b border-border">
        <h2 className="text-lg font-semibold">Global Settings</h2>
        <p className="text-sm text-muted-foreground">
          These settings apply to all slides by default
        </p>
      </div>

      <Tabs.Root defaultValue="general" className="flex-1 flex flex-col overflow-hidden">
        <Tabs.List className="flex border-b border-border px-4">
          <Tabs.Trigger
            value="general"
            className={cn(
              'px-4 py-2 text-sm font-medium border-b-2 border-transparent',
              'data-[state=active]:border-primary data-[state=active]:text-primary',
              'hover:text-foreground transition-colors'
            )}
          >
            General
          </Tabs.Trigger>
          <Tabs.Trigger
            value="colors"
            className={cn(
              'px-4 py-2 text-sm font-medium border-b-2 border-transparent',
              'data-[state=active]:border-primary data-[state=active]:text-primary',
              'hover:text-foreground transition-colors'
            )}
          >
            Colors
          </Tabs.Trigger>
          <Tabs.Trigger
            value="typography"
            className={cn(
              'px-4 py-2 text-sm font-medium border-b-2 border-transparent',
              'data-[state=active]:border-primary data-[state=active]:text-primary',
              'hover:text-foreground transition-colors'
            )}
          >
            Typography
          </Tabs.Trigger>
          <Tabs.Trigger
            value="spacing"
            className={cn(
              'px-4 py-2 text-sm font-medium border-b-2 border-transparent',
              'data-[state=active]:border-primary data-[state=active]:text-primary',
              'hover:text-foreground transition-colors'
            )}
          >
            Spacing
          </Tabs.Trigger>
        </Tabs.List>

        <ScrollArea.Root className="flex-1 overflow-hidden">
          <ScrollArea.Viewport className="h-full w-full">
            {/* General Tab */}
            <Tabs.Content value="general" className="p-4 space-y-6">
              {/* Theme Metadata */}
              <section className="space-y-4">
                <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
                  Theme Information
                </h3>

                <div className="space-y-3">
                  <div>
                    <label className="text-sm font-medium mb-1 block">Theme Name (CSS Class)</label>
                    <input
                      type="text"
                      value={metadata.name}
                      onChange={(e) => setMetadata({ name: e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, '') })}
                      placeholder="mytheme"
                      className={cn(
                        'w-full px-3 py-2 rounded-md border border-input',
                        'bg-background text-foreground text-sm',
                        'focus:outline-none focus:ring-2 focus:ring-ring'
                      )}
                    />
                    <p className="text-xs text-muted-foreground mt-1">
                      Used in CSS as <code className="bg-muted px-1 rounded">.slide.{metadata.name}</code>
                    </p>
                  </div>

                  <div>
                    <label className="text-sm font-medium mb-1 block">Display Name</label>
                    <input
                      type="text"
                      value={metadata.displayName}
                      onChange={(e) => setMetadata({ displayName: e.target.value })}
                      placeholder="My Theme"
                      className={cn(
                        'w-full px-3 py-2 rounded-md border border-input',
                        'bg-background text-foreground text-sm',
                        'focus:outline-none focus:ring-2 focus:ring-ring'
                      )}
                    />
                  </div>

                  <div>
                    <label className="text-sm font-medium mb-1 block">Description</label>
                    <textarea
                      value={metadata.description || ''}
                      onChange={(e) => setMetadata({ description: e.target.value })}
                      placeholder="A custom theme for Demo Time..."
                      rows={2}
                      className={cn(
                        'w-full px-3 py-2 rounded-md border border-input',
                        'bg-background text-foreground text-sm resize-none',
                        'focus:outline-none focus:ring-2 focus:ring-ring'
                      )}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-sm font-medium mb-1 block">Author</label>
                      <input
                        type="text"
                        value={metadata.author || ''}
                        onChange={(e) => setMetadata({ author: e.target.value })}
                        placeholder="Your name"
                        className={cn(
                          'w-full px-3 py-2 rounded-md border border-input',
                          'bg-background text-foreground text-sm',
                          'focus:outline-none focus:ring-2 focus:ring-ring'
                        )}
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-1 block">Version</label>
                      <input
                        type="text"
                        value={metadata.version || '1.0.0'}
                        onChange={(e) => setMetadata({ version: e.target.value })}
                        placeholder="1.0.0"
                        className={cn(
                          'w-full px-3 py-2 rounded-md border border-input',
                          'bg-background text-foreground text-sm',
                          'focus:outline-none focus:ring-2 focus:ring-ring'
                        )}
                      />
                    </div>
                  </div>
                </div>
              </section>

              {/* Font Family */}
              <section className="space-y-4">
                <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
                  Base Font
                </h3>
                <FontSelector
                  value={global.fontFamily}
                  onChange={(fontFamily) => setGlobalConfig({ fontFamily })}
                  showPreview
                />
              </section>
            </Tabs.Content>

            {/* Colors Tab */}
            <Tabs.Content value="colors" className="p-4 space-y-6">
              <section className="space-y-4">
                <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
                  Background & Text
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  <ColorPicker
                    label="Background"
                    value={global.backgroundColor}
                    onChange={(backgroundColor) => setGlobalConfig({ backgroundColor })}
                    showClear={global.backgroundColor !== defaultConfig.global.backgroundColor}
                    onClear={() => clearGlobalColor('backgroundColor')}
                  />
                  <ColorPicker
                    label="Text Color"
                    value={global.textColor}
                    onChange={(textColor) => setGlobalConfig({ textColor })}
                    showClear={global.textColor !== defaultConfig.global.textColor}
                    onClear={() => clearGlobalColor('textColor')}
                  />
                </div>
              </section>

              <section className="space-y-4">
                <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
                  Background Image
                </h3>
                <BackgroundImageControl
                  value={global.backgroundImage}
                  onChange={(settings) => setGlobalBackgroundImage(settings)}
                  onClear={() => setGlobalBackgroundImage(undefined)}
                  showClear={global.backgroundImage !== undefined}
                />
              </section>

              <section className="space-y-4">
                <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
                  Headings
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  <ColorPicker
                    label="Heading Color"
                    value={global.headingColor}
                    onChange={(headingColor) => setGlobalConfig({ headingColor })}
                    showClear={global.headingColor !== defaultConfig.global.headingColor}
                    onClear={() => clearGlobalColor('headingColor')}
                  />
                  <ColorPicker
                    label="Heading Background"
                    value={global.headingBackgroundColor}
                    onChange={(headingBackgroundColor) => setGlobalConfig({ headingBackgroundColor })}
                    showClear={global.headingBackgroundColor !== defaultConfig.global.headingBackgroundColor}
                    onClear={() => clearGlobalColor('headingBackgroundColor')}
                  />
                </div>
              </section>

              <section className="space-y-4">
                <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
                  Links
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  <ColorPicker
                    label="Link Color"
                    value={global.linkColor}
                    onChange={(linkColor) => setGlobalConfig({ linkColor })}
                    showClear={global.linkColor !== defaultConfig.global.linkColor}
                    onClear={() => clearGlobalColor('linkColor')}
                  />
                  <ColorPicker
                    label="Link Hover"
                    value={global.linkHoverColor}
                    onChange={(linkHoverColor) => setGlobalConfig({ linkHoverColor })}
                    showClear={global.linkHoverColor !== defaultConfig.global.linkHoverColor}
                    onClear={() => clearGlobalColor('linkHoverColor')}
                  />
                </div>
              </section>

              <section className="space-y-4">
                <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
                  Blockquotes
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  <ColorPicker
                    label="Border Color"
                    value={global.blockquoteBorderColor}
                    onChange={(blockquoteBorderColor) => setGlobalConfig({ blockquoteBorderColor })}
                    showClear={global.blockquoteBorderColor !== defaultConfig.global.blockquoteBorderColor}
                    onClear={() => clearGlobalColor('blockquoteBorderColor')}
                  />
                  <ColorPicker
                    label="Background"
                    value={global.blockquoteBackgroundColor}
                    onChange={(blockquoteBackgroundColor) => setGlobalConfig({ blockquoteBackgroundColor })}
                    showClear={global.blockquoteBackgroundColor !== defaultConfig.global.blockquoteBackgroundColor}
                    onClear={() => clearGlobalColor('blockquoteBackgroundColor')}
                  />
                </div>
              </section>
            </Tabs.Content>

            {/* Typography Tab */}
            <Tabs.Content value="typography" className="p-4 space-y-6">
              <section className="space-y-4">
                <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
                  Base Typography
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium mb-1 block">Font Size</label>
                    <input
                      type="text"
                      value={global.fontSize}
                      onChange={(e) => setGlobalConfig({ fontSize: e.target.value })}
                      className={cn(
                        'w-full px-3 py-2 rounded-md border border-input',
                        'bg-background text-foreground text-sm',
                        'focus:outline-none focus:ring-2 focus:ring-ring'
                      )}
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-1 block">Line Height</label>
                    <input
                      type="text"
                      value={global.lineHeight}
                      onChange={(e) => setGlobalConfig({ lineHeight: e.target.value })}
                      className={cn(
                        'w-full px-3 py-2 rounded-md border border-input',
                        'bg-background text-foreground text-sm',
                        'focus:outline-none focus:ring-2 focus:ring-ring'
                      )}
                    />
                  </div>
                </div>
              </section>

              {/* Heading Levels */}
              {(['h1', 'h2', 'h3', 'h4', 'h5'] as const).map((level) => (
                <section key={level} className="space-y-3 p-3 rounded-lg border border-border">
                  <h3 className="text-sm font-semibold uppercase">{level.toUpperCase()}</h3>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-xs text-muted-foreground mb-1 block">Font Size</label>
                      <input
                        type="text"
                        value={global.typography[level].fontSize}
                        onChange={(e) => setGlobalTypography(level, { fontSize: e.target.value })}
                        className={cn(
                          'w-full px-2 py-1.5 rounded border border-input',
                          'bg-background text-foreground text-sm',
                          'focus:outline-none focus:ring-2 focus:ring-ring'
                        )}
                      />
                    </div>
                    <div>
                      <label className="text-xs text-muted-foreground mb-1 block">Font Weight</label>
                      <input
                        type="text"
                        value={global.typography[level].fontWeight}
                        onChange={(e) => setGlobalTypography(level, { fontWeight: e.target.value })}
                        className={cn(
                          'w-full px-2 py-1.5 rounded border border-input',
                          'bg-background text-foreground text-sm',
                          'focus:outline-none focus:ring-2 focus:ring-ring'
                        )}
                      />
                    </div>
                  </div>
                </section>
              ))}

              {/* Paragraph */}
              <section className="space-y-3 p-3 rounded-lg border border-border">
                <h3 className="text-sm font-semibold uppercase">Paragraph</h3>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs text-muted-foreground mb-1 block">Font Size</label>
                    <input
                      type="text"
                      value={global.typography.paragraph.fontSize}
                      onChange={(e) => setGlobalTypography('paragraph', { fontSize: e.target.value })}
                      className={cn(
                        'w-full px-2 py-1.5 rounded border border-input',
                        'bg-background text-foreground text-sm',
                        'focus:outline-none focus:ring-2 focus:ring-ring'
                      )}
                    />
                  </div>
                  <div>
                    <label className="text-xs text-muted-foreground mb-1 block">Line Height</label>
                    <input
                      type="text"
                      value={global.typography.paragraph.lineHeight || ''}
                      onChange={(e) => setGlobalTypography('paragraph', { lineHeight: e.target.value })}
                      className={cn(
                        'w-full px-2 py-1.5 rounded border border-input',
                        'bg-background text-foreground text-sm',
                        'focus:outline-none focus:ring-2 focus:ring-ring'
                      )}
                    />
                  </div>
                </div>
              </section>
            </Tabs.Content>

            {/* Spacing Tab */}
            <Tabs.Content value="spacing" className="p-4 space-y-6">
              <section className="space-y-4">
                <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
                  Content Padding
                </h3>
                <SpacingControl
                  value={global.contentPadding}
                  onChange={(contentPadding) => setGlobalConfig({ contentPadding })}
                />
              </section>

              <section className="space-y-4">
                <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
                  Element Spacing
                </h3>
                <div>
                  <label className="text-sm font-medium mb-1 block">Space Between Elements</label>
                  <input
                    type="text"
                    value={global.elementSpacing}
                    onChange={(e) => setGlobalConfig({ elementSpacing: e.target.value })}
                    placeholder="16px"
                    className={cn(
                      'w-full px-3 py-2 rounded-md border border-input',
                      'bg-background text-foreground text-sm',
                      'focus:outline-none focus:ring-2 focus:ring-ring'
                    )}
                  />
                  <p className="text-xs text-muted-foreground mt-1">
                    Vertical space between consecutive elements (headings, paragraphs, lists, etc.)
                  </p>
                </div>
              </section>

              <section className="space-y-4">
                <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
                  Lists
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium mb-1 block">Left Margin</label>
                    <input
                      type="text"
                      value={global.listMarginLeft}
                      onChange={(e) => setGlobalConfig({ listMarginLeft: e.target.value })}
                      placeholder="24px"
                      className={cn(
                        'w-full px-3 py-2 rounded-md border border-input',
                        'bg-background text-foreground text-sm',
                        'focus:outline-none focus:ring-2 focus:ring-ring'
                      )}
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-1 block">Item Spacing</label>
                    <input
                      type="text"
                      value={global.listItemSpacing}
                      onChange={(e) => setGlobalConfig({ listItemSpacing: e.target.value })}
                      placeholder="8px"
                      className={cn(
                        'w-full px-3 py-2 rounded-md border border-input',
                        'bg-background text-foreground text-sm',
                        'focus:outline-none focus:ring-2 focus:ring-ring'
                      )}
                    />
                  </div>
                </div>
              </section>
            </Tabs.Content>
          </ScrollArea.Viewport>
          <ScrollArea.Scrollbar
            className="flex select-none touch-none p-0.5 bg-muted transition-colors hover:bg-muted/80 data-[orientation=vertical]:w-2.5 data-[orientation=horizontal]:h-2.5"
            orientation="vertical"
          >
            <ScrollArea.Thumb className="flex-1 bg-border rounded-full relative" />
          </ScrollArea.Scrollbar>
        </ScrollArea.Root>
      </Tabs.Root>
    </div>
  );
}
