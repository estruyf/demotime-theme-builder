import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type {
  ThemeConfig,
  GlobalConfig,
  SlideTypeConfig,
  SlideType,
  TypographyScale,
  TypographySettings,
  ResolvedStyles,
  Asset,
  CustomLayout,
  ThemeVariant,
  BackgroundImageSettings,
} from "../types/theme";
import { createDefaultThemeConfig } from "../constants/defaultConfig";

interface ThemeStore {
  // State
  themes: Record<string, ThemeConfig>;
  activeThemeName: string; // 'default' by default
  config: ThemeConfig; // Shortcut to current theme
  selectedSlideType: SlideType | null;
  selectedLayout: string | null;

  // Theme Management Actions
  createTheme: (
    name: string,
    displayName: string,
    inheritFrom?: string,
  ) => void;
  deleteTheme: (name: string) => void;
  switchTheme: (name: string) => void;
  getThemeNames: () => string[];
  getActiveThemeName: () => string;

  // Global Config Actions
  setMetadata: (metadata: Partial<ThemeConfig["metadata"]>) => void;
  setGlobalConfig: (config: Partial<GlobalConfig>) => void;
  setGlobalTypography: (
    level: keyof TypographyScale,
    settings: Partial<TypographySettings>,
  ) => void;
  setGlobalBackgroundImage: (
    settings: BackgroundImageSettings | undefined,
  ) => void;
  setCustomCSS: (css: string) => void;

  // Slide Override Actions
  setSlideOverride: <K extends keyof SlideTypeConfig>(
    type: SlideType,
    property: K,
    value: SlideTypeConfig[K],
  ) => void;
  resetSlideProperty: (
    type: SlideType,
    property: keyof SlideTypeConfig,
  ) => void;
  resetAllSlideOverrides: (type: SlideType) => void;
  copyOverridesFromSlide: (
    sourceType: SlideType,
    targetType: SlideType,
  ) => void;
  toggleSlideEnabled: (type: SlideType) => void;

  // Slide Typography Override Actions
  setSlideTypographyOverride: (
    type: SlideType,
    level: keyof TypographyScale,
    settings: Partial<TypographySettings>,
  ) => void;
  resetSlideTypography: (
    type: SlideType,
    level?: keyof TypographyScale,
  ) => void;

  // Selection Actions
  setSelectedSlideType: (type: SlideType | null) => void;
  setSelectedLayout: (id: string | null) => void;

  // Layout Actions
  addCustomLayout: (layout: CustomLayout) => void;
  updateCustomLayout: (id: string, layout: Partial<CustomLayout>) => void;
  deleteCustomLayout: (id: string) => void;

  // Asset Actions
  addAsset: (asset: Asset) => void;
  deleteAsset: (id: string) => void;
  setAssetBasePath: (path: string) => void;

  // Variant Actions
  addVariant: (variant: ThemeVariant) => void;
  updateVariant: (name: string, overrides: Partial<GlobalConfig>) => void;
  deleteVariant: (name: string) => void;

  // Computed / Helpers
  getResolvedSlideStyles: (type: SlideType) => ResolvedStyles;
  isPropertyOverridden: (
    type: SlideType,
    property: keyof SlideTypeConfig,
  ) => boolean;
  getOverriddenProperties: (type: SlideType) => (keyof SlideTypeConfig)[];

  // Import/Export
  importConfig: (config: ThemeConfig) => void;
  resetToDefault: () => void;
}

// Helper function to merge typography
function mergeTypography(
  global: TypographyScale,
  overrides?: Partial<TypographyScale>,
): TypographyScale {
  if (!overrides) return global;
  return {
    h1: { ...global.h1, ...overrides.h1 },
    h2: { ...global.h2, ...overrides.h2 },
    h3: { ...global.h3, ...overrides.h3 },
    h4: { ...global.h4, ...overrides.h4 },
    h5: { ...global.h5, ...overrides.h5 },
    paragraph: { ...global.paragraph, ...overrides.paragraph },
  };
}

