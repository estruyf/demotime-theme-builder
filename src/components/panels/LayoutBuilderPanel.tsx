import { useState } from 'react';
import Editor from '@monaco-editor/react';
import * as Tabs from '@radix-ui/react-tabs';
import * as Dialog from '@radix-ui/react-dialog';
import { Plus, Trash2, FileCode, Settings, Eye, X } from 'lucide-react';
import { cn } from '../../utils/cn';
import { useThemeStore } from '../../store/themeStore';
import type { CustomLayout, LayoutMetadata } from '../../types/theme';

export function LayoutBuilderPanel() {
  const { config, addCustomLayout, updateCustomLayout, deleteCustomLayout, selectedLayout, setSelectedLayout } = useThemeStore();
  const [showNewDialog, setShowNewDialog] = useState(false);

  const currentLayout = config.customLayouts.find(l => l.id === selectedLayout);

  return (
    <div className="h-full flex flex-col">
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-lg font-semibold">Custom Layouts</h2>
          <button
            onClick={() => setShowNewDialog(true)}
            className={cn(
              'flex items-center gap-1 px-3 py-1.5 rounded-md text-sm',
              'bg-primary text-primary-foreground hover:bg-primary/90 transition-colors'
            )}
          >
            <Plus className="h-4 w-4" />
            New Layout
          </button>
        </div>
        <p className="text-sm text-muted-foreground">
          Create custom HTML/HBS templates for special slide layouts
        </p>
      </div>

      {/* Layout List */}
      {config.customLayouts.length === 0 ? (
        <div className="flex-1 flex items-center justify-center p-8 text-center">
          <div>
            <FileCode className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
            <h3 className="font-medium mb-2">No Custom Layouts</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Create custom layouts for special slide types like "About Me" or custom title screens.
            </p>
            <button
              onClick={() => setShowNewDialog(true)}
              className={cn(
                'flex items-center gap-2 px-4 py-2 rounded-md text-sm mx-auto',
                'bg-primary text-primary-foreground hover:bg-primary/90 transition-colors'
              )}
            >
              <Plus className="h-4 w-4" />
              Create Layout
            </button>
          </div>
        </div>
      ) : (
        <div className="flex-1 flex overflow-hidden">
          {/* Layout sidebar */}
          <div className="w-48 border-r border-border overflow-y-auto">
            {config.customLayouts.map((layout) => (
              <button
                key={layout.id}
                onClick={() => setSelectedLayout(layout.id)}
                className={cn(
                  'w-full text-left px-3 py-2 border-b border-border text-sm',
                  'hover:bg-accent transition-colors',
                  selectedLayout === layout.id && 'bg-accent'
                )}
              >
                <div className="font-medium truncate">{layout.name}</div>
                <div className="text-xs text-muted-foreground uppercase">{layout.type}</div>
              </button>
            ))}
          </div>

          {/* Layout editor */}
          {currentLayout ? (
            <LayoutEditor
              layout={currentLayout}
              onUpdate={(updates) => updateCustomLayout(currentLayout.id, updates)}
              onDelete={() => {
                deleteCustomLayout(currentLayout.id);
                setSelectedLayout(null);
              }}
            />
          ) : (
            <div className="flex-1 flex items-center justify-center text-muted-foreground">
              Select a layout to edit
            </div>
          )}
        </div>
      )}

      {/* New Layout Dialog */}
      <NewLayoutDialog
        open={showNewDialog}
        onOpenChange={setShowNewDialog}
        onSubmit={(layout) => {
          addCustomLayout(layout);
          setSelectedLayout(layout.id);
          setShowNewDialog(false);
        }}
      />
    </div>
  );
}

interface LayoutEditorProps {
  layout: CustomLayout;
  onUpdate: (updates: Partial<CustomLayout>) => void;
  onDelete: () => void;
}

