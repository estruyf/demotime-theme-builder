import JSZip from 'jszip';
import type { ThemeConfig } from '../types/theme';
import { generateCSS } from '../generators/cssGenerator';

export interface ExportOptions {
  includeAssets: boolean;
  includeVscodeThemes: boolean;
  themeName: string;
}

// VS Code dark theme variables
const vscodeDarkTheme = `/* VS Code Dark Theme Variables for Demo Time */

:root {
  --vscode-editor-background: #1e1e1e;
  --vscode-editor-foreground: #d4d4d4;
  --vscode-editor-font-size: 1.1em;
  --vscode-textPreformat-foreground: #ce9178;
  --vscode-textPreformat-background: #2d2d2d;
  --vscode-textBlockQuote-border: #569cd6;
  --vscode-textBlockQuote-background: #252526;
  --vscode-textLink-foreground: #3794ff;
  --vscode-textLink-activeForeground: #56b6ff;
  --vscode-panel-border: #3c3c3c;
  --vscode-keybindingTable-headerBackground: #2d2d2d;
}
`;

// VS Code light theme variables
const vscodeLightTheme = `/* VS Code Light Theme Variables for Demo Time */

:root {
  --vscode-editor-background: #ffffff;
  --vscode-editor-foreground: #333333;
  --vscode-editor-font-size: 1.1em;
  --vscode-textPreformat-foreground: #a31515;
  --vscode-textPreformat-background: #f5f5f5;
  --vscode-textBlockQuote-border: #0078d4;
  --vscode-textBlockQuote-background: #f3f9ff;
  --vscode-textLink-foreground: #006ab1;
  --vscode-textLink-activeForeground: #0065a9;
  --vscode-panel-border: #e0e0e0;
  --vscode-keybindingTable-headerBackground: #f3f3f3;
}
`;

export async function exportTheme(
  config: ThemeConfig,
  options: ExportOptions
): Promise<Blob> {
  const zip = new JSZip();

  // Generate CSS
  const css = generateCSS(config);

  // Add main CSS file
  zip.file(`${options.themeName}.css`, css);

  // Add VS Code theme variable files if requested
  if (options.includeVscodeThemes) {
    zip.file('vscode-dark.css', vscodeDarkTheme);
    zip.file('vscode-light.css', vscodeLightTheme);
  }

  // Add assets if requested
  if (options.includeAssets && config.assets.assets.length > 0) {
    const assetsFolder = zip.folder('assets');
    if (assetsFolder) {
      for (const asset of config.assets.assets) {
        if (asset.dataUrl) {
          // Convert base64 data URL to binary
          const base64Data = asset.dataUrl.split(',')[1];
          assetsFolder.file(asset.filename, base64Data, { base64: true });
        }
      }
    }
  }

  // Add README with usage instructions
  const readme = `# ${config.metadata.displayName}

${config.metadata.description || 'A custom theme for Demo Time VS Code extension.'}

## Installation

1. Copy the theme folder to your project (e.g., \`.demo/theme/\`)
2. Add the following to your VS Code settings:

\`\`\`jsonc
"demoTime.customTheme": ".demo/theme/${options.themeName}.css"
\`\`\`

## Files

- \`${options.themeName}.css\` - Main theme file
${options.includeVscodeThemes ? `- \`vscode-dark.css\` - VS Code dark theme variables (optional)
- \`vscode-light.css\` - VS Code light theme variables (optional)` : ''}
${options.includeAssets && config.assets.assets.length > 0 ? `- \`assets/\` - Theme assets (images, fonts)` : ''}

## Theme Information

- **Name**: ${config.metadata.name}
- **Display Name**: ${config.metadata.displayName}
- **Author**: ${config.metadata.author || 'Unknown'}
- **Version**: ${config.metadata.version || '1.0.0'}

## Custom CSS (add this after the theme import if needed)

Add any additional CSS customizations below:

\`\`\`css
/* Your custom CSS here */
\`\`\`

---

Generated with Demo Time Theme Creator
`;

  zip.file('README.md', readme);

  // Generate the zip file
  const blob = await zip.generateAsync({ type: 'blob' });
  return blob;
}

export function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
