import { useState, useRef, useCallback } from 'react';
import * as Accordion from '@radix-ui/react-accordion';
import { ChevronDown, Settings, Layers, Image, FolderOpen, Plus, Check, Palette, Upload, Code } from 'lucide-react';
import { cn } from '../../utils/cn';
import { useThemeStore } from '../../store/themeStore';
import { SLIDE_TYPES, SLIDE_TYPE_LABELS } from '../../constants/defaultConfig';

type SidebarSection = 'themes' | 'theme' | 'slides' | 'assets' | 'layouts' | 'customcss';

interface SidebarProps {
  activeSection: SidebarSection;
  onSectionChange: (section: SidebarSection) => void;
}

export function Sidebar({ activeSection, onSectionChange }: SidebarProps) {
  const {
    config,
    selectedSlideType,
    setSelectedSlideType,
    toggleSlideEnabled,
    getOverriddenProperties,
    getActiveThemeName,
    addAsset,
  } = useThemeStore();

  const [openAccordion, setOpenAccordion] = useState<string[]>(['themes', 'theme', 'slides']);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const files = Array.from(e.target.files);
      files.forEach((file) => {
        const reader = new FileReader();
        reader.onload = (evt) => {
          const dataUrl = evt.target?.result as string;
          const type = file.type.startsWith('image/') ? 'image' : 'font';

          addAsset({
            id: `asset-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
            filename: file.name,
            type,
            path: `${config.assets.basePath}${file.name}`,
            dataUrl,
          });
        };
        reader.readAsDataURL(file);
      });
      // Reset input
      e.target.value = '';
      // Switch to assets section
      onSectionChange('assets');
    }
  }, [addAsset, config.assets.basePath, onSectionChange]);

  return (
    <aside className="w-64 border-r border-border bg-card flex flex-col h-full overflow-hidden">
      {/* Hidden file input for asset upload */}
      <input
        ref={fileInputRef}
        type="file"
        multiple
        accept="image/*,.woff,.woff2,.ttf,.otf"
        onChange={handleFileChange}
        className="hidden"
      />

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto">
        <Accordion.Root
          type="multiple"
          value={openAccordion}
          onValueChange={setOpenAccordion}
          className="w-full"
        >
          {/* Themes Management */}
          <Accordion.Item value="themes" className="border-b border-border">
            <Accordion.Trigger
              className={cn(
                'flex items-center justify-between w-full px-4 py-3 text-sm font-medium',
                'hover:bg-accent transition-colors',
                activeSection === 'themes' && 'bg-accent',
                'group'
              )}
              onClick={() => onSectionChange('themes')}
            >
              <div className="flex items-center gap-2">
                <Palette className="h-4 w-4" />
                <span>Themes</span>
                <span className="text-xs text-muted-foreground ml-auto mr-2">
                  {getActiveThemeName()}
                </span>
              </div>
              <ChevronDown className="h-4 w-4 group-data-[state=open]:rotate-180 transition-transform duration-200" />
            </Accordion.Trigger>
            <Accordion.Content className="overflow-hidden data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
              <div className="px-2 py-2 text-xs text-muted-foreground">
                Manage themes from the panel on the right →
              </div>
            </Accordion.Content>
          </Accordion.Item>

          {/* Theme Settings */}
          <Accordion.Item value="theme" className="border-b border-border">
            <Accordion.Trigger
              className={cn(
                'flex items-center justify-between w-full px-4 py-3 text-sm font-medium',
                'hover:bg-accent transition-colors',
                activeSection === 'theme' && 'bg-accent',
                'group'
              )}
              onClick={() => onSectionChange('theme')}
            >
              <div className="flex items-center gap-2">
                <Settings className="h-4 w-4" />
                <span>Theme Settings</span>
              </div>
              <ChevronDown className="h-4 w-4 group-data-[state=open]:rotate-180 transition-transform duration-200" />
            </Accordion.Trigger>
            <Accordion.Content className="overflow-hidden data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
              <div className="px-4 py-2 space-y-1">
                <SidebarItem
                  label="Global Styles"
                  active={activeSection === 'theme'}
                  onClick={() => {
                    onSectionChange('theme');
                    setSelectedSlideType(null);
                  }}
                />
                <SidebarItem
                  label="Typography"
                  sublabel="H1-H5, Paragraph"
                  active={false}
                  onClick={() => {
                    onSectionChange('theme');
                  }}
                />
                <SidebarItem
                  label="Variants"
                  sublabel={`${config.variants.length} variant${config.variants.length !== 1 ? 's' : ''}`}
                  active={false}
                  onClick={() => {
                    onSectionChange('theme');
                  }}
                />
              </div>
            </Accordion.Content>
          </Accordion.Item>

          {/* Slide Types */}
          <Accordion.Item value="slides" className="border-b border-border">
            <Accordion.Trigger
              className={cn(
                'flex items-center justify-between w-full px-4 py-3 text-sm font-medium',
                'hover:bg-accent transition-colors',
                activeSection === 'slides' && 'bg-accent',
                'group'
              )}
              onClick={() => onSectionChange('slides')}
            >
              <div className="flex items-center gap-2">
                <Layers className="h-4 w-4" />
                <span>Slide Types</span>
              </div>
              <ChevronDown className="h-4 w-4 group-data-[state=open]:rotate-180 transition-transform duration-200" />
            </Accordion.Trigger>
            <Accordion.Content className="overflow-hidden data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
              <div className="px-2 py-2 space-y-1">
                {SLIDE_TYPES.map((type) => {
                  const slideConfig = config.slideTypes[type];
                  const overriddenCount = getOverriddenProperties(type).length;
                  const isSelected = selectedSlideType === type;

                  return (
                    <div
                      key={type}
                      className={cn(
                        'flex items-center gap-2 px-2 py-2 rounded-md cursor-pointer',
                        'hover:bg-accent transition-colors',
                        isSelected && 'bg-accent'
                      )}
                      onClick={() => {
                        onSectionChange('slides');
                        setSelectedSlideType(type);
                      }}
                    >
                      {/* Enable toggle */}
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleSlideEnabled(type);
                        }}
                        className={cn(
                          'w-4 h-4 rounded border flex items-center justify-center',
                          slideConfig.enabled
                            ? 'bg-primary border-primary text-primary-foreground'
                            : 'border-input'
                        )}
                      >
                        {slideConfig.enabled && <Check className="h-3 w-3" />}
                      </button>

                      {/* Label */}
                      <div className="flex-1 min-w-0">
                        <div className={cn(
                          'text-sm truncate',
                          !slideConfig.enabled && 'text-muted-foreground'
                        )}>
                          {SLIDE_TYPE_LABELS[type]}
                        </div>
                        {overriddenCount > 0 && (
                          <div className="text-xs text-muted-foreground">
                            {overriddenCount} override{overriddenCount !== 1 ? 's' : ''}
                          </div>
                        )}
                      </div>

                      {/* Override indicator */}
                      {overriddenCount > 0 && (
                        <div className="w-2 h-2 rounded-full bg-primary" />
                      )}
                    </div>
                  );
                })}
              </div>
            </Accordion.Content>
          </Accordion.Item>

          {/* Assets */}
          <Accordion.Item value="assets" className="border-b border-border">
            <Accordion.Trigger
              className={cn(
                'flex items-center justify-between w-full px-4 py-3 text-sm font-medium',
                'hover:bg-accent transition-colors',
                activeSection === 'assets' && 'bg-accent',
                'group'
              )}
              onClick={() => onSectionChange('assets')}
            >
              <div className="flex items-center gap-2">
                <Image className="h-4 w-4" />
                <span>Assets</span>
                <span className="text-xs text-muted-foreground">
                  ({config.assets.assets.length})
                </span>
              </div>
              <ChevronDown className="h-4 w-4 group-data-[state=open]:rotate-180 transition-transform duration-200" />
            </Accordion.Trigger>
            <Accordion.Content className="overflow-hidden data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
              <div className="px-4 py-2">
                {/* Add Asset Button */}
                <button
                  className={cn(
                    'flex items-center gap-2 w-full px-3 py-2 rounded-md text-sm mb-2',
                    'bg-primary text-primary-foreground hover:bg-primary/90 transition-colors'
                  )}
                  onClick={(e) => {
                    e.stopPropagation();
                    fileInputRef.current?.click();
                  }}
                >
                  <Upload className="h-4 w-4" />
                  Add Asset
                </button>

                {config.assets.assets.length === 0 ? (
                  <p className="text-xs text-muted-foreground">
                    No assets uploaded yet.
                  </p>
                ) : (
                  <div className="space-y-1">
                    {config.assets.assets.slice(0, 5).map((asset) => (
                      <div
                        key={asset.id}
                        className="text-sm truncate text-muted-foreground"
                      >
                        {asset.filename}
                      </div>
                    ))}
                    {config.assets.assets.length > 5 && (
                      <div className="text-xs text-muted-foreground">
                        +{config.assets.assets.length - 5} more
                      </div>
                    )}
                  </div>
                )}
              </div>
            </Accordion.Content>
          </Accordion.Item>

          {/* Custom Layouts */}
          <Accordion.Item value="layouts" className="border-b border-border">
            <Accordion.Trigger
              className={cn(
                'flex items-center justify-between w-full px-4 py-3 text-sm font-medium',
                'hover:bg-accent transition-colors',
                activeSection === 'layouts' && 'bg-accent',
                'group'
              )}
              onClick={() => onSectionChange('layouts')}
            >
              <div className="flex items-center gap-2">
                <FolderOpen className="h-4 w-4" />
                <span>Layouts</span>
                <span className="text-xs text-muted-foreground">
                  ({config.customLayouts.length})
                </span>
              </div>
              <ChevronDown className="h-4 w-4 group-data-[state=open]:rotate-180 transition-transform duration-200" />
            </Accordion.Trigger>
            <Accordion.Content className="overflow-hidden data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
              <div className="px-4 py-2 space-y-1">
                {config.customLayouts.length === 0 ? (
                  <p className="text-xs text-muted-foreground">
                    No custom layouts yet.
                  </p>
                ) : (
                  config.customLayouts.map((layout) => (
                    <SidebarItem
                      key={layout.id}
                      label={layout.name}
                      sublabel={layout.type.toUpperCase()}
                      active={false}
                      onClick={() => {
                        onSectionChange('layouts');
                      }}
                    />
                  ))
                )}
                <button
                  className={cn(
                    'flex items-center gap-2 w-full px-2 py-1.5 rounded-md text-sm',
                    'text-muted-foreground hover:bg-accent hover:text-foreground transition-colors'
                  )}
                  onClick={() => onSectionChange('layouts')}
                >
                  <Plus className="h-4 w-4" />
                  Add Layout
                </button>
              </div>
            </Accordion.Content>
          </Accordion.Item>

          {/* Custom CSS */}
          <Accordion.Item value="customcss" className="border-b border-border">
            <Accordion.Trigger
              className={cn(
                'flex items-center justify-between w-full px-4 py-3 text-sm font-medium',
                'hover:bg-accent transition-colors',
                activeSection === 'customcss' && 'bg-accent',
                'group'
              )}
              onClick={() => onSectionChange('customcss')}
            >
              <div className="flex items-center gap-2">
                <Code className="h-4 w-4" />
                <span>Custom CSS</span>
                {config.customCSS && config.customCSS.trim() !== '' && (
                  <div className="w-2 h-2 rounded-full bg-primary" />
                )}
              </div>
              <ChevronDown className="h-4 w-4 group-data-[state=open]:rotate-180 transition-transform duration-200" />
            </Accordion.Trigger>
            <Accordion.Content className="overflow-hidden data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
              <div className="px-4 py-2">
                <p className="text-xs text-muted-foreground">
                  Add custom CSS rules to extend your theme
                </p>
              </div>
            </Accordion.Content>
          </Accordion.Item>
        </Accordion.Root>
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-border text-xs text-muted-foreground">
        <div className="font-medium">{config.metadata.displayName}</div>
        <div>{config.metadata.name}.css</div>
      </div>
    </aside>
  );
}

interface SidebarItemProps {
  label: string;
  sublabel?: string;
  active: boolean;
  onClick: () => void;
}

function SidebarItem({ label, sublabel, active, onClick }: SidebarItemProps) {
  return (
    <button
      onClick={onClick}
      className={cn(
        'w-full text-left px-2 py-1.5 rounded-md text-sm transition-colors',
        active ? 'bg-primary text-primary-foreground' : 'hover:bg-accent'
      )}
    >
      <div className={cn(!active && 'text-foreground')}>{label}</div>
      {sublabel && (
        <div className={cn(
          'text-xs',
          active ? 'text-primary-foreground/70' : 'text-muted-foreground'
        )}>
          {sublabel}
        </div>
      )}
    </button>
  );
}