function LayoutEditor({ layout, onUpdate, onDelete }: LayoutEditorProps) {
  const [activeTab, setActiveTab] = useState('template');
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      {/* Header */}
      <div className="p-3 border-b border-border flex items-center justify-between">
        <div className="flex items-center gap-2">
          <input
            type="text"
            value={layout.name}
            onChange={(e) => onUpdate({ name: e.target.value })}
            className={cn(
              'px-2 py-1 rounded border border-input bg-background',
              'text-sm font-medium focus:outline-none focus:ring-2 focus:ring-ring'
            )}
          />
          <span className="text-xs text-muted-foreground uppercase px-2 py-0.5 bg-muted rounded">
            {layout.type}
          </span>
        </div>
        <button
          onClick={() => setShowDeleteConfirm(true)}
          className="p-1.5 rounded text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors"
        >
          <Trash2 className="h-4 w-4" />
        </button>
      </div>

      {/* Tabs */}
      <Tabs.Root value={activeTab} onValueChange={setActiveTab} className="flex-1 flex flex-col overflow-hidden">
        <Tabs.List className="flex border-b border-border px-3">
          <Tabs.Trigger
            value="template"
            className={cn(
              'flex items-center gap-1.5 px-3 py-2 text-sm border-b-2 border-transparent',
              'data-[state=active]:border-primary data-[state=active]:text-primary'
            )}
          >
            <FileCode className="h-4 w-4" />
            Template
          </Tabs.Trigger>
          <Tabs.Trigger
            value="styles"
            className={cn(
              'flex items-center gap-1.5 px-3 py-2 text-sm border-b-2 border-transparent',
              'data-[state=active]:border-primary data-[state=active]:text-primary'
            )}
          >
            <Settings className="h-4 w-4" />
            Styles
          </Tabs.Trigger>
          <Tabs.Trigger
            value="metadata"
            className={cn(
              'flex items-center gap-1.5 px-3 py-2 text-sm border-b-2 border-transparent',
              'data-[state=active]:border-primary data-[state=active]:text-primary'
            )}
          >
            <Settings className="h-4 w-4" />
            Metadata
          </Tabs.Trigger>
        </Tabs.List>

        <Tabs.Content value="template" className="flex-1 overflow-hidden">
          <Editor
            height="100%"
            language={layout.type === 'hbs' ? 'handlebars' : 'html'}
            value={layout.template}
            onChange={(value) => onUpdate({ template: value || '' })}
            theme="vs-dark"
            options={{
              minimap: { enabled: false },
              fontSize: 13,
              lineNumbers: 'on',
              wordWrap: 'on',
              padding: { top: 8 },
            }}
          />
        </Tabs.Content>

        <Tabs.Content value="styles" className="flex-1 overflow-hidden">
          <Editor
            height="100%"
            language="css"
            value={layout.styles}
            onChange={(value) => onUpdate({ styles: value || '' })}
            theme="vs-dark"
            options={{
              minimap: { enabled: false },
              fontSize: 13,
              lineNumbers: 'on',
              wordWrap: 'on',
              padding: { top: 8 },
            }}
          />
        </Tabs.Content>

        <Tabs.Content value="metadata" className="flex-1 overflow-y-auto p-4">
          <MetadataEditor
            metadata={layout.metadata}
            onChange={(metadata) => onUpdate({ metadata })}
          />
        </Tabs.Content>
      </Tabs.Root>

      {/* Delete Confirmation */}
      <Dialog.Root open={showDeleteConfirm} onOpenChange={setShowDeleteConfirm}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 bg-black/50 z-50" />
          <Dialog.Content className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-50 bg-card rounded-lg shadow-lg p-6 w-full max-w-sm">
            <Dialog.Title className="text-lg font-semibold mb-2">Delete Layout</Dialog.Title>
            <Dialog.Description className="text-sm text-muted-foreground mb-4">
              Are you sure you want to delete "{layout.name}"? This action cannot be undone.
            </Dialog.Description>
            <div className="flex justify-end gap-2">
              <Dialog.Close asChild>
                <button className="px-4 py-2 rounded-md border border-input hover:bg-accent text-sm">
                  Cancel
                </button>
              </Dialog.Close>
              <button
                onClick={() => {
                  onDelete();
                  setShowDeleteConfirm(false);
                }}
                className="px-4 py-2 rounded-md bg-destructive text-destructive-foreground hover:bg-destructive/90 text-sm"
              >
                Delete
              </button>
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </div>
  );
}

interface MetadataEditorProps {
  metadata: LayoutMetadata[];
  onChange: (metadata: LayoutMetadata[]) => void;
}

