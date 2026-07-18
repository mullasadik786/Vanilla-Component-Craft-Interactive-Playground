import React, { useEffect, useRef, useState } from 'react';
import { RotateCw, ExternalLink, Sparkles } from 'lucide-react';

interface SandboxIframeProps {
  html: string;
  css: string;
  js: string;
  keyTrigger: string;
}

export default function SandboxIframe({ html, css, js, keyTrigger }: SandboxIframeProps) {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [iframeId, setIframeId] = useState(0);

  // Combine files into a single inline self-contained HTML document
  const getCombinedSource = () => {
    let combined = html;
    
    // Inject CSS
    if (combined.includes('<link rel="stylesheet" href="style.css">')) {
      combined = combined.replace(
        '<link rel="stylesheet" href="style.css">',
        `<style>${css}</style>`
      );
    } else {
      combined = combined.replace('</head>', `<style>${css}</style></head>`);
    }

    // Inject JS
    if (combined.includes('<script src="script.js"></script>')) {
      combined = combined.replace(
        '<script src="script.js"></script>',
        `<script>${js}</script>`
      );
    } else {
      combined = combined.replace('</body>', `<script>${js}</script></body>`);
    }

    return combined;
  };

  const handleReset = () => {
    setIframeId(prev => prev + 1);
  };

  const handleOpenNewTab = () => {
    const combined = getCombinedSource();
    const blob = new Blob([combined], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    window.open(url, '_blank');
  };

  const combinedSrc = getCombinedSource();

  return (
    <div id="sandbox-preview" className="flex flex-col h-full bg-slate-100/50 border border-slate-200 rounded-xl overflow-hidden shadow-sm">
      {/* Sandbox Header */}
      <div className="flex items-center justify-between px-4 py-3 bg-white border-b border-slate-200">
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            <span className="w-3 h-3 rounded-full bg-rose-400"></span>
            <span className="w-3 h-3 rounded-full bg-amber-400"></span>
            <span className="w-3 h-3 rounded-full bg-emerald-400"></span>
          </div>
          <span className="ml-2 text-xs font-semibold text-slate-500 font-mono tracking-wider bg-slate-100 px-2 py-0.5 rounded">
            SANDBOX PREVIEW
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleReset}
            className="flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-lg transition-colors cursor-pointer"
            title="Reboot Sandbox Instance"
            id="reboot-sandbox-btn"
          >
            <RotateCw className="w-3.5 h-3.5" />
            <span>Reset State</span>
          </button>
          
          <button
            onClick={handleOpenNewTab}
            className="flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-lg transition-colors cursor-pointer"
            title="Open in Isolated Window"
            id="open-isolated-btn"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>Open Tab</span>
          </button>
        </div>
      </div>

      {/* Sandbox Workspace */}
      <div className="flex-grow bg-slate-100 p-6 relative flex items-center justify-center min-h-[380px]">
        <div className="w-full h-full bg-transparent rounded-lg overflow-hidden flex flex-col">
          <iframe
            key={`${iframeId}-${keyTrigger}`}
            ref={iframeRef}
            srcDoc={combinedSrc}
            sandbox="allow-scripts allow-modals allow-popups allow-forms allow-same-origin"
            className="w-full h-full bg-[#f8fafc] border-0 rounded-lg flex-grow shadow-md transition-shadow duration-300 hover:shadow-lg"
            title="Vanilla JS Live Playground"
          />
        </div>
        
        {/* Subtle background grid pattern */}
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(#e2e8f0_1.5px,transparent_1.5px)] [background-size:16px_16px] pointer-events-none opacity-60"></div>
      </div>

      {/* Quick Test Prompt */}
      <div className="px-4 py-2 bg-slate-50 border-t border-slate-200 flex items-center gap-2 text-xs text-slate-500">
        <Sparkles className="w-3.5 h-3.5 text-amber-500 flex-shrink-0" />
        <span>This container fully isolates styles & scripts. Open DevTools or click <strong>Reset State</strong> to test key actions again.</span>
      </div>
    </div>
  );
}
