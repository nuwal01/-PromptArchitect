import React, { useState, useEffect } from 'react';
import { Copy, Check, Rocket, Settings, Terminal, Bot } from 'lucide-react';
import { PromptResponse } from '../types';

interface OutputAreaProps {
  response: PromptResponse | null;
}

const OutputArea: React.FC<OutputAreaProps> = ({ response }) => {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setCopied(false);
  }, [response]);

  if (!response) {
    return (
      <div className="w-full max-w-4xl mx-auto mt-12 text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-slate-900 mb-6 border border-slate-800">
          <Bot className="w-8 h-8 text-slate-600" />
        </div>
        <h3 className="text-xl font-medium text-slate-300 mb-2">Ready to Architect</h3>
        <p className="text-slate-500 max-w-md mx-auto">
          Enter your raw idea above. The AI will detect your intent and transform it into a professional prompt, system instruction, or technical spec.
        </p>
      </div>
    );
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(response.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const getIcon = () => {
    switch (response.type) {
      case 'REFINER': return <Rocket className="w-5 h-5 text-purple-400" />;
      case 'SYSTEM': return <Settings className="w-5 h-5 text-blue-400" />;
      case 'CODE': return <Terminal className="w-5 h-5 text-emerald-400" />;
      default: return <Bot className="w-5 h-5 text-slate-400" />;
    }
  };

  const getLabel = () => {
    switch (response.type) {
      case 'REFINER': return 'Refined Prompt';
      case 'SYSTEM': return 'System Instruction';
      case 'CODE': return 'Tech Spec Prompt';
      default: return 'Optimized Output';
    }
  };

  const getColorClass = () => {
    switch (response.type) {
      case 'REFINER': return 'border-purple-500/30 bg-purple-500/5';
      case 'SYSTEM': return 'border-blue-500/30 bg-blue-500/5';
      case 'CODE': return 'border-emerald-500/30 bg-emerald-500/5';
      default: return 'border-slate-700 bg-slate-800/50';
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className={`glass-panel rounded-2xl overflow-hidden border ${getColorClass()}`}>
        
        {/* Header */}
        <div className="px-6 py-4 border-b border-white/10 flex justify-between items-center bg-black/20">
          <div className="flex items-center gap-3">
            {getIcon()}
            <span className="font-semibold text-slate-200 tracking-wide">{getLabel()}</span>
          </div>
          <button
            onClick={handleCopy}
            className="flex items-center gap-2 text-xs font-medium text-slate-400 hover:text-white bg-white/5 hover:bg-white/10 px-3 py-1.5 rounded-lg transition-all"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-green-400" /> : <Copy className="w-3.5 h-3.5" />}
            {copied ? 'Copied' : 'Copy Output'}
          </button>
        </div>

        {/* Content */}
        <div className="p-6 md:p-8 bg-black/10 overflow-x-auto">
          <pre className="font-mono text-sm sm:text-base text-slate-300 whitespace-pre-wrap leading-relaxed">
            {response.content}
          </pre>
        </div>
      </div>
    </div>
  );
};

export default OutputArea;