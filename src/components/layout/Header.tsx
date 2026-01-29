import { useState } from 'react';
import { Download, Upload, RotateCcw, Eye, Code, Palette, Package } from 'lucide-react';
import * as Dialog from '@radix-ui/react-dialog';
import { cn } from '../../utils/cn';
import { useThemeStore } from '../../store/themeStore';
import { generateCSS } from '../../generators/cssGenerator';
import { exportTheme, downloadBlob } from '../../utils/exportTheme';

interface HeaderProps {
  onShowCode: () => void;
  showingCode: boolean;
}

export function Header({ onShowCode, showingCode }: HeaderProps) {
  const { config, resetToDefault, importConfig } = useThemeStore();
  const [showExportDialog, setShowExportDialog] = useState(false);
  const [showImportDialog, setShowImportDialog] = useState(false);
  const [showResetDialog, setShowResetDialog] = useState(false);

  const handleExportCSS = () => {
    const css = generateCSS(config);
    const blob = new Blob([css], { type: 'text/css' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${config.metadata.name}.css`;
    a.click();
    URL.revokeObjectURL(url);
    setShowExportDialog(false);
  };

  const handleExportJSON = () => {
    const json = JSON.stringify(config, null, 2);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${config.metadata.name}-config.json`;
    a.click();
    URL.revokeObjectURL(url);
    setShowExportDialog(false);
  };

  const handleExportZip = async () => {
    try {
      const blob = await exportTheme(config, {
        includeAssets: config.assets.assets.length > 0,
        includeVscodeThemes: true,
        themeName: config.metadata.name,
      });
      downloadBlob(blob, `${config.metadata.name}-theme.zip`);
      setShowExportDialog(false);
    } catch (err) {
      console.error('Export failed:', err);
      alert('Failed to export theme. Please try again.');
    }
  };

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const content = event.target?.result as string;
        const imported = JSON.parse(content);
        importConfig(imported);
        setShowImportDialog(false);
      } catch (err) {
        alert('Failed to import config. Please check the file format.');
      }
    };
    reader.readAsText(file);
  };

  return (
    <header className="h-14 border-b border-border bg-card px-4 flex items-center justify-between">
      {/* Logo & Title */}
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2">
          <Palette className="h-6 w-6 text-primary" />
          <h1 className="text-lg font-semibold">Demo Time Theme Creator</h1>
        </div>
        <span className="text-sm text-muted-foreground hidden sm:inline">
          {config.metadata.displayName}
        </span>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-2">
        {/* Toggle Code View */}
        <button
          onClick={onShowCode}
          className={cn(
            'flex items-center gap-2 px-3 py-1.5 rounded-md text-sm transition-colors',
            showingCode
              ? 'bg-primary text-primary-foreground'
              : 'border border-input hover:bg-accent'
          )}
        >
          {showingCode ? <Eye className="h-4 w-4" /> : <Code className="h-4 w-4" />}
          <span className="hidden sm:inline">{showingCode ? 'Preview' : 'Code'}</span>
        </button>

        {/* Import */}
        <Dialog.Root open={showImportDialog} onOpenChange={setShowImportDialog}>
          <Dialog.Trigger asChild>
            <button
              className={cn(
                'flex items-center gap-2 px-3 py-1.5 rounded-md text-sm',
                'border border-input hover:bg-accent transition-colors'
              )}
            >
              <Upload className="h-4 w-4" />
              <span className="hidden sm:inline">Import</span>
            </button>
          </Dialog.Trigger>
          <Dialog.Portal>
            <Dialog.Overlay className="fixed inset-0 bg-black/50 z-50" />
            <Dialog.Content className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-50 bg-card rounded-lg shadow-lg p-6 w-full max-w-md">
              <Dialog.Title className="text-lg font-semibold mb-4">
                Import Configuration
              </Dialog.Title>
              <Dialog.Description className="text-sm text-muted-foreground mb-4">
                Import a previously exported theme configuration file (JSON).
              </Dialog.Description>
              <input
                type="file"
                accept=".json"
                onChange={handleImport}
                className="w-full mb-4"
              />
              <div className="flex justify-end gap-2">
                <Dialog.Close asChild>
                  <button className="px-4 py-2 rounded-md border border-input hover:bg-accent text-sm">
                    Cancel
                  </button>
                </Dialog.Close>
              </div>
            </Dialog.Content>
          </Dialog.Portal>
        </Dialog.Root>

        {/* Export */}
        <Dialog.Root open={showExportDialog} onOpenChange={setShowExportDialog}>
          <Dialog.Trigger asChild>
            <button
              className={cn(
                'flex items-center gap-2 px-3 py-1.5 rounded-md text-sm',
                'bg-primary text-primary-foreground hover:bg-primary/90 transition-colors'
              )}
            >
              <Download className="h-4 w-4" />
              <span className="hidden sm:inline">Export</span>
            </button>
          </Dialog.Trigger>
          <Dialog.Portal>
            <Dialog.Overlay className="fixed inset-0 bg-black/50 z-50" />
            <Dialog.Content className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-50 bg-card rounded-lg shadow-lg p-6 w-full max-w-md">
              <Dialog.Title className="text-lg font-semibold mb-4">
                Export Theme
              </Dialog.Title>
              <Dialog.Description className="text-sm text-muted-foreground mb-4">
                Choose your export format.
              </Dialog.Description>
              <div className="space-y-3">
                <button
                  onClick={handleExportZip}
                  className={cn(
                    'w-full flex items-center gap-3 p-4 rounded-lg border-2 border-primary',
                    'hover:bg-primary/5 transition-colors text-left'
                  )}
                >
                  <Package className="h-5 w-5 text-primary" />
                  <div>
                    <div className="font-medium flex items-center gap-2">
                      ZIP Package
                      <span className="text-xs bg-primary text-primary-foreground px-1.5 py-0.5 rounded">Recommended</span>
                    </div>
                    <div className="text-sm text-muted-foreground">
                      Complete theme with CSS, assets &amp; README
                    </div>
                  </div>
                </button>
                <button
                  onClick={handleExportCSS}
                  className={cn(
                    'w-full flex items-center gap-3 p-4 rounded-lg border border-input',
                    'hover:bg-accent transition-colors text-left'
                  )}
                >
                  <Code className="h-5 w-5 text-primary" />
                  <div>
                    <div className="font-medium">CSS File Only</div>
                    <div className="text-sm text-muted-foreground">
                      Just the theme stylesheet ({config.metadata.name}.css)
                    </div>
                  </div>
                </button>
                <button
                  onClick={handleExportJSON}
                  className={cn(
                    'w-full flex items-center gap-3 p-4 rounded-lg border border-input',
                    'hover:bg-accent transition-colors text-left'
                  )}
                >
                  <Download className="h-5 w-5 text-primary" />
                  <div>
                    <div className="font-medium">JSON Config</div>
                    <div className="text-sm text-muted-foreground">
                      Full configuration for re-importing later
                    </div>
                  </div>
                </button>
              </div>

              {/* Usage instructions */}
              <div className="mt-4 p-3 bg-muted rounded-lg">
                <p className="text-xs text-muted-foreground">
                  <strong>Usage:</strong> After exporting, copy the files to your project and add this to VS Code settings:
                </p>
                <code className="block mt-1 text-xs bg-background px-2 py-1 rounded">
                  "demoTime.customTheme": ".demo/theme/{config.metadata.name}.css"
                </code>
              </div>
              <div className="flex justify-end mt-4">
                <Dialog.Close asChild>
                  <button className="px-4 py-2 rounded-md border border-input hover:bg-accent text-sm">
                    Cancel
                  </button>
                </Dialog.Close>
              </div>
            </Dialog.Content>
          </Dialog.Portal>
        </Dialog.Root>

        {/* Reset */}
        <Dialog.Root open={showResetDialog} onOpenChange={setShowResetDialog}>
          <Dialog.Trigger asChild>
            <button
              className={cn(
                'flex items-center gap-2 px-3 py-1.5 rounded-md text-sm',
                'border border-input hover:bg-destructive hover:text-destructive-foreground transition-colors'
              )}
            >
              <RotateCcw className="h-4 w-4" />
            </button>
          </Dialog.Trigger>
          <Dialog.Portal>
            <Dialog.Overlay className="fixed inset-0 bg-black/50 z-50" />
            <Dialog.Content className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-50 bg-card rounded-lg shadow-lg p-6 w-full max-w-md">
              <Dialog.Title className="text-lg font-semibold mb-4">
                Reset Theme
              </Dialog.Title>
              <Dialog.Description className="text-sm text-muted-foreground mb-4">
                Are you sure you want to reset all settings to default? This action cannot be undone.
              </Dialog.Description>
              <div className="flex justify-end gap-2">
                <Dialog.Close asChild>
                  <button className="px-4 py-2 rounded-md border border-input hover:bg-accent text-sm">
                    Cancel
                  </button>
                </Dialog.Close>
                <button
                  onClick={() => {
                    resetToDefault();
                    setShowResetDialog(false);
                  }}
                  className="px-4 py-2 rounded-md bg-destructive text-destructive-foreground hover:bg-destructive/90 text-sm"
                >
                  Reset
                </button>
              </div>
            </Dialog.Content>
          </Dialog.Portal>
        </Dialog.Root>
      </div>
    </header>
  );
}
