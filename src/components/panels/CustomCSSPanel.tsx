import { useMemo, useCallback } from 'react';
import Editor from '@monaco-editor/react';
import { Info } from 'lucide-react';
import { cn } from '../../utils/cn';
import { useThemeStore } from '../../store/themeStore';

export function CustomCSSPanel() {
  const { config, setCustomCSS } = useThemeStore();

  // Derive initial value from config
  const initialCSS = useMemo(() => config.customCSS || '', [config.customCSS]);

  const handleCSSChange = useCallback((value: string | undefined) => {
    const newValue = value || '';
    setCustomCSS(newValue);
  }, [setCustomCSS]);

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-border">
        <h2 className="text-lg font-semibold mb-2">Custom CSS</h2>
        <p className="text-sm text-muted-foreground">
          Add custom CSS rules that will be appended to the generated theme
        </p>
      </div>

      {/* Info Banner */}
      <div className="mx-4 mt-4 p-3 bg-muted/50 rounded-lg border border-border">
        <div className="flex items-start gap-2">
          <Info className="h-4 w-4 text-muted-foreground mt-0.5 flex-shrink-0" />
          <div className="text-xs text-muted-foreground">
            <p className="font-medium mb-1">Tips:</p>
            <ul className="list-disc list-inside space-y-0.5">
              <li>Use <code className="bg-muted px-1 rounded">.slide.{config.metadata.name}</code> as the base selector</li>
              <li>Custom CSS is added after all generated styles</li>
              <li>Use VS Code CSS variables for theme consistency</li>
            </ul>
          </div>
        </div>
      </div>

      {/* CSS Editor */}
      <div className="flex-1 m-4 rounded-lg border border-border overflow-hidden">
        <Editor
          height="100%"
          defaultLanguage="css"
          value={initialCSS}
          onChange={handleCSSChange}
          theme="vs-dark"
          options={{
            minimap: { enabled: false },
            fontSize: 14,
            lineNumbers: 'on',
            scrollBeyondLastLine: false,
            wordWrap: 'on',
            padding: { top: 16 },
            automaticLayout: true,
          }}
        />
      </div>

      {/* Example Section */}
      <div className="px-4 pb-4">
        <details className="group">
          <summary className={cn(
            'cursor-pointer text-sm text-muted-foreground',
            'hover:text-foreground transition-colors',
            'list-none flex items-center gap-1'
          )}>
            <span className="text-xs group-open:rotate-90 transition-transform">▶</span>
            Example CSS snippets
          </summary>
          <div className="mt-2 p-3 bg-muted/50 rounded-lg text-xs font-mono">
            <pre className="whitespace-pre-wrap text-muted-foreground">{`/* Custom heading styles */
.slide.${config.metadata.name} h1 {
  text-transform: uppercase;
  letter-spacing: 0.1em;
}

/* Custom code block styling */
.slide.${config.metadata.name} pre {
  border-radius: 8px;
  border: 1px solid rgba(255,255,255,0.1);
}

/* Animation for intro slides */
.slide.${config.metadata.name} .slide__layout.intro {
  animation: fadeIn 0.5s ease-out;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}`}</pre>
          </div>
        </details>
      </div>
    </div>
  );
}
