import { useThemeStore } from '../../store/themeStore';
import { GlobalSettingsPanel } from '../panels/GlobalSettingsPanel';
import { SlideTypePanel } from '../panels/SlideTypePanel';
import { LayoutBuilderPanel } from '../panels/LayoutBuilderPanel';
import { AssetManagerPanel } from '../panels/AssetManagerPanel';
import { ThemeManagerPanel } from '../panels/ThemeManagerPanel';
import { CustomCSSPanel } from '../panels/CustomCSSPanel';

type SidebarSection = 'themes' | 'theme' | 'slides' | 'assets' | 'layouts' | 'customcss';

interface PropertiesPanelProps {
  activeSection: SidebarSection;
}

export function PropertiesPanel({ activeSection }: PropertiesPanelProps) {
  const { selectedSlideType } = useThemeStore();

  const renderPanel = () => {
    switch (activeSection) {
      case 'themes':
        return <ThemeManagerPanel />;

      case 'slides':
        if (selectedSlideType) {
          return <SlideTypePanel slideType={selectedSlideType} />;
        }
        return <GlobalSettingsPanel />;

      case 'theme':
        return <GlobalSettingsPanel />;

      case 'assets':
        return <AssetManagerPanel />;

      case 'layouts':
        return <LayoutBuilderPanel />;

      case 'customcss':
        return <CustomCSSPanel />;

      default:
        return <ThemeManagerPanel />;
    }
  };

  return (
    <div className="w-96 border-l border-border bg-card h-full overflow-hidden">
      {renderPanel()}
    </div>
  );
}
