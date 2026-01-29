// Theme Types for Demo Time Theme Creator

export type SlideType =
  | 'default'
  | 'intro'
  | 'quote'
  | 'section'
  | 'image'
  | 'image-left'
  | 'image-right'
  | 'two-columns'
  | 'video';

export interface ThemeMetadata {
  name: string;
  displayName: string;
  description?: string;
  author?: string;
  version?: string;
}

export interface Spacing {
  top: number;
  right: number;
  bottom: number;
  left: number;
  unit: 'px' | 'em' | 'rem' | '%';
}

export interface BackgroundImageSettings {
  image?: string;
  repeat: 'no-repeat' | 'repeat' | 'repeat-x' | 'repeat-y';
  size: 'cover' | 'contain' | 'auto' | string;
  position: string;
  opacity?: number;
  overlay?: string;
}

export interface TypographySettings {
  fontSize: string;
  fontWeight: string | number;
  lineHeight?: string;
  marginBottom?: string;
  color?: string;
  backgroundColor?: string;
}

export interface TypographyScale {
  h1: TypographySettings;
  h2: TypographySettings;
  h3: TypographySettings;
  h4: TypographySettings;
  h5: TypographySettings;
  paragraph: TypographySettings;
}

export interface GlobalConfig {
  // Colors
  backgroundColor: string;
  textColor: string;
  headingColor: string;
  headingBackgroundColor: string;

  // Typography
  fontFamily: string;
  fontSize: string;
  lineHeight: string;

  // Links
  linkColor: string;
  linkHoverColor: string;

  // Blockquotes
  blockquoteBorderColor: string;
  blockquoteBackgroundColor: string;

  // Spacing
  contentPadding: Spacing;
  elementSpacing: string;

  // Background Image
  backgroundImage?: BackgroundImageSettings;

  // Typography Scale
  typography: TypographyScale;

  // Lists
  listMarginLeft: string;
  listItemSpacing: string;
}

export interface SlideSpecialConfig {
  // For image-left / image-right
  imagePosition?: string;
  imageSizeMode?: 'contain' | 'cover';
  splitRatio?: string;

  // For two-columns
  columnGap?: string;
  columnRatio?: string;

  // For video
  videoOverlayOpacity?: number;
  videoBrightness?: number;

  // For intro/section
  maxWidth?: string;
}

export interface SlideTypeConfig {
  type: SlideType;
  enabled: boolean;

  // === STYLE OVERRIDES (undefined = inherit from GlobalConfig) ===
  backgroundColor?: string;
  textColor?: string;
  headingColor?: string;
  headingBackgroundColor?: string;
  fontFamily?: string;
  fontSize?: string;
  lineHeight?: string;
  linkColor?: string;
  linkHoverColor?: string;
  contentPadding?: Spacing;
  elementSpacing?: string;
  backgroundImage?: BackgroundImageSettings | null; // null = explicitly no image
  typography?: Partial<TypographyScale>;

  // === LAYOUT-SPECIFIC (not inherited) ===
  contentAlignment: 'start' | 'center' | 'end';
  contentJustify: 'start' | 'center' | 'end' | 'between';
  textAlign: 'left' | 'center' | 'right';
  specialConfig?: SlideSpecialConfig;
}

export interface ThemeVariant {
  name: string;
  overrides: Partial<GlobalConfig>;
}

export interface Asset {
  id: string;
  filename: string;
  type: 'image' | 'font';
  path: string;
  dataUrl?: string;
}

export interface AssetConfig {
  basePath: string;
  assets: Asset[];
}

export interface LayoutMetadata {
  key: string;
  type: 'text' | 'image' | 'color' | 'select' | 'boolean';
  label: string;
  defaultValue?: unknown;
  options?: string[];
}

export interface CustomLayout {
  id: string;
  name: string;
  type: 'html' | 'hbs';
  template: string;
  styles: string;
  metadata: LayoutMetadata[];
}

export interface ThemeConfig {
  metadata: ThemeMetadata;
  global: GlobalConfig;
  slideTypes: Record<SlideType, SlideTypeConfig>;
  customLayouts: CustomLayout[];
  assets: AssetConfig;
  variants: ThemeVariant[];
  customCSS?: string;
}

// Resolved styles after merging global and slide overrides
export interface ResolvedStyles {
  backgroundColor: string;
  textColor: string;
  headingColor: string;
  headingBackgroundColor: string;
  fontFamily: string;
  fontSize: string;
  lineHeight: string;
  linkColor: string;
  linkHoverColor: string;
  contentPadding: Spacing;
  elementSpacing: string;
  backgroundImage?: BackgroundImageSettings;
  typography: TypographyScale;
}

export type PreviewMode = 'single' | 'carousel' | 'custom';

export interface PreviewState {
  mode: PreviewMode;
  currentSlideType: SlideType;
  customContent: string;
  zoom: number;
  showGrid: boolean;
  deviceFrame: boolean;
}
