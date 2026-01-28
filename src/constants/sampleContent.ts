import type { SlideType } from "../types/theme";

export const sampleContent: Record<SlideType, string> = {
  default: `# Default slide

This is the default slide with some content.

> Quote on the slide

- Item 1
- Item 2
- Item 3`,
  intro: `# Intro slide

&mdash; by Elio Struyf`,

  quote: `# Quote slide

&mdash; By somebody famous`,

  section: `# Section slide

This is a section slide.`,

  image: `# Image slide`,

  "image-left": `# Content Title

This content appears on the right side of the slide, next to the image.

- Point one
- Point two
- Point three`,

  "image-right": `# Content Title

This content appears on the left side of the slide, next to the image.

- Point one
- Point two
- Point three`,

  "two-columns": `## Left Column

Content for the left column goes here.

- Item one
- Item two

::right::

## Right Column

Content for the right column goes here.

- Item A
- Item B`,

  video: `# Video Background Slide

## Subtitle text over video

Content overlaid on the video background`,
};

export const getSampleHTML = (
  slideType: SlideType,
  themeName: string,
): string => {
  const content = sampleContent[slideType];

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Preview - ${slideType}</title>
  <style>
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }
    body {
      font-family: system-ui, -apple-system, sans-serif;
    }
  </style>
</head>
<body>
  <div class="slide ${themeName}">
    <div class="slide__layout ${slideType}">
      <div class="slide__content">
        <div class="slide__content__inner">
          ${markdownToHTML(content)}
        </div>
      </div>
    </div>
  </div>
</body>
</html>`;
};

// Simple markdown to HTML converter for previews
function markdownToHTML(markdown: string): string {
  let html = markdown
    // Headers
    .replace(/^### (.*$)/gim, "<h3>$1</h3>")
    .replace(/^## (.*$)/gim, "<h2>$1</h2>")
    .replace(/^# (.*$)/gim, "<h1>$1</h1>")
    // Bold and italic
    .replace(/\*\*\*(.*?)\*\*\*/gim, "<strong><em>$1</em></strong>")
    .replace(/\*\*(.*?)\*\*/gim, "<strong>$1</strong>")
    .replace(/\*(.*?)\*/gim, "<em>$1</em>")
    // Blockquotes
    .replace(/^> (.*$)/gim, "<blockquote>$1</blockquote>")
    // Images
    .replace(/!\[(.*?)\]\((.*?)\)/gim, '<img src="$2" alt="$1" />')
    // Links
    .replace(/\[(.*?)\]\((.*?)\)/gim, '<a href="$2">$1</a>')
    // Horizontal rule / column separator
    .replace(/^---$/gim, "<hr />")
    // Lists
    .replace(/^\s*-\s+(.*)$/gim, "<li>$1</li>");

  // Wrap consecutive <li> elements in <ul>
  html = html.replace(/(<li>.*<\/li>\s*)+/gim, (match) => `<ul>${match}</ul>`);

  // Wrap remaining text in paragraphs (simplified)
  html = html
    .split("\n\n")
    .map((block) => {
      const trimmed = block.trim();
      if (!trimmed) return "";
      if (trimmed.startsWith("<")) return trimmed;
      return `<p>${trimmed}</p>`;
    })
    .join("\n");

  return html;
}
