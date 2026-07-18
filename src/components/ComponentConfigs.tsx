import React from 'react';
import { AccordionConfig, ModalConfig, TabsConfig, ThemeType } from '../types';
import { Palette, Layers, Eye, ShieldAlert, Sliders } from 'lucide-react';

interface ComponentConfigsProps {
  theme: ThemeType;
  setTheme: (t: ThemeType) => void;
  accordionConfig: AccordionConfig;
  setAccordionConfig: React.Dispatch<React.SetStateAction<AccordionConfig>>;
  modalConfig: ModalConfig;
  setModalConfig: React.Dispatch<React.SetStateAction<ModalConfig>>;
  tabsConfig: TabsConfig;
  setTabsConfig: React.Dispatch<React.SetStateAction<TabsConfig>>;
  activeComponent: 'accordion' | 'modal' | 'tabs';
}

export default function ComponentConfigs({
  theme,
  setTheme,
  accordionConfig,
  setAccordionConfig,
  modalConfig,
  setModalConfig,
  tabsConfig,
  setTabsConfig,
  activeComponent,
}: ComponentConfigsProps) {

  const themes: { id: ThemeType; name: string; colorClass: string }[] = [
    { id: 'indigo', name: 'Indigo Modern', colorClass: 'bg-indigo-600' },
    { id: 'emerald', name: 'Emerald Forest', colorClass: 'bg-emerald-600' },
    { id: 'amber', name: 'Warm Amber', colorClass: 'bg-amber-600' },
    { id: 'crimson', name: 'Crimson Slate', colorClass: 'bg-red-600' },
    { id: 'slate', name: 'Developer Charcoal', colorClass: 'bg-slate-700' },
  ];

  return (
    <div className="space-y-6">
      {/* Theme Selector Section */}
      <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
        <h3 className="font-bold text-slate-800 text-sm flex items-center gap-2 mb-3.5">
          <Palette className="w-4.5 h-4.5 text-indigo-600" />
          <span>Visual Theme Color</span>
        </h3>
        <div className="grid grid-cols-5 gap-2">
          {themes.map(t => (
            <button
              key={t.id}
              onClick={() => setTheme(t.id)}
              className={`flex flex-col items-center p-2 rounded-lg border text-center transition-all cursor-pointer ${
                theme === t.id
                  ? 'border-indigo-600 bg-indigo-50/30'
                  : 'border-slate-200 bg-white hover:bg-slate-50'
              }`}
              title={t.name}
              id={`theme-btn-${t.id}`}
            >
              <span className={`w-5 h-5 rounded-full ${t.colorClass} shadow-inner`}></span>
              <span className="text-[10px] font-semibold text-slate-500 mt-1 capitalize">{t.id}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Component Specific Config Panels */}
      <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
        <h3 className="font-bold text-slate-800 text-sm flex items-center gap-2 mb-4">
          <Sliders className="w-4.5 h-4.5 text-indigo-600" />
          <span>Interactive Configurations</span>
        </h3>

        {/* ACCORDION CONTROL PANEL */}
        {activeComponent === 'accordion' && (
          <div className="space-y-4">
            {/* Multi Expand Toggle */}
            <div className="flex items-center justify-between p-2 hover:bg-slate-50 rounded-lg">
              <div>
                <label className="text-xs font-bold text-slate-700 block">Multi-Expand Mode</label>
                <span className="text-[10px] text-slate-400">Expand multiple items simultaneously</span>
              </div>
              <input
                type="checkbox"
                checked={accordionConfig.multiExpand}
                onChange={e => setAccordionConfig(prev => ({ ...prev, multiExpand: e.target.checked }))}
                className="text-indigo-600 focus:ring-indigo-500 rounded border-slate-300 w-4.5 h-4.5"
                id="accordion-config-multi"
              />
            </div>

            {/* Has Border Toggle */}
            <div className="flex items-center justify-between p-2 hover:bg-slate-50 rounded-lg">
              <div>
                <label className="text-xs font-bold text-slate-700 block">Item Border Outline</label>
                <span className="text-[10px] text-slate-400">Outline blocks with clean outer borders</span>
              </div>
              <input
                type="checkbox"
                checked={accordionConfig.hasBorder}
                onChange={e => setAccordionConfig(prev => ({ ...prev, hasBorder: e.target.checked }))}
                className="text-indigo-600 focus:ring-indigo-500 rounded border-slate-300 w-4.5 h-4.5"
                id="accordion-config-border"
              />
            </div>

            {/* Chevron Placement */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700 block">Indicator Icon Position</label>
              <select
                value={accordionConfig.chevronPosition}
                onChange={e => setAccordionConfig(prev => ({ ...prev, chevronPosition: e.target.value as 'left' | 'right' }))}
                className="w-full text-xs rounded-lg border-slate-200 bg-white p-2 text-slate-700 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                id="accordion-config-chevron"
              >
                <option value="right">Right Aligned (Standard)</option>
                <option value="left">Left Aligned</option>
              </select>
            </div>

            {/* Rounded Corner Types */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700 block">Rounded Corners Style</label>
              <select
                value={accordionConfig.roundedCorners}
                onChange={e => setAccordionConfig(prev => ({ ...prev, roundedCorners: e.target.value as 'none' | 'md' | 'lg' | 'full' }))}
                className="w-full text-xs rounded-lg border-slate-200 bg-white p-2 text-slate-700 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                id="accordion-config-corners"
              >
                <option value="none">None (Sharp Edges)</option>
                <option value="md">Medium (6px)</option>
                <option value="lg">Large (12px)</option>
                <option value="full">Pill-shaped (24px)</option>
              </select>
            </div>

            {/* Item Spacing Style */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700 block">Spacing Between Items</label>
              <select
                value={accordionConfig.itemSpacing}
                onChange={e => setAccordionConfig(prev => ({ ...prev, itemSpacing: e.target.value as 'none' | 'sm' | 'md' }))}
                className="w-full text-xs rounded-lg border-slate-200 bg-white p-2 text-slate-700 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                id="accordion-config-spacing"
              >
                <option value="none">None (Combined Block)</option>
                <option value="sm">Small Spacing (8px)</option>
                <option value="md">Large Spacing (16px)</option>
              </select>
            </div>

            {/* Animation speed */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700 block">Transition Duration</label>
              <select
                value={accordionConfig.transitionDuration}
                onChange={e => setAccordionConfig(prev => ({ ...prev, transitionDuration: parseInt(e.target.value) }))}
                className="w-full text-xs rounded-lg border-slate-200 bg-white p-2 text-slate-700 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                id="accordion-config-duration"
              >
                <option value="150">Fast (150ms)</option>
                <option value="300">Normal (300ms)</option>
                <option value="500">Slow (500ms)</option>
              </select>
            </div>
          </div>
        )}

        {/* MODAL CONTROL PANEL */}
        {activeComponent === 'modal' && (
          <div className="space-y-4">
            {/* Backdrop Closure Toggle */}
            <div className="flex items-center justify-between p-2 hover:bg-slate-50 rounded-lg">
              <div>
                <label className="text-xs font-bold text-slate-700 block">Dismiss on Backdrop Click</label>
                <span className="text-[10px] text-slate-400">Close modal when clicking background overlay</span>
              </div>
              <input
                type="checkbox"
                checked={modalConfig.closeOnBackdrop}
                onChange={e => setModalConfig(prev => ({ ...prev, closeOnBackdrop: e.target.checked }))}
                className="text-indigo-600 focus:ring-indigo-500 rounded border-slate-300 w-4.5 h-4.5"
                id="modal-config-backdrop"
              />
            </div>

            {/* Escape Closure Toggle */}
            <div className="flex items-center justify-between p-2 hover:bg-slate-50 rounded-lg">
              <div>
                <label className="text-xs font-bold text-slate-700 block">Dismiss on Escape Key</label>
                <span className="text-[10px] text-slate-400">Close modal when pressing ESC key</span>
              </div>
              <input
                type="checkbox"
                checked={modalConfig.closeOnEscape}
                onChange={e => setModalConfig(prev => ({ ...prev, closeOnEscape: e.target.checked }))}
                className="text-indigo-600 focus:ring-indigo-500 rounded border-slate-300 w-4.5 h-4.5"
                id="modal-config-escape"
              />
            </div>

            {/* Scroll lock on body */}
            <div className="flex items-center justify-between p-2 hover:bg-slate-50 rounded-lg">
              <div>
                <label className="text-xs font-bold text-slate-700 block">Body Scroll Lock</label>
                <span className="text-[10px] text-slate-400">Disable document scroll when modal is active</span>
              </div>
              <input
                type="checkbox"
                checked={modalConfig.hasScrollLock}
                onChange={e => setModalConfig(prev => ({ ...prev, hasScrollLock: e.target.checked }))}
                className="text-indigo-600 focus:ring-indigo-500 rounded border-slate-300 w-4.5 h-4.5"
                id="modal-config-scroll"
              />
            </div>

            {/* Size Choice */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700 block">Modal Card Sizing</label>
              <select
                value={modalConfig.size}
                onChange={e => setModalConfig(prev => ({ ...prev, size: e.target.value as 'sm' | 'md' | 'lg' }))}
                className="w-full text-xs rounded-lg border-slate-200 bg-white p-2 text-slate-700 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                id="modal-config-size"
              >
                <option value="sm">Small Profile (400px max)</option>
                <option value="md">Medium Detail (560px max)</option>
                <option value="lg">Large Canvas (800px max)</option>
              </select>
            </div>

            {/* Position Choice */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700 block">Modal Alignment Position</label>
              <select
                value={modalConfig.position}
                onChange={e => setModalConfig(prev => ({ ...prev, position: e.target.value as 'center' | 'top' | 'right-drawer' }))}
                className="w-full text-xs rounded-lg border-slate-200 bg-white p-2 text-slate-700 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                id="modal-config-position"
              >
                <option value="center">Screen Centered (Standard Modal)</option>
                <option value="top">Top Anchored (Command Menu style)</option>
                <option value="right-drawer">Right Side-Drawer (Side panel drawer)</option>
              </select>
            </div>

            {/* Backdrop Blur effect */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700 block">Backdrop Blur Strength</label>
              <select
                value={modalConfig.backdropBlur}
                onChange={e => setModalConfig(prev => ({ ...prev, backdropBlur: e.target.value as 'none' | 'sm' | 'md' | 'lg' }))}
                className="w-full text-xs rounded-lg border-slate-200 bg-white p-2 text-slate-700 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                id="modal-config-blur"
              >
                <option value="none">No Blur (Opaque Tint)</option>
                <option value="sm">Subtle Blur (4px)</option>
                <option value="md">Balanced Blur (8px)</option>
                <option value="lg">Intense Glassmorphism (16px)</option>
              </select>
            </div>

            {/* Animation speeds */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700 block">Transition Entry Speed</label>
              <select
                value={modalConfig.animateSpeed}
                onChange={e => setModalConfig(prev => ({ ...prev, animateSpeed: e.target.value as 'fast' | 'normal' | 'slow' }))}
                className="w-full text-xs rounded-lg border-slate-200 bg-white p-2 text-slate-700 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                id="modal-config-speed"
              >
                <option value="fast">Snappy (150ms)</option>
                <option value="normal">Balanced (300ms)</option>
                <option value="slow">Dramatic (500ms)</option>
              </select>
            </div>
          </div>
        )}

        {/* TABS CONTROL PANEL */}
        {activeComponent === 'tabs' && (
          <div className="space-y-4">
            {/* Trigger actions */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700 block">Tab Switch Trigger Mode</label>
              <select
                value={tabsConfig.triggerOn}
                onChange={e => setTabsConfig(prev => ({ ...prev, triggerOn: e.target.value as 'click' | 'hover' }))}
                className="w-full text-xs rounded-lg border-slate-200 bg-white p-2 text-slate-700 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                id="tabs-config-trigger"
              >
                <option value="click">On Click (W3C Standard)</option>
                <option value="hover">On Mouse Hover (Instant Switch)</option>
              </select>
            </div>

            {/* Orientation choice */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700 block">Tab System Layout Orientation</label>
              <select
                value={tabsConfig.orientation}
                onChange={e => setTabsConfig(prev => ({ ...prev, orientation: e.target.value as 'horizontal' | 'vertical' }))}
                className="w-full text-xs rounded-lg border-slate-200 bg-white p-2 text-slate-700 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                id="tabs-config-orientation"
              >
                <option value="horizontal">Horizontal Row Layout</option>
                <option value="vertical">Vertical Sidebar Layout</option>
              </select>
            </div>

            {/* Style Choices */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700 block">Tab Selector Design Style</label>
              <select
                value={tabsConfig.style}
                onChange={e => setTabsConfig(prev => ({ ...prev, style: e.target.value as 'underline' | 'pills' | 'card' }))}
                className="w-full text-xs rounded-lg border-slate-200 bg-white p-2 text-slate-700 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                id="tabs-config-style"
              >
                <option value="underline">Minimal Sliding Underline</option>
                <option value="pills">Pills Box Styling</option>
                <option value="card">Folder Tabs Card Styling</option>
              </select>
            </div>

            {/* Alignment (Horizontal only) */}
            {tabsConfig.orientation === 'horizontal' && (
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 block">Horizontal Alignment</label>
                <select
                  value={tabsConfig.alignment}
                  onChange={e => setTabsConfig(prev => ({ ...prev, alignment: e.target.value as 'start' | 'center' | 'end' }))}
                  className="w-full text-xs rounded-lg border-slate-200 bg-white p-2 text-slate-700 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                  id="tabs-config-alignment"
                >
                  <option value="start">Align Left (Start)</option>
                  <option value="center">Align Centered</option>
                  <option value="end">Align Right (End)</option>
                </select>
              </div>
            )}

            {/* Transition effects */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700 block">Panel Entry Animation</label>
              <select
                value={tabsConfig.animation}
                onChange={e => setTabsConfig(prev => ({ ...prev, animation: e.target.value as 'fade' | 'slide' | 'none' }))}
                className="w-full text-xs rounded-lg border-slate-200 bg-white p-2 text-slate-700 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                id="tabs-config-animation"
              >
                <option value="fade">Subtle Dissolve (Opacity Fade)</option>
                <option value="slide">Dynamic Slide Up (Translation + Fade)</option>
                <option value="none">No Transition (Instant Swap)</option>
              </select>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
