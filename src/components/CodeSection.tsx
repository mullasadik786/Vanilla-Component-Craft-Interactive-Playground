import React, { useState } from 'react';
import { Copy, Check, FileCode, FileText, Code, Settings2, Info } from 'lucide-react';
import { GeneratedCodeBundle } from '../types';

interface CodeSectionProps {
  bundle: GeneratedCodeBundle;
  onEditCode?: (type: 'html' | 'css' | 'js', value: string) => void;
}

export default function CodeSection({ bundle }: CodeSectionProps) {
  const [activeTab, setActiveTab] = useState<'html' | 'css' | 'js' | 'readme'>('html');
  const [copied, setCopied] = useState<boolean>(false);

  const getActiveCode = () => {
    switch (activeTab) {
      case 'html': return bundle.html;
      case 'css': return bundle.css;
      case 'js': return bundle.js;
      case 'readme': return bundle.readme;
    }
  };

  const getLanguageName = () => {
    switch (activeTab) {
      case 'html': return 'HTML';
      case 'css': return 'CSS';
      case 'js': return 'JavaScript';
      case 'readme': return 'Markdown';
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(getActiveCode());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy code: ', err);
    }
  };

  return (
    <div id="code-viewer" className="flex flex-col h-full bg-[#1e293b] text-slate-300 rounded-xl overflow-hidden shadow-xl border border-slate-800">
      {/* Tab bar header */}
      <div className="flex flex-wrap items-center justify-between px-4 py-2 bg-[#0f172a] border-b border-slate-800">
        <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none py-1">
          <button
            onClick={() => setActiveTab('html')}
            className={`flex items-center gap-2 px-3 py-1.5 text-xs font-semibold rounded-md font-mono transition-all cursor-pointer ${
              activeTab === 'html'
                ? 'bg-slate-800 text-amber-400 border border-amber-400/20'
                : 'hover:text-slate-100 hover:bg-slate-900/50'
            }`}
            id="tab-select-html"
          >
            <Code className="w-3.5 h-3.5 text-amber-500" />
            <span>index.html</span>
          </button>
          
          <button
            onClick={() => setActiveTab('css')}
            className={`flex items-center gap-2 px-3 py-1.5 text-xs font-semibold rounded-md font-mono transition-all cursor-pointer ${
              activeTab === 'css'
                ? 'bg-slate-800 text-sky-400 border border-sky-400/20'
                : 'hover:text-slate-100 hover:bg-slate-900/50'
            }`}
            id="tab-select-css"
          >
            <FileCode className="w-3.5 h-3.5 text-sky-400" />
            <span>style.css</span>
          </button>

          <button
            onClick={() => setActiveTab('js')}
            className={`flex items-center gap-2 px-3 py-1.5 text-xs font-semibold rounded-md font-mono transition-all cursor-pointer ${
              activeTab === 'js'
                ? 'bg-slate-800 text-amber-300 border border-amber-300/20'
                : 'hover:text-slate-100 hover:bg-slate-900/50'
            }`}
            id="tab-select-js"
          >
            <FileCode className="w-3.5 h-3.5 text-amber-300" />
            <span>script.js</span>
          </button>

          <button
            onClick={() => setActiveTab('readme')}
            className={`flex items-center gap-2 px-3 py-1.5 text-xs font-semibold rounded-md font-mono transition-all cursor-pointer ${
              activeTab === 'readme'
                ? 'bg-slate-800 text-emerald-400 border border-emerald-400/20'
                : 'hover:text-slate-100 hover:bg-slate-900/50'
            }`}
            id="tab-select-readme"
          >
            <FileText className="w-3.5 h-3.5 text-emerald-400" />
            <span>README.md</span>
          </button>
        </div>

        <button
          onClick={handleCopy}
          className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-slate-800 text-slate-100 hover:bg-slate-700 active:bg-slate-900 border border-slate-700 hover:border-slate-600 rounded-lg transition-all cursor-pointer ml-auto my-1"
          id="copy-code-btn"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-400" />
              <span className="text-emerald-400">Copied!</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" />
              <span>Copy {getLanguageName()}</span>
            </>
          )}
        </button>
      </div>

      {/* Code Viewer Container */}
      <div className="flex-grow overflow-auto p-4 font-mono text-xs leading-relaxed relative bg-[#0f172a] h-[400px]">
        {/* File information bubble */}
        <div className="absolute right-4 top-4 px-2 py-1 rounded bg-slate-800/80 border border-slate-700/50 text-[10px] text-slate-400 pointer-events-none tracking-wider select-none">
          {getLanguageName().toUpperCase()}
        </div>

        <pre className="text-slate-300 overflow-x-auto whitespace-pre font-mono">
          <code>
            {getActiveCode()}
          </code>
        </pre>
      </div>

      {/* Bottom informational bar */}
      <div className="flex items-center gap-2 px-4 py-2 bg-[#090d16] border-t border-slate-900 text-[11px] text-slate-500 font-mono">
        <Info className="w-3.5 h-3.5 text-sky-400" />
        <span>Output represents real clean, standard code with native, dependency-free functionality.</span>
      </div>
    </div>
  );
}
