import type {
  ThemeConfig,
  GlobalConfig,
  SlideTypeConfig,
  SlideType,
  TypographyScale,
} from "../types/theme";

export const defaultTypography: TypographyScale = {
  h1: {
    fontSize: "",
    fontWeight: "",
    lineHeight: "",
    marginBottom: "",
  },
  h2: {
    fontSize: "",
    fontWeight: "",
    lineHeight: "",
    marginBottom: "",
  },
  h3: {
    fontSize: "",
    fontWeight: "",
    lineHeight: "",
    marginBottom: "",
  },
  h4: {
    fontSize: "",
    fontWeight: "",
    lineHeight: "",
    marginBottom: "",
  },
  h5: {
    fontSize: "",
    fontWeight: "",
    lineHeight: "",
    marginBottom: "",
  },
  paragraph: {
    fontSize: "",
    fontWeight: "",
    lineHeight: "",
    marginBottom: "",
  },
};

export const defaultGlobalConfig: GlobalConfig = {
  backgroundColor: "",
  textColor: "",
  headingColor: "",
  headingBackgroundColor: "",
  fontFamily: "",
  fontSize: "",
  lineHeight: "",
  linkColor: "",
  linkHoverColor: "",
  blockquoteBorderColor: "",
  blockquoteBackgroundColor: "",
  contentPadding: {
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    unit: "px",
  },
  elementSpacing: "",
  typography: defaultTypography,
  listMarginLeft: "",
  listItemSpacing: "",
};

export const createDefaultSlideConfig = (type: SlideType): SlideTypeConfig => {
  const baseConfig: SlideTypeConfig = {
    type,
    enabled: true,
    contentAlignment: "start",
    contentJustify: "start",
    textAlign: "left",
  };

  // Add slide-type-specific defaults
  switch (type) {
    case "intro":
      return {
        ...baseConfig,
        contentAlignment: "center",
        contentJustify: "center",
        textAlign: "center",
        specialConfig: {
          maxWidth: "80%",
        },
      };
    case "section":
      return {
        ...baseConfig,
        contentAlignment: "center",
        contentJustify: "center",
        textAlign: "center",
        specialConfig: {
          maxWidth: "80%",
        },
      };
    case "quote":
      return {
        ...baseConfig,
        contentAlignment: "start",
        contentJustify: "center",
        textAlign: "left",
      };
    case "image":
      return {
        ...baseConfig,
        contentAlignment: "center",
        contentJustify: "center",
        textAlign: "center",
      };
    case "image-left":
      return {
        ...baseConfig,
        contentAlignment: "center",
        contentJustify: "center",
        textAlign: "left",
        specialConfig: {
          imagePosition: "center center",
          imageSizeMode: "cover",
          splitRatio: "1fr 1fr",
        },
      };
    case "image-right":
      return {
        ...baseConfig,
        contentAlignment: "center",
        contentJustify: "center",
        textAlign: "left",
        specialConfig: {
          imagePosition: "center center",
          imageSizeMode: "cover",
          splitRatio: "1fr 1fr",
        },
      };
    case "two-columns":
      return {
        ...baseConfig,
        contentAlignment: "start",
        contentJustify: "start",
        textAlign: "left",
        specialConfig: {
          columnGap: "40px",
          columnRatio: "1fr 1fr",
        },
      };
    case "video":
      return {
        ...baseConfig,
        contentAlignment: "center",
        contentJustify: "center",
        textAlign: "center",
        specialConfig: {
          videoOverlayOpacity: 0.5,
          videoBrightness: 0.7,
        },
      };
    default:
      return baseConfig;
  }
};

export const SLIDE_TYPES: SlideType[] = [
  "default",
  "intro",
  "quote",
  "section",
  "image",
  "image-left",
  "image-right",
  "two-columns",
  "video",
];

export const createDefaultThemeConfig = (): ThemeConfig => ({
  metadata: {
    name: "default",
    displayName: "Default",
    description: "Default Demo Time theme - inherits from base styles",
    author: "",
    version: "1.0.0",
  },
  global: defaultGlobalConfig,
  slideTypes: SLIDE_TYPES.reduce(
    (acc, type) => ({
      ...acc,
      [type]: createDefaultSlideConfig(type),
    }),
    {} as Record<SlideType, SlideTypeConfig>,
  ),
  customLayouts: [],
  assets: {
    basePath: ".demo/assets/",
    assets: [],
  },
  variants: [],
});

export const SLIDE_TYPE_LABELS: Record<SlideType, string> = {
  default: "Default",
  intro: "Intro",
  quote: "Quote",
  section: "Section",
  image: "Image",
  "image-left": "Image Left",
  "image-right": "Image Right",
  "two-columns": "Two Columns",
  video: "Video",
};

export const SLIDE_TYPE_DESCRIPTIONS: Record<SlideType, string> = {
  default: "Standard content slide",
  intro: "Title/intro slide with centered content",
  quote: "Quote display with emphasis styling",
  section: "Section divider with prominent heading",
  image: "Full image slide",
  "image-left": "Image on left, content on right",
  "image-right": "Image on right, content on left",
  "two-columns": "Two column layout",
  video: "Video background slide",
};