export const useThemeStore = create<ThemeStore>()(
  persist(
    (set, get) => {
      const defaultTheme = createDefaultThemeConfig();

      return {
        themes: {
          default: defaultTheme,
        },
        activeThemeName: "default",
        config: defaultTheme,
        selectedSlideType: "default",
        selectedLayout: null,

        // Theme Management
        createTheme: (name, displayName, inheritFrom = "default") => {
          const { themes } = get();
          const sourceTheme = themes[inheritFrom] || themes["default"];

          // Deep clone the source theme
          const newTheme: ThemeConfig = JSON.parse(JSON.stringify(sourceTheme));
          newTheme.metadata = {
            name,
            displayName,
            description: `Based on ${inheritFrom}`,
          };

          set((state) => ({
            themes: {
              ...state.themes,
              [name]: newTheme,
            },
            activeThemeName: name,
            config: newTheme,
            selectedSlideType: "default",
            selectedLayout: null,
          }));
        },

        deleteTheme: (name) => {
          if (name === "default") {
            console.warn("Cannot delete the default theme");
            return;
          }

          set((state) => {
            const newThemes = { ...state.themes };
            delete newThemes[name];

            // Switch to default if deleting active theme
            const newActive =
              state.activeThemeName === name
                ? "default"
                : state.activeThemeName;

            return {
              themes: newThemes,
              activeThemeName: newActive,
              config: newThemes[newActive],
            };
          });
        },

        switchTheme: (name) => {
          const { themes } = get();
          if (themes[name]) {
            set({
              activeThemeName: name,
              config: themes[name],
              selectedSlideType: "default",
              selectedLayout: null,
            });
          }
        },

        getThemeNames: () => {
          const { themes } = get();
          return Object.keys(themes);
        },

        getActiveThemeName: () => get().activeThemeName,

        // Global Config Actions
        setMetadata: (metadata) =>
          set((state) => {
            const updated = {
              ...state.config,
              metadata: { ...state.config.metadata, ...metadata },
            };
            return {
              config: updated,
              themes: {
                ...state.themes,
                [state.activeThemeName]: updated,
              },
            };
          }),

        // Global Config
        setGlobalConfig: (newConfig) =>
          set((state) => {
            const updated = {
              ...state.config,
              global: { ...state.config.global, ...newConfig },
            };
            return {
              config: updated,
              themes: {
                ...state.themes,
                [state.activeThemeName]: updated,
              },
            };
          }),

        setGlobalTypography: (level, settings) =>
          set((state) => {
            const updated = {
              ...state.config,
              global: {
                ...state.config.global,
                typography: {
                  ...state.config.global.typography,
                  [level]: {
                    ...state.config.global.typography[level],
                    ...settings,
                  },
                },
              },
            };
            return {
              config: updated,
              themes: {
                ...state.themes,
                [state.activeThemeName]: updated,
              },
            };
          }),

        setGlobalBackgroundImage: (settings) =>
          set((state) => {
            const updated = {
              ...state.config,
              global: {
                ...state.config.global,
                backgroundImage: settings,
              },
            };
            return {
              config: updated,
              themes: {
                ...state.themes,
                [state.activeThemeName]: updated,
              },
            };
          }),

        setCustomCSS: (css) =>
          set((state) => {
            const updated = {
              ...state.config,
              customCSS: css,
            };
            return {
              config: updated,
              themes: {
                ...state.themes,
                [state.activeThemeName]: updated,
              },
            };
          }),

        // Slide Overrides
        setSlideOverride: (type, property, value) =>
          set((state) => {
            const updated = {
              ...state.config,
              slideTypes: {
                ...state.config.slideTypes,
                [type]: {
                  ...state.config.slideTypes[type],
                  [property]: value,
                },
              },
            };
            return {
              config: updated,
              themes: {
                ...state.themes,
                [state.activeThemeName]: updated,
              },
            };
          }),

        resetSlideProperty: (type, property) =>
          set((state) => {
            const slideConfig = { ...state.config.slideTypes[type] };
            // Don't reset non-inheritable properties
            const nonInheritable = [
              "type",
              "enabled",
              "contentAlignment",
              "contentJustify",
              "textAlign",
              "specialConfig",
            ];
            if (!nonInheritable.includes(property as string)) {
              delete slideConfig[property as keyof SlideTypeConfig];
            }
            return {
              config: {
                ...state.config,
                slideTypes: {
                  ...state.config.slideTypes,
                  [type]: slideConfig,
                },
              },
            };
          }),

        resetAllSlideOverrides: (type) =>
          set((state) => {
            const slideConfig = state.config.slideTypes[type];
            return {
              config: {
                ...state.config,
                slideTypes: {
                  ...state.config.slideTypes,
                  [type]: {
                    type: slideConfig.type,
                    enabled: slideConfig.enabled,
                    contentAlignment: slideConfig.contentAlignment,
                    contentJustify: slideConfig.contentJustify,
                    textAlign: slideConfig.textAlign,
                    specialConfig: slideConfig.specialConfig,
                  },
                },
              },
            };
          }),

        copyOverridesFromSlide: (sourceType, targetType) =>
          set((state) => {
            const source = state.config.slideTypes[sourceType];
            const target = state.config.slideTypes[targetType];
            return {
              config: {
                ...state.config,
                slideTypes: {
                  ...state.config.slideTypes,
                  [targetType]: {
                    ...target,
                    backgroundColor: source.backgroundColor,
                    textColor: source.textColor,
                    headingColor: source.headingColor,
                    headingBackgroundColor: source.headingBackgroundColor,
                    fontFamily: source.fontFamily,
                    fontSize: source.fontSize,
                    lineHeight: source.lineHeight,
                    linkColor: source.linkColor,
                    linkHoverColor: source.linkHoverColor,
                    contentPadding: source.contentPadding,
                    elementSpacing: source.elementSpacing,
                    backgroundImage: source.backgroundImage,
                    typography: source.typography,
                  },
                },
              },
            };
          }),

        toggleSlideEnabled: (type) =>
          set((state) => ({
            config: {
              ...state.config,
              slideTypes: {
                ...state.config.slideTypes,
                [type]: {
                  ...state.config.slideTypes[type],
                  enabled: !state.config.slideTypes[type].enabled,
                },
              },
            },
          })),

        // Slide Typography Overrides
        setSlideTypographyOverride: (type, level, settings) =>
          set((state) => ({
            config: {
              ...state.config,
              slideTypes: {
                ...state.config.slideTypes,
                [type]: {
                  ...state.config.slideTypes[type],
                  typography: {
                    ...state.config.slideTypes[type].typography,
                    [level]: {
                      ...(state.config.slideTypes[type].typography?.[level] ||
                        {}),
                      ...settings,
                    },
                  },
                },
              },
            },
          })),

        resetSlideTypography: (type, level) =>
          set((state) => {
            if (level) {
              const typography = {
                ...state.config.slideTypes[type].typography,
              };
              delete typography[level];
              return {
                config: {
                  ...state.config,
                  slideTypes: {
                    ...state.config.slideTypes,
                    [type]: {
                      ...state.config.slideTypes[type],
                      typography:
                        Object.keys(typography).length > 0
                          ? typography
                          : undefined,
                    },
                  },
                },
              };
            } else {
              return {
                config: {
                  ...state.config,
                  slideTypes: {
                    ...state.config.slideTypes,
                    [type]: {
                      ...state.config.slideTypes[type],
                      typography: undefined,
                    },
                  },
                },
              };
            }
          }),

        // Selection
        setSelectedSlideType: (type) => set({ selectedSlideType: type }),
        setSelectedLayout: (id) => set({ selectedLayout: id }),

        // Layouts
        addCustomLayout: (layout) =>
          set((state) => ({
            config: {
              ...state.config,
              customLayouts: [...state.config.customLayouts, layout],
            },
          })),

        updateCustomLayout: (id, layout) =>
          set((state) => ({
            config: {
              ...state.config,
              customLayouts: state.config.customLayouts.map((l) =>
                l.id === id ? { ...l, ...layout } : l,
              ),
            },
          })),

        deleteCustomLayout: (id) =>
          set((state) => ({
            config: {
              ...state.config,
              customLayouts: state.config.customLayouts.filter(
                (l) => l.id !== id,
              ),
            },
          })),

        // Assets
        addAsset: (asset) =>
          set((state) => ({
            config: {
              ...state.config,
              assets: {
                ...state.config.assets,
                assets: [...state.config.assets.assets, asset],
              },
            },
          })),

        deleteAsset: (id) =>
          set((state) => ({
            config: {
              ...state.config,
              assets: {
                ...state.config.assets,
                assets: state.config.assets.assets.filter((a) => a.id !== id),
              },
            },
          })),

        setAssetBasePath: (path) =>
          set((state) => ({
            config: {
              ...state.config,
              assets: {
                ...state.config.assets,
                basePath: path,
              },
            },
          })),

        // Variants
        addVariant: (variant) =>
          set((state) => {
            const updated = {
              ...state.config,
              variants: [...state.config.variants, variant],
            };
            return {
              config: updated,
              themes: {
                ...state.themes,
                [state.activeThemeName]: updated,
              },
            };
          }),

        updateVariant: (name, overrides) =>
          set((state) => {
            const updated = {
              ...state.config,
              variants: state.config.variants.map((v) =>
                v.name === name
                  ? { ...v, overrides: { ...v.overrides, ...overrides } }
                  : v,
              ),
            };
            return {
              config: updated,
              themes: {
                ...state.themes,
                [state.activeThemeName]: updated,
              },
            };
          }),

        deleteVariant: (name) =>
          set((state) => {
            const updated = {
              ...state.config,
              variants: state.config.variants.filter((v) => v.name !== name),
            };
            return {
              config: updated,
              themes: {
                ...state.themes,
                [state.activeThemeName]: updated,
              },
            };
          }),

        // Computed
        getResolvedSlideStyles: (type) => {
          const { config } = get();
          const global = config.global;
          const slide = config.slideTypes[type];

          return {
            backgroundColor: slide.backgroundColor ?? global.backgroundColor,
            textColor: slide.textColor ?? global.textColor,
            headingColor: slide.headingColor ?? global.headingColor,
            headingBackgroundColor:
              slide.headingBackgroundColor ?? global.headingBackgroundColor,
            fontFamily: slide.fontFamily ?? global.fontFamily,
            fontSize: slide.fontSize ?? global.fontSize,
            lineHeight: slide.lineHeight ?? global.lineHeight,
            linkColor: slide.linkColor ?? global.linkColor,
            linkHoverColor: slide.linkHoverColor ?? global.linkHoverColor,
            contentPadding: slide.contentPadding ?? global.contentPadding,
            elementSpacing: slide.elementSpacing ?? global.elementSpacing,
            backgroundImage:
              slide.backgroundImage === null
                ? undefined
                : (slide.backgroundImage ?? global.backgroundImage),
            typography: mergeTypography(global.typography, slide.typography),
          };
        },

        isPropertyOverridden: (type, property) => {
          const { config } = get();
          const slide = config.slideTypes[type];
          const nonInheritable = [
            "type",
            "enabled",
            "contentAlignment",
            "contentJustify",
            "textAlign",
            "specialConfig",
          ];
          if (nonInheritable.includes(property as string)) return false;
          return slide[property] !== undefined;
        },

        getOverriddenProperties: (type) => {
          const { config } = get();
          const slide = config.slideTypes[type];
          const inheritable: (keyof SlideTypeConfig)[] = [
            "backgroundColor",
            "textColor",
            "headingColor",
            "headingBackgroundColor",
            "fontFamily",
            "fontSize",
            "lineHeight",
            "linkColor",
            "linkHoverColor",
            "contentPadding",
            "elementSpacing",
            "backgroundImage",
            "typography",
          ];
          return inheritable.filter((prop) => slide[prop] !== undefined);
        },

        // Import/Export
        importConfig: (newConfig) => {
          set((state) => ({
            config: newConfig,
            themes: {
              ...state.themes,
              [state.activeThemeName]: newConfig,
            },
          }));
        },

        resetToDefault: () => {
          const defaultConfig = createDefaultThemeConfig();
          set({
            config: defaultConfig,
            themes: {
              default: defaultConfig,
            },
            activeThemeName: "default",
            selectedSlideType: "default",
            selectedLayout: null,
          });
        },
      };
    },
    {
      name: "demo-time-theme-creator",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        themes: state.themes,
        activeThemeName: state.activeThemeName,
        config: state.config,
        selectedSlideType: state.selectedSlideType,
      }),
    },
  ),
);
