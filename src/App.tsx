import React, { useState, useEffect } from 'react';
import JSZip from 'jszip';
import { 
  Download, 
  Sparkles, 
  Layout, 
  MessageSquareCode, 
  ListCollapse, 
  HelpCircle, 
  Terminal, 
  Layers, 
  Heart,
  Cpu,
  BookOpen
} from 'lucide-react';
import { generateAccordion, generateModal, generateTabs } from './data/componentTemplates';
import { AccordionConfig, ModalConfig, TabsConfig, ThemeType, GeneratedCodeBundle } from './types';
import SandboxIframe from './components/SandboxIframe';
import CodeSection from './components/CodeSection';
import AccessibilityGuide from './components/AccessibilityGuide';
import ComponentConfigs from './components/ComponentConfigs';

const defaultAccordionConfig: AccordionConfig = {
  multiExpand: false,
  transitionDuration: 300,
  chevronPosition: 'right',
  roundedCorners: 'lg',
  hasBorder: true,
  itemSpacing: 'sm',
};

const defaultModalConfig: ModalConfig = {
  size: 'md',
  backdropBlur: 'md',
  position: 'center',
  closeOnBackdrop: true,
  closeOnEscape: true,
  animateSpeed: 'normal',
  hasScrollLock: true,
};

const defaultTabsConfig: TabsConfig = {
  orientation: 'horizontal',
  style: 'underline',
  alignment: 'start',
  animation: 'slide',
  triggerOn: 'click',
};

