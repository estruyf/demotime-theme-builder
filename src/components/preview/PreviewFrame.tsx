import { useEffect, useRef, useMemo } from 'react';
import { useThemeStore } from '../../store/themeStore';
import { generateCSS } from '../../generators/cssGenerator';
import { sampleContent } from '../../constants/sampleContent';
import type { SlideType } from '../../types/theme';
import previewBaseCSS from './preview-base.css?inline';
import vscodeLightCSS from './vscode-light-theme.css?inline';
import vscodeDarkCSS from './vscode-dark-theme.css?inline';
import { twoColumnFormatting } from '../../utils/twoColumnFormatting';

interface PreviewFrameProps {
  slideType: SlideType;
  zoom?: number;
  vscodeTheme?: 'light' | 'dark';
}

export function PreviewFrame({ slideType, zoom = 100, vscodeTheme = 'dark' }: PreviewFrameProps) {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const { config } = useThemeStore();

  const css = useMemo(() => generateCSS(config), [config]);
  const content = sampleContent[slideType];
  const vscodeThemeCSS = vscodeTheme === 'dark' ? vscodeDarkCSS : vscodeLightCSS;

  const html = useMemo(() => {
    return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Preview</title>
  <style>
    /* VS Code Theme Variables */
    ${vscodeThemeCSS}

    ${previewBaseCSS}

    /* Generated theme CSS */
    ${css}
  </style>
</head>
<body>
  <div class="slide ${config.metadata.name}">
    <div class="slide__layout ${slideType}" ${slideType === "image" ? `style="color: white; background-image: url(&quot;https://images.unsplash.com/photo-1739382120576-b1434e8bc4d3?q=80&w=3775&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&quot;); background-repeat: no-repeat; background-size: cover; background-position: center center;"` : ''}>

      ${slideType === 'image-left' ? `<div class="slide__image_left w-full h-full" style="color: white; background-image: url(&quot;https://images.unsplash.com/photo-1739382120576-b1434e8bc4d3?q=80&amp;w=3775&amp;auto=format&amp;fit=crop&amp;ixlib=rb-4.0.3&amp;ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&quot;); background-repeat: no-repeat; background-size: cover; background-position: center center;"></div>` : ''}

      <div class="slide__content">
        <div class="slide__content__inner">
          ${twoColumnFormatting(markdownToHTML(content))}
        </div>
      </div>

      ${slideType === 'image-right' ? `<div class="slide__image_right w-full h-full" style="color: white; background-image: url(&quot;https://images.unsplash.com/photo-1739382120576-b1434e8bc4d3?q=80&amp;w=3775&amp;auto=format&amp;fit=crop&amp;ixlib=rb-4.0.3&amp;ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&quot;); background-repeat: no-repeat; background-size: cover; background-position: center center;"></div>` : ''}
    </div>
  </div>
</body>
</html>`;
  }, [css, config, slideType, content, vscodeThemeCSS]);

  useEffect(() => {
    if (iframeRef.current) {
      const doc = iframeRef.current.contentDocument;
      if (doc) {
        doc.open();
        doc.write(html);
        doc.close();
      }
    }
  }, [html]);

  return (
    <div className="w-full h-full flex items-center justify-center bg-muted/30 p-8 overflow-auto">
      <div
        className="relative bg-white shadow-2xl rounded-lg overflow-hidden"
        style={{
          width: `${960 * (zoom / 100)}px`,
          height: `${540 * (zoom / 100)}px`,
          minWidth: '320px',
          minHeight: '180px',
        }}
      >
        <iframe
          ref={iframeRef}
          title="Preview"
          className="w-full h-full border-0"
          sandbox="allow-same-origin"
          style={{
            transform: `scale(${zoom / 100})`,
            transformOrigin: 'top left',
            width: '960px',
            height: '540px',
          }}
        />
      </div>
    </div>
  );
}

// Simple markdown to HTML converter
function markdownToHTML(markdown: string): string {
  let html = markdown
    // Headers
    .replace(/^### (.*$)/gim, '<h3>$1</h3>')
    .replace(/^## (.*$)/gim, '<h2>$1</h2>')
    .replace(/^# (.*$)/gim, '<h1>$1</h1>')
    // Bold and italic
    .replace(/\*\*\*(.*?)\*\*\*/gim, '<strong><em>$1</em></strong>')
    .replace(/\*\*(.*?)\*\*/gim, '<strong>$1</strong>')
    .replace(/\*(.*?)\*/gim, '<em>$1</em>')
    // Blockquotes
    .replace(/^> (.*$)/gim, '<blockquote>$1</blockquote>')
    // Images
    .replace(/!\[(.*?)\]\((.*?)\)/gim, '<img src="$2" alt="$1" />')
    // Links
    .replace(/\[(.*?)\]\((.*?)\)/gim, '<a href="$2">$1</a>')
    // Horizontal rule
    .replace(/^---$/gim, '<hr />')
    // Lists
    .replace(/^\s*-\s+(.*)$/gim, '<li>$1</li>');

  // Wrap consecutive <li> elements in <ul>
  html = html.replace(/(<li>.*<\/li>\s*)+/gim, (match) => `<ul>${match}</ul>`);

  // Wrap remaining text in paragraphs
  html = html
    .split('\n\n')
    .map(block => {
      const trimmed = block.trim();
      if (!trimmed) return '';
      if (trimmed.startsWith('<')) return trimmed;
      return `<p>${trimmed}</p>`;
    })
    .join('\n');

  return html;
}
