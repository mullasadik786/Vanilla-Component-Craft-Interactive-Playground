import React, { useState, useEffect } from 'react';
import { ComponentType } from '../types';
import { Key, Eye, CheckCircle2, ShieldCheck, AlertCircle } from 'lucide-react';

interface AccessibilityGuideProps {
  type: ComponentType;
}

export default function AccessibilityGuide({ type }: AccessibilityGuideProps) {
  // Simple interactive checkboxes so users can check off testing items as they play
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});

  useEffect(() => {
    // Reset checks on component swap
    setCheckedItems({});
  }, [type]);

  const handleToggleCheck = (key: string) => {
    setCheckedItems(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const renderAccordionSpecs = () => {
    const tests = [
      { id: 'acc-1', text: 'Press TAB: Moves keyboard focus onto each accordion header trigger button.' },
      { id: 'acc-2', text: 'Press ENTER or SPACE: Toggles expanding or collapsing the focused panel.' },
      { id: 'acc-3', text: 'Press DOWN ARROW: Shifts browser focus smoothly onto the NEXT header.' },
      { id: 'acc-4', text: 'Press UP ARROW: Shifts focus back onto the PREVIOUS header.' },
      { id: 'acc-5', text: 'Press HOME: Immediately shifts focus to the first accordion header trigger.' },
      { id: 'acc-6', text: 'Press END: Immediately shifts focus to the last accordion header trigger.' }
    ];

    return (
      <div className="space-y-4">
        {/* ARIA Description */}
        <div className="bg-emerald-50 border border-emerald-100 rounded-xl p-4 text-emerald-800">
          <h4 className="flex items-center gap-1.5 font-bold text-sm text-emerald-900 mb-2">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            WAI-ARIA Attributes Implemented
          </h4>
          <ul className="space-y-1.5 text-xs text-emerald-700 list-disc list-inside">
            <li><code className="bg-emerald-100 px-1 py-0.5 rounded font-mono text-emerald-900">aria-expanded="true|false"</code> tracks state of each panel.</li>
            <li><code className="bg-emerald-100 px-1 py-0.5 rounded font-mono text-emerald-900">aria-controls="panel-id"</code> associates trigger with target panel content.</li>
            <li><code className="bg-emerald-100 px-1 py-0.5 rounded font-mono text-emerald-900">role="region"</code> identifies panels as landmark regions.</li>
            <li><code className="bg-emerald-100 px-1 py-0.5 rounded font-mono text-emerald-900">aria-labelledby="header-id"</code> names panel region with its header title.</li>
          </ul>
        </div>

        {/* Keyboard checklist */}
        <div>
          <h4 className="flex items-center gap-1.5 font-bold text-sm text-slate-800 mb-3">
            <Key className="w-4 h-4 text-amber-500" />
            Keyboard Navigation Audit Guide
          </h4>
          <p className="text-xs text-slate-500 mb-3">
            Test the sandbox directly! Click into the preview pane, use your keyboard, and check off verified actions:
          </p>
          <div className="space-y-2">
            {tests.map(test => (
              <label 
                key={test.id} 
                className="flex items-start gap-2.5 p-2.5 hover:bg-slate-50 border border-slate-100 rounded-lg cursor-pointer transition-colors text-xs text-slate-600"
              >
                <input 
                  type="checkbox" 
                  checked={!!checkedItems[test.id]} 
                  onChange={() => handleToggleCheck(test.id)}
                  className="mt-0.5 text-indigo-600 focus:ring-indigo-500 rounded border-slate-300"
                />
                <span className={checkedItems[test.id] ? 'line-through text-slate-400' : ''}>
                  {test.text}
                </span>
              </label>
            ))}
          </div>
        </div>
      </div>
    );
  };

  const renderModalSpecs = () => {
    const tests = [
      { id: 'mod-1', text: 'TAB onto trigger button and press ENTER/SPACE: Modal pops up and auto-focuses onto confirmation/close element.' },
      { id: 'mod-2', text: 'Press TAB multiple times: Focus cycles strictly inside the dialog frame without bleeding onto elements in background.' },
      { id: 'mod-3', text: 'Press SHIFT+TAB: Focus cycles backward inside modal, looping correctly from first back to last.' },
      { id: 'mod-4', text: 'Press ESCAPE: Closes modal instantly and returns focus exactly onto the launcher trigger.' },
      { id: 'mod-5', text: 'Click Backdrop overlay: Easily closes modal unless custom configured to be persistent.' }
    ];

    return (
      <div className="space-y-4">
        {/* ARIA Description */}
        <div className="bg-emerald-50 border border-emerald-100 rounded-xl p-4 text-emerald-800">
          <h4 className="flex items-center gap-1.5 font-bold text-sm text-emerald-900 mb-2">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            WAI-ARIA Attributes Implemented
          </h4>
          <ul className="space-y-1.5 text-xs text-emerald-700 list-disc list-inside">
            <li><code className="bg-emerald-100 px-1 py-0.5 rounded font-mono text-emerald-900">role="dialog"</code> tells the browser this window handles specialized content.</li>
            <li><code className="bg-emerald-100 px-1 py-0.5 rounded font-mono text-emerald-900">aria-modal="true"</code> stops modern screen readers from inspecting parent layouts.</li>
            <li><code className="bg-emerald-100 px-1 py-0.5 rounded font-mono text-emerald-900">aria-labelledby="modalTitle"</code> narrates the dialog title on entrance.</li>
            <li><code className="bg-emerald-100 px-1 py-0.5 rounded font-mono text-emerald-900">aria-describedby="modalDescription"</code> narrates the body contents automatically.</li>
            <li><code className="bg-emerald-100 px-1 py-0.5 rounded font-mono text-emerald-900">aria-hidden="true|false"</code> hides background contents cleanly.</li>
          </ul>
        </div>

        {/* Keyboard checklist */}
        <div>
          <h4 className="flex items-center gap-1.5 font-bold text-sm text-slate-800 mb-3">
            <Key className="w-4 h-4 text-amber-500" />
            Keyboard Focus Trap Audit Guide
          </h4>
          <p className="text-xs text-slate-500 mb-3">
            Click into the live iframe sandbox, open the modal, and verify the WCAG focus lock:
          </p>
          <div className="space-y-2">
            {tests.map(test => (
              <label 
                key={test.id} 
                className="flex items-start gap-2.5 p-2.5 hover:bg-slate-50 border border-slate-100 rounded-lg cursor-pointer transition-colors text-xs text-slate-600"
              >
                <input 
                  type="checkbox" 
                  checked={!!checkedItems[test.id]} 
                  onChange={() => handleToggleCheck(test.id)}
                  className="mt-0.5 text-indigo-600 focus:ring-indigo-500 rounded border-slate-300"
                />
                <span className={checkedItems[test.id] ? 'line-through text-slate-400' : ''}>
                  {test.text}
                </span>
              </label>
            ))}
          </div>
        </div>
      </div>
    );
  };

  const renderTabsSpecs = () => {
    const tests = [
      { id: 'tab-1', text: 'TAB into the tablist: Navigates cleanly into the active tab index.' },
      { id: 'tab-2', text: 'Press RIGHT ARROW (or DOWN ARROW): Cycles active selection & focus onto next tab trigger, updating the panels.' },
      { id: 'tab-3', text: 'Press LEFT ARROW (or UP ARROW): Cycles selection & focus onto previous tab trigger.' },
      { id: 'tab-4', text: 'Press HOME: Jumps immediately onto the first category tab.' },
      { id: 'tab-5', text: 'Press END: Jumps immediately onto the last category tab.' },
      { id: 'tab-6', text: 'Press TAB inside active tab: Moves focus straight to the active tab panel block, ready to inspect content.' }
    ];

    return (
      <div className="space-y-4">
        {/* ARIA Description */}
        <div className="bg-emerald-50 border border-emerald-100 rounded-xl p-4 text-emerald-800">
          <h4 className="flex items-center gap-1.5 font-bold text-sm text-emerald-900 mb-2">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            WAI-ARIA Attributes Implemented
          </h4>
          <ul className="space-y-1.5 text-xs text-emerald-700 list-disc list-inside">
            <li><code className="bg-emerald-100 px-1 py-0.5 rounded font-mono text-emerald-900">role="tablist"</code> defines the element containing tab controls.</li>
            <li><code className="bg-emerald-100 px-1 py-0.5 rounded font-mono text-emerald-900">role="tab"</code> identifies individual selection toggles.</li>
            <li><code className="bg-emerald-100 px-1 py-0.5 rounded font-mono text-emerald-900">aria-selected="true|false"</code> reflects currently visible state.</li>
            <li><code className="bg-emerald-100 px-1 py-0.5 rounded font-mono text-emerald-900">aria-controls="panel-id"</code> maps active tab button to its target panel frame.</li>
            <li><code className="bg-emerald-100 px-1 py-0.5 rounded font-mono text-emerald-900">role="tabpanel"</code> marks content panels.</li>
            <li><code className="bg-emerald-100 px-1 py-0.5 rounded font-mono text-emerald-900">aria-labelledby="tab-id"</code> describes the panel label with the tab heading.</li>
            <li><code className="bg-emerald-100 px-1 py-0.5 rounded font-mono text-emerald-900">tabindex="0" or "-1"</code> dynamically manages focus order. Only the active tab is tab-reachable!</li>
          </ul>
        </div>

        {/* Keyboard checklist */}
        <div>
          <h4 className="flex items-center gap-1.5 font-bold text-sm text-slate-800 mb-3">
            <Key className="w-4 h-4 text-amber-500" />
            Keyboard Selection Audit Guide
          </h4>
          <p className="text-xs text-slate-500 mb-3">
            Test on the sandbox using arrow-activation! Check verified actions off your audit list:
          </p>
          <div className="space-y-2">
            {tests.map(test => (
              <label 
                key={test.id} 
                className="flex items-start gap-2.5 p-2.5 hover:bg-slate-50 border border-slate-100 rounded-lg cursor-pointer transition-colors text-xs text-slate-600"
              >
                <input 
                  type="checkbox" 
                  checked={!!checkedItems[test.id]} 
                  onChange={() => handleToggleCheck(test.id)}
                  className="mt-0.5 text-indigo-600 focus:ring-indigo-500 rounded border-slate-300"
                />
                <span className={checkedItems[test.id] ? 'line-through text-slate-400' : ''}>
                  {test.text}
                </span>
              </label>
            ))}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
      <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-4">
        <div>
          <h3 className="font-bold text-slate-800 text-base flex items-center gap-2">
            <Eye className="w-5 h-5 text-indigo-600" />
            <span>Accessibility & Usability Auditor</span>
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Details of full WCAG 2.1 Level AA specs achieved by this vanilla component.
          </p>
        </div>
        <div className="flex items-center gap-1 bg-indigo-50 border border-indigo-100 px-2.5 py-1 rounded-full text-indigo-700 text-[10px] font-bold font-mono tracking-wide uppercase select-none">
          <CheckCircle2 className="w-3.5 h-3.5" />
          <span>Passed AA</span>
        </div>
      </div>

      {type === 'accordion' && renderAccordionSpecs()}
      {type === 'modal' && renderModalSpecs()}
      {type === 'tabs' && renderTabsSpecs()}

      {/* Footer warning */}
      <div className="mt-5 pt-4 border-t border-slate-100 flex items-start gap-2 text-[11px] text-slate-500 bg-slate-50/50 p-3 rounded-lg">
        <AlertCircle className="w-4 h-4 text-sky-500 flex-shrink-0 mt-0.5" />
        <span>
          <strong>W3C Recommendation Note:</strong> Always pair HTML ARIA structures with active focus management inside JavaScript (such as returning modal focus on close or tracking indexes) to offer seamless screen reader experiences.
        </span>
      </div>
    </div>
  );
}