export default function App() {
  const [activeComponent, setActiveComponent] = useState<'accordion' | 'modal' | 'tabs'>('accordion');
  const [theme, setTheme] = useState<ThemeType>('indigo');

  // Individual configurations
  const [accordionConfig, setAccordionConfig] = useState<AccordionConfig>(defaultAccordionConfig);
  const [modalConfig, setModalConfig] = useState<ModalConfig>(defaultModalConfig);
  const [tabsConfig, setTabsConfig] = useState<TabsConfig>(defaultTabsConfig);

  // Loading indicator for ZIP generation
  const [isDownloading, setIsDownloading] = useState<boolean>(false);

  // Dynamic file bundle state
  const [bundle, setBundle] = useState<GeneratedCodeBundle>({
    html: '',
    css: '',
    js: '',
    readme: '',
  });

  // Re-generate bundle when configs change
  useEffect(() => {
    let newBundle: GeneratedCodeBundle;
    if (activeComponent === 'accordion') {
      newBundle = generateAccordion(accordionConfig, theme);
    } else if (activeComponent === 'modal') {
      newBundle = generateModal(modalConfig, theme);
    } else {
      newBundle = generateTabs(tabsConfig, theme);
    }
    setBundle(newBundle);
  }, [activeComponent, theme, accordionConfig, modalConfig, tabsConfig]);

  // Handle the ZIP export
  const handleDownloadZip = async () => {
    setIsDownloading(true);
    try {
      const zip = new JSZip();
      
      // Seed files in zip archive
      zip.file('index.html', bundle.html);
      zip.file('style.css', bundle.css);
      zip.file('script.js', bundle.js);
      zip.file('README.md', bundle.readme);

      // Generate the package blob
      const content = await zip.generateAsync({ type: 'blob' });
      
      // Programmatic browser anchor click
      const link = document.createElement('a');
      link.href = URL.createObjectURL(content);
      link.download = `vanilla-${activeComponent}-${theme}.zip`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (error) {
      console.error('Failed to bundle vanilla component ZIP:', error);
    } finally {
      setIsDownloading(false);
    }
  };

  // Human-friendly description helper
  const getComponentSummary = () => {
    switch (activeComponent) {
      case 'accordion':
        return 'Calculates scrollHeight dynamically in JS to transition panel heights without jerkiness or fixed content limits. Includes keydown handlers for WAI-ARIA keyboard navigation.';
      case 'modal':
        return 'Features modern backdrop filters, scroll locking, and strict focus trap cycles conforming fully to standard W3C dialog overlay guidelines.';
      case 'tabs':
        return 'Builds standard tablists and panels using keyboard-activated focus switching, automatic index cycling, and a modern sliding underline style option.';
    }
  };

  const getComponentStats = () => {
    switch (activeComponent) {
      case 'accordion':
        return { accessibility: '100%', size: '1.2kb', nodes: '12' };
      case 'modal':
        return { accessibility: '100%', size: '1.6kb', nodes: '15' };
      case 'tabs':
        return { accessibility: '100%', size: '1.1kb', nodes: '11' };
    }
  };

  const stats = getComponentStats();

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col selection:bg-blue-100 selection:text-blue-900 font-sans">
      
      {/* Top Navigation / Header */}
      <header className="h-16 flex items-center justify-between px-6 sm:px-8 bg-white border-b border-slate-200 sticky top-0 z-50 shrink-0">
        <div className="flex items-center gap-4">
          <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center text-white font-bold tracking-tight shadow-sm">FE</div>
          <div className="h-6 w-px bg-slate-200"></div>
          <div>
            <h1 className="text-sm font-semibold text-slate-500 uppercase tracking-wider">Week 2 Task</h1>
            <p className="text-xs text-slate-400">Developing Interactive UI Components</p>
          </div>
        </div>
        <div className="flex items-center gap-6">
          <div className="text-right hidden sm:block">
            <p className="text-xs font-medium text-slate-700">Candidate: Alex Rivera</p>
            <p className="text-[10px] text-green-600 font-bold uppercase tracking-tighter">Status: Active Dev</p>
          </div>
          <button 
            onClick={handleDownloadZip}
            disabled={isDownloading}
            className={`px-4 py-2 text-xs font-semibold rounded shadow-sm transition-all flex items-center gap-1.5 cursor-pointer hover:scale-[1.01] active:scale-[0.99] ${
              isDownloading
                ? 'bg-slate-300 text-slate-500 cursor-not-allowed'
                : 'bg-slate-900 hover:bg-slate-800 text-white'
            }`}
            id="global-download-zip-btn"
          >
            <Download className={`w-3.5 h-3.5 ${isDownloading ? 'animate-bounce' : ''}`} />
            <span>{isDownloading ? 'Packaging...' : 'Download ZIP'}</span>
          </button>
        </div>
      </header>

      {/* Main Workspace Layout with Sidebar & Content Area */}
      <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">
        
        {/* Left Workspace Sidebar */}
        <aside className="w-full lg:w-80 bg-white border-b lg:border-b-0 lg:border-r border-slate-200 flex flex-col shrink-0 overflow-y-auto">
          {/* Static Requirements list */}
          <div className="p-6 border-b border-slate-100">
            <h2 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Requirements</h2>
            <ul className="space-y-4">
              <li className="flex gap-3">
                <div className="w-5 h-5 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-[10px] font-bold shrink-0">1</div>
                <p className="text-xs text-slate-600 leading-relaxed">Choose an interactive component and outline behavior.</p>
              </li>
              <li className="flex gap-3">
                <div className="w-5 h-5 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-[10px] font-bold shrink-0">2</div>
                <p className="text-xs text-slate-600 leading-relaxed">Develop a clear HTML structure ensuring semantic usage.</p>
              </li>
              <li className="flex gap-3">
                <div className="w-5 h-5 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-[10px] font-bold shrink-0">3</div>
                <p className="text-xs text-slate-600 leading-relaxed">Write the CSS needed to style the component states.</p>
              </li>
              <li className="flex gap-3">
                <div className="w-5 h-5 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-[10px] font-bold shrink-0">4</div>
                <p className="text-xs text-slate-600 leading-relaxed">Use vanilla JavaScript for interactivity and W3C keyboard trap controls.</p>
              </li>
            </ul>
          </div>

          {/* Interactive Configurations component inside Sidebar */}
          <div className="p-6 border-b border-slate-100 bg-slate-50/50">
            <ComponentConfigs
              theme={theme}
              setTheme={setTheme}
              accordionConfig={accordionConfig}
              setAccordionConfig={setAccordionConfig}
              modalConfig={modalConfig}
              setModalConfig={setModalConfig}
              tabsConfig={tabsConfig}
              setTabsConfig={setTabsConfig}
              activeComponent={activeComponent}
            />
          </div>
        </aside>

        {/* Dynamic Workspace Container */}
        <main className="flex-1 overflow-y-auto p-6 sm:p-8 bg-slate-100/60">
          
          {/* Header Actions: Clean Component selectors resembling W3C Tabs */}
          <div className="flex border-b border-slate-200 bg-white rounded-lg p-1.5 shadow-xs mb-6" role="tablist">
            <button
              onClick={() => setActiveComponent('accordion')}
              className={`flex-1 py-3 text-xs font-semibold rounded-md transition-all flex items-center justify-center gap-2 cursor-pointer ${
                activeComponent === 'accordion'
                  ? 'bg-slate-900 text-white shadow-sm'
                  : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50'
              }`}
              id="comp-select-accordion"
            >
              <ListCollapse className="w-4 h-4" />
              <span>Accordion</span>
            </button>
            <button
              onClick={() => setActiveComponent('modal')}
              className={`flex-1 py-3 text-xs font-semibold rounded-md transition-all flex items-center justify-center gap-2 cursor-pointer ${
                activeComponent === 'modal'
                  ? 'bg-slate-900 text-white shadow-sm'
                  : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50'
              }`}
              id="comp-select-modal"
            >
              <MessageSquareCode className="w-4 h-4" />
              <span>Modal Dialog</span>
            </button>
            <button
              onClick={() => setActiveComponent('tabs')}
              className={`flex-1 py-3 text-xs font-semibold rounded-md transition-all flex items-center justify-center gap-2 cursor-pointer ${
                activeComponent === 'tabs'
                  ? 'bg-slate-900 text-white shadow-sm'
                  : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50'
              }`}
              id="comp-select-tabs"
            >
              <Layout className="w-4 h-4" />
              <span>Tabs Switcher</span>
            </button>
          </div>

          {/* Component description alert badge */}
          <div className="bg-white border border-slate-200 rounded-xl px-5 py-4 flex gap-3 shadow-xs mb-6 items-center">
            <div className="p-1.5 bg-blue-50 text-blue-600 rounded-lg shrink-0">
              <Sparkles className="w-4 h-4" />
            </div>
            <div className="flex-1">
              <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wide">
                Active Component Engine
              </h4>
              <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">
                {getComponentSummary()}
              </p>
            </div>
          </div>

          {/* Live Preview Container & Code Output side-by-side */}
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 items-start">
            
            <div className="space-y-6">
              {/* Isolated preview sandbox */}
              <SandboxIframe 
                html={bundle.html}
                css={bundle.css}
                js={bundle.js}
                keyTrigger={`${activeComponent}-${theme}-${JSON.stringify(accordionConfig)}-${JSON.stringify(modalConfig)}-${JSON.stringify(tabsConfig)}`}
              />

              {/* Accessibility guide checklist audit */}
              <AccessibilityGuide type={activeComponent} />
            </div>

            <div className="space-y-6">
              {/* Code viewer panels */}
              <CodeSection bundle={bundle} />

              {/* Component Stats Overlay from Design HTML */}
              <div className="grid grid-cols-3 gap-4">
                <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
                  <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">Accessibility</p>
                  <p className="text-lg font-light text-slate-900">{stats.accessibility} <span className="text-[10px] font-bold text-green-500 uppercase tracking-tighter ml-1">W3C</span></p>
                </div>
                <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
                  <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">Bundle Size</p>
                  <p className="text-lg font-light text-slate-900">{stats.size} <span className="text-[10px] font-bold text-blue-500 uppercase tracking-tighter ml-1">Zip</span></p>
                </div>
                <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
                  <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">DOM Nodes</p>
                  <p className="text-lg font-light text-slate-900">{stats.nodes} <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter ml-1">Active</span></p>
                </div>
              </div>
            </div>

          </div>

        </main>
      </div>

      {/* Global Status Footer */}
      <footer className="h-12 bg-white border-t border-slate-200 px-6 sm:px-8 flex items-center justify-between shrink-0">
        <div className="flex gap-6">
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-ping"></div>
            <span className="text-[10px] text-slate-500 uppercase font-semibold font-mono">Vanilla JS Engine 2.4</span>
          </div>
          <div className="flex items-center gap-2 hidden sm:flex">
            <span className="text-[10px] text-slate-300 uppercase font-semibold font-mono">|</span>
            <span className="text-[10px] text-slate-400 uppercase font-semibold font-mono">Standards: WCAG AA</span>
          </div>
        </div>
        <div className="flex items-center gap-3 text-[10px] text-slate-400 font-mono">
          <span>Candidate Sandbox</span>
          <span className="w-px h-3 bg-slate-200"></span>
          <span>Auto-save enabled</span>
        </div>
      </footer>

    </div>
  );
}
