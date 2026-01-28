import { useState, useRef, useCallback } from 'react';
import { Upload, Trash2, Copy, Image as ImageIcon, FileText, X } from 'lucide-react';
import * as Dialog from '@radix-ui/react-dialog';
import { cn } from '../../utils/cn';
import { useThemeStore } from '../../store/themeStore';
import type { Asset } from '../../types/theme';

export function AssetManagerPanel() {
  const { config, addAsset, deleteAsset, setAssetBasePath } = useThemeStore();
  const [dragActive, setDragActive] = useState(false);
  const [selectedAsset, setSelectedAsset] = useState<Asset | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFiles(Array.from(e.dataTransfer.files));
    }
  }, []);

  const handleFileChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      handleFiles(Array.from(e.target.files));
    }
  }, []);

  const handleFiles = (files: File[]) => {
    files.forEach((file) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        const dataUrl = e.target?.result as string;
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
  };

  const handleCopyPath = (path: string) => {
    navigator.clipboard.writeText(path);
    // Could add a toast notification here
  };

  const imageAssets = config.assets.assets.filter((a) => a.type === 'image');
  const fontAssets = config.assets.assets.filter((a) => a.type === 'font');

  return (
    <div className="h-full flex flex-col">
      <div className="p-4 border-b border-border">
        <h2 className="text-lg font-semibold mb-2">Assets</h2>
        <p className="text-sm text-muted-foreground">
          Manage images and fonts for your theme
        </p>
      </div>

      {/* Base Path Configuration */}
      <div className="px-4 py-3 border-b border-border">
        <label className="text-sm font-medium mb-1 block">Asset Base Path</label>
        <input
          type="text"
          value={config.assets.basePath}
          onChange={(e) => setAssetBasePath(e.target.value)}
          placeholder=".demo/assets/"
          className={cn(
            'w-full px-3 py-2 rounded-md border border-input',
            'bg-background text-foreground text-sm',
            'focus:outline-none focus:ring-2 focus:ring-ring'
          )}
        />
        <p className="text-xs text-muted-foreground mt-1">
          Path prefix for asset URLs in generated CSS
        </p>
      </div>

      {/* Upload Zone */}
      <div
        className={cn(
          'mx-4 my-4 p-6 border-2 border-dashed rounded-lg transition-colors',
          'flex flex-col items-center justify-center gap-3 cursor-pointer',
          dragActive
            ? 'border-primary bg-primary/5'
            : 'border-muted-foreground/25 hover:border-muted-foreground/50'
        )}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
      >
        <Upload className={cn('h-8 w-8', dragActive ? 'text-primary' : 'text-muted-foreground')} />
        <div className="text-center">
          <p className="text-sm font-medium">Drop files here or click to upload</p>
          <p className="text-xs text-muted-foreground">Images (PNG, JPG, WebP) and fonts (WOFF, WOFF2)</p>
        </div>
        <input
          ref={fileInputRef}
          type="file"
          multiple
          accept="image/*,.woff,.woff2,.ttf,.otf"
          onChange={handleFileChange}
          className="hidden"
        />
      </div>

      {/* Asset List */}
      <div className="flex-1 overflow-y-auto px-4 pb-4">
        {config.assets.assets.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            <ImageIcon className="h-12 w-12 mx-auto mb-3 opacity-50" />
            <p className="text-sm">No assets uploaded yet</p>
          </div>
        ) : (
          <div className="space-y-4">
            {/* Images */}
            {imageAssets.length > 0 && (
              <section>
                <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-2">
                  Images ({imageAssets.length})
                </h3>
                <div className="grid grid-cols-3 gap-2">
                  {imageAssets.map((asset) => (
                    <AssetCard
                      key={asset.id}
                      asset={asset}
                      onSelect={() => setSelectedAsset(asset)}
                      onDelete={() => deleteAsset(asset.id)}
                      onCopyPath={() => handleCopyPath(asset.path)}
                    />
                  ))}
                </div>
              </section>
            )}

            {/* Fonts */}
            {fontAssets.length > 0 && (
              <section>
                <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-2">
                  Fonts ({fontAssets.length})
                </h3>
                <div className="space-y-2">
                  {fontAssets.map((asset) => (
                    <div
                      key={asset.id}
                      className={cn(
                        'flex items-center gap-3 p-2 rounded-lg border border-border',
                        'hover:bg-accent transition-colors'
                      )}
                    >
                      <FileText className="h-8 w-8 text-muted-foreground" />
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-medium truncate">{asset.filename}</div>
                        <div className="text-xs text-muted-foreground truncate">{asset.path}</div>
                      </div>
                      <button
                        onClick={() => handleCopyPath(asset.path)}
                        className="p-1.5 rounded hover:bg-muted transition-colors"
                        title="Copy path"
                      >
                        <Copy className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => deleteAsset(asset.id)}
                        className="p-1.5 rounded hover:bg-destructive/10 hover:text-destructive transition-colors"
                        title="Delete"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>
        )}
      </div>

      {/* Asset Preview Dialog */}
      <AssetPreviewDialog
        asset={selectedAsset}
        onClose={() => setSelectedAsset(null)}
        onCopyPath={() => selectedAsset && handleCopyPath(selectedAsset.path)}
        onDelete={() => {
          if (selectedAsset) {
            deleteAsset(selectedAsset.id);
            setSelectedAsset(null);
          }
        }}
      />
    </div>
  );
}

interface AssetCardProps {
  asset: Asset;
  onSelect: () => void;
  onDelete: () => void;
  onCopyPath: () => void;
}

function AssetCard({ asset, onSelect, onDelete, onCopyPath }: AssetCardProps) {
  return (
    <div
      className={cn(
        'group relative aspect-square rounded-lg border border-border overflow-hidden',
        'cursor-pointer hover:ring-2 hover:ring-primary transition-all'
      )}
      onClick={onSelect}
    >
      {asset.dataUrl ? (
        <img
          src={asset.dataUrl}
          alt={asset.filename}
          className="w-full h-full object-cover"
        />
      ) : (
        <div className="w-full h-full flex items-center justify-center bg-muted">
          <ImageIcon className="h-8 w-8 text-muted-foreground" />
        </div>
      )}

      {/* Overlay with actions */}
      <div className={cn(
        'absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100',
        'transition-opacity flex items-center justify-center gap-2'
      )}>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onCopyPath();
          }}
          className="p-2 rounded-full bg-white/20 hover:bg-white/30 transition-colors"
          title="Copy path"
        >
          <Copy className="h-4 w-4 text-white" />
        </button>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onDelete();
          }}
          className="p-2 rounded-full bg-white/20 hover:bg-destructive/50 transition-colors"
          title="Delete"
        >
          <Trash2 className="h-4 w-4 text-white" />
        </button>
      </div>

      {/* Filename */}
      <div className="absolute bottom-0 left-0 right-0 p-1 bg-gradient-to-t from-black/80 to-transparent">
        <p className="text-xs text-white truncate">{asset.filename}</p>
      </div>
    </div>
  );
}