function MetadataEditor({ metadata, onChange }: MetadataEditorProps) {
  const addField = () => {
    onChange([
      ...metadata,
      {
        key: `field${metadata.length + 1}`,
        type: 'text',
        label: `Field ${metadata.length + 1}`,
      },
    ]);
  };

  const updateField = (index: number, updates: Partial<LayoutMetadata>) => {
    const newMetadata = [...metadata];
    newMetadata[index] = { ...newMetadata[index], ...updates };
    onChange(newMetadata);
  };

  const removeField = (index: number) => {
    onChange(metadata.filter((_, i) => i !== index));
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h4 className="text-sm font-medium">Metadata Fields</h4>
        <button
          onClick={addField}
          className={cn(
            'flex items-center gap-1 px-2 py-1 rounded text-xs',
            'bg-primary text-primary-foreground hover:bg-primary/90'
          )}
        >
          <Plus className="h-3 w-3" />
          Add Field
        </button>
      </div>

      <p className="text-xs text-muted-foreground">
        Define fields that users can fill when using this layout. Access them in templates using{' '}
        <code className="bg-muted px-1 rounded">{'{{metadata.fieldKey}}'}</code>
      </p>

      {metadata.length === 0 ? (
        <p className="text-sm text-muted-foreground text-center py-4">
          No metadata fields defined.
        </p>
      ) : (
        <div className="space-y-3">
          {metadata.map((field, index) => (
            <div key={index} className="p-3 rounded-lg border border-border space-y-2">
              <div className="flex items-start gap-2">
                <div className="flex-1 grid grid-cols-2 gap-2">
                  <div>
                    <label className="text-xs text-muted-foreground">Key</label>
                    <input
                      type="text"
                      value={field.key}
                      onChange={(e) => updateField(index, { key: e.target.value })}
                      className={cn(
                        'w-full px-2 py-1 rounded border border-input bg-background text-sm',
                        'focus:outline-none focus:ring-1 focus:ring-ring'
                      )}
                    />
                  </div>
                  <div>
                    <label className="text-xs text-muted-foreground">Label</label>
                    <input
                      type="text"
                      value={field.label}
                      onChange={(e) => updateField(index, { label: e.target.value })}
                      className={cn(
                        'w-full px-2 py-1 rounded border border-input bg-background text-sm',
                        'focus:outline-none focus:ring-1 focus:ring-ring'
                      )}
                    />
                  </div>
                </div>
                <button
                  onClick={() => removeField(index)}
                  className="p-1 rounded text-muted-foreground hover:text-destructive hover:bg-destructive/10"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div>
                <label className="text-xs text-muted-foreground">Type</label>
                <select
                  value={field.type}
                  onChange={(e) => updateField(index, { type: e.target.value as LayoutMetadata['type'] })}
                  className={cn(
                    'w-full px-2 py-1 rounded border border-input bg-background text-sm',
                    'focus:outline-none focus:ring-1 focus:ring-ring'
                  )}
                >
                  <option value="text">Text</option>
                  <option value="image">Image</option>
                  <option value="color">Color</option>
                  <option value="boolean">Boolean</option>
                  <option value="select">Select</option>
                </select>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

interface NewLayoutDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (layout: CustomLayout) => void;
}

function NewLayoutDialog({ open, onOpenChange, onSubmit }: NewLayoutDialogProps) {
  const [name, setName] = useState('');
  const [type, setType] = useState<'html' | 'hbs'>('hbs');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    onSubmit({
      id: `layout-${Date.now()}`,
      name: name.trim(),
      type,
      template: type === 'hbs'
        ? `<div class="custom-layout">
  <h1>{{metadata.title}}</h1>
  {{{content}}}
</div>`
        : `<div class="custom-layout">
  <h1>Custom Layout</h1>
  <div class="content"></div>
</div>`,
      styles: `.custom-layout {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100%;
}`,
      metadata: type === 'hbs' ? [{ key: 'title', type: 'text', label: 'Title' }] : [],
    });

    setName('');
    setType('hbs');
  };

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-black/50 z-50" />
        <Dialog.Content className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-50 bg-card rounded-lg shadow-lg p-6 w-full max-w-md">
          <Dialog.Title className="text-lg font-semibold mb-4">Create New Layout</Dialog.Title>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-sm font-medium mb-1 block">Layout Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g., About Me"
                className={cn(
                  'w-full px-3 py-2 rounded-md border border-input',
                  'bg-background text-foreground text-sm',
                  'focus:outline-none focus:ring-2 focus:ring-ring'
                )}
                autoFocus
              />
            </div>

            <div>
              <label className="text-sm font-medium mb-2 block">Template Type</label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setType('hbs')}
                  className={cn(
                    'p-3 rounded-lg border text-left transition-colors',
                    type === 'hbs'
                      ? 'border-primary bg-primary/5'
                      : 'border-input hover:bg-accent'
                  )}
                >
                  <div className="font-medium text-sm">Handlebars</div>
                  <div className="text-xs text-muted-foreground">
                    Dynamic templates with variables
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => setType('html')}
                  className={cn(
                    'p-3 rounded-lg border text-left transition-colors',
                    type === 'html'
                      ? 'border-primary bg-primary/5'
                      : 'border-input hover:bg-accent'
                  )}
                >
                  <div className="font-medium text-sm">HTML</div>
                  <div className="text-xs text-muted-foreground">
                    Static HTML template
                  </div>
                </button>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <Dialog.Close asChild>
                <button
                  type="button"
                  className="px-4 py-2 rounded-md border border-input hover:bg-accent text-sm"
                >
                  Cancel
                </button>
              </Dialog.Close>
              <button
                type="submit"
                disabled={!name.trim()}
                className={cn(
                  'px-4 py-2 rounded-md bg-primary text-primary-foreground text-sm',
                  'hover:bg-primary/90 transition-colors',
                  !name.trim() && 'opacity-50 cursor-not-allowed'
                )}
              >
                Create Layout
              </button>
            </div>
          </form>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
