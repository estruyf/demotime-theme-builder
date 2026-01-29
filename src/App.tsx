import { useState } from 'react';
import { Header, Sidebar, Canvas, PropertiesPanel } from './components/layout';

type SidebarSection = 'themes' | 'theme' | 'slides' | 'assets' | 'layouts' | 'customcss';

function App() {
  const [activeSection, setActiveSection] = useState<SidebarSection>('themes');
  const [showCode, setShowCode] = useState(false);

  return (
    <div className="h-screen flex flex-col overflow-hidden">
      <Header onShowCode={() => setShowCode(!showCode)} showingCode={showCode} />

      <div className="flex-1 flex overflow-hidden">
        <Sidebar
          activeSection={activeSection}
          onSectionChange={setActiveSection}
        />

        <Canvas showCode={showCode} />

        <PropertiesPanel activeSection={activeSection} />
      </div>
    </div>
  );
}

export default App;