interface AssetPreviewDialogProps {
  asset: Asset | null;
  onClose: () => void;
  onCopyPath: () => void;
  onDelete: () => void;
}

function AssetPreviewDialog({ asset, onClose, onCopyPath, onDelete }: AssetPreviewDialogProps) {
  if (!asset) return null;

  return (
    <Dialog.Root open={!!asset} onOpenChange={(open) => !open && onClose()}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-black/80 z-50" />
        <Dialog.Content className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-50 max-w-3xl w-full max-h-[90vh] overflow-auto">
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-black/50 hover:bg-black/70 text-white transition-colors z-10"
          >
            <X className="h-5 w-5" />
          </button>

          {/* Image */}
          {asset.dataUrl && (
            <img
              src={asset.dataUrl}
              alt={asset.filename}
              className="w-full rounded-t-lg"
            />
          )}

          {/* Details */}
          <div className="bg-card rounded-b-lg p-4">
            <h3 className="font-semibold mb-2">{asset.filename}</h3>
            <div className="flex items-center gap-2 mb-4">
              <code className="flex-1 text-sm bg-muted px-3 py-2 rounded truncate">
                {asset.path}
              </code>
              <button
                onClick={onCopyPath}
                className={cn(
                  'px-3 py-2 rounded-md border border-input text-sm',
                  'hover:bg-accent transition-colors'
                )}
              >
                <Copy className="h-4 w-4" />
              </button>
            </div>
            <div className="flex justify-end">
              <button
                onClick={onDelete}
                className={cn(
                  'flex items-center gap-2 px-4 py-2 rounded-md text-sm',
                  'bg-destructive text-destructive-foreground hover:bg-destructive/90 transition-colors'
                )}
              >
                <Trash2 className="h-4 w-4" />
                Delete Asset
              </button>
            </div>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
