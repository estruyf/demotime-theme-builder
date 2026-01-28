import { useState } from 'react';
import { Plus, Trash2, Copy } from 'lucide-react';
import { useThemeStore } from '../../store/themeStore';
import { cn } from '../../utils/cn';

export function ThemeManagerPanel() {
  const {
    themes,
    activeThemeName,
    createTheme,
    deleteTheme,
    switchTheme,
    getThemeNames,
  } = useThemeStore();

  const [newThemeName, setNewThemeName] = useState('');
  const [newThemeDisplayName, setNewThemeDisplayName] = useState('');
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [inheritFrom, setInheritFrom] = useState('default');

  const themeNames = getThemeNames();

  const handleCreateTheme = (e: React.FormEvent) => {
    e.preventDefault();
    if (newThemeName.trim() && newThemeDisplayName.trim()) {
      createTheme(newThemeName.trim(), newThemeDisplayName.trim(), inheritFrom);
      setNewThemeName('');
      setNewThemeDisplayName('');
      setShowCreateForm(false);
      setInheritFrom('default');
    }
  };

  const handleDeleteTheme = (name: string) => {
    if (confirm(`Are you sure you want to delete "${themes[name]?.metadata.displayName || name}"?`)) {
      deleteTheme(name);
    }
  };

  return (
    <div className="flex flex-col h-full bg-background text-foreground">
      <div className="p-4 border-b border-border">
        <h2 className="text-lg font-semibold mb-4">Themes</h2>

        <div className="space-y-2 mb-4">
          {themeNames.map((name) => {
            const theme = themes[name];
            const isActive = name === activeThemeName;

            return (
              <div
                key={name}
                className={cn(
                  'p-3 rounded-lg border border-border cursor-pointer transition-colors',
                  isActive
                    ? 'bg-primary text-primary-foreground border-primary'
                    : 'bg-card hover:bg-muted'
                )}
                onClick={() => switchTheme(name)}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1 min-w-0">
                    <p className="font-medium truncate">
                      {theme.metadata.displayName || name}
                    </p>
                    {theme.metadata.description && (
                      <p className="text-sm opacity-70 truncate">
                        {theme.metadata.description}
                      </p>
                    )}
                  </div>

                  <div className="flex items-center gap-1 ml-2">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        // Copy theme logic
                        const newName = `${name}-copy`;
                        createTheme(
                          newName,
                          `${theme.metadata.displayName} (Copy)`,
                          name
                        );
                      }}
                      className={cn(
                        'p-1 rounded hover:bg-muted-foreground/20 transition-colors',
                        isActive && 'text-primary-foreground hover:bg-primary-foreground/20'
                      )}
                      title="Duplicate theme"
                    >
                      <Copy size={16} />
                    </button>

                    {name !== 'default' && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDeleteTheme(name);
                        }}
                        className={cn(
                          'p-1 rounded hover:bg-destructive/20 text-destructive transition-colors',
                          isActive && 'text-destructive'
                        )}
                        title="Delete theme"
                      >
                        <Trash2 size={16} />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {!showCreateForm ? (
          <button
            onClick={() => setShowCreateForm(true)}
            className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
          >
            <Plus size={18} />
            Create New Theme
          </button>
        ) : (
          <form
            onSubmit={handleCreateTheme}
            className="space-y-3 p-3 border border-border rounded-lg bg-card"
          >
            <div>
              <label className="block text-sm font-medium mb-1">Theme Name</label>
              <input
                type="text"
                value={newThemeName}
                onChange={(e) => setNewThemeName(e.target.value)}
                placeholder="e.g., my-custom-theme"
                className="w-full px-3 py-2 bg-background border border-input rounded text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                autoFocus
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Display Name</label>
              <input
                type="text"
                value={newThemeDisplayName}
                onChange={(e) => setNewThemeDisplayName(e.target.value)}
                placeholder="e.g., My Custom Theme"
                className="w-full px-3 py-2 bg-background border border-input rounded text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Inherit From</label>
              <select
                value={inheritFrom}
                onChange={(e) => setInheritFrom(e.target.value)}
                className="w-full px-3 py-2 bg-background border border-input rounded text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              >
                {themeNames.map((name) => (
                  <option key={name} value={name}>
                    {themes[name].metadata.displayName || name}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex gap-2 pt-2">
              <button
                type="submit"
                className="flex-1 px-3 py-2 bg-primary text-primary-foreground rounded hover:bg-primary/90 transition-colors"
              >
                Create
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowCreateForm(false);
                  setNewThemeName('');
                  setNewThemeDisplayName('');
                }}
                className="flex-1 px-3 py-2 bg-muted text-muted-foreground rounded hover:bg-muted/90 transition-colors"
              >
                Cancel
              </button>
            </div>
          </form>
        )}
      </div>

      <div className="flex-1 overflow-y-auto p-4">
        <div className="text-sm text-muted-foreground">
          <p className="mb-2">
            <strong>Current Theme:</strong> {themes[activeThemeName]?.metadata.displayName || activeThemeName}
          </p>
          <p className="text-xs leading-relaxed">
            Create new themes by clicking "Create New Theme". Each new theme inherits all settings from the selected source theme, which you can then customize independently.
          </p>
        </div>
      </div>
    </div>
  );
}
