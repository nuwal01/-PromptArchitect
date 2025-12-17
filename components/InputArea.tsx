import React, { useState, KeyboardEvent } from 'react';
import { ArrowRight, Loader2, Wand2 } from 'lucide-react';

interface InputAreaProps {
  onGenerate: (input: string) => void;
  isLoading: boolean;
}

const InputArea: React.FC<InputAreaProps> = ({ onGenerate, isLoading }) => {
  const [input, setInput] = useState('');

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
      e.preventDefault();
      if (input.trim() && !isLoading) {
        onGenerate(input);
      }
    }
  };

  const handleSubmit = () => {
    if (input.trim() && !isLoading) {
      onGenerate(input);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto mb-8">
      <div className="glass-panel rounded-2xl p-1.5 focus-within:ring-2 focus-within:ring-brand-purple/50 transition-all duration-300 shadow-2xl shadow-black/50">
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Describe what you want... (e.g., 'Write a python script for web scraping' or 'Create a sarcastic AI persona')"
          className="w-full h-32 bg-transparent text-lg text-slate-200 placeholder-slate-500 p-4 border-none outline-none resize-none font-sans rounded-xl"
          disabled={isLoading}
        />
        <div className="flex justify-between items-center px-4 pb-2">
          <span className="text-xs text-slate-600 font-mono hidden sm:block">
            CMD + ENTER to submit
          </span>
          <button
            onClick={handleSubmit}
            disabled={!input.trim() || isLoading}
            className={`
              flex items-center gap-2 px-6 py-2.5 rounded-xl font-semibold text-sm transition-all duration-200
              ${!input.trim() || isLoading 
                ? 'bg-slate-800 text-slate-500 cursor-not-allowed' 
                : 'bg-gradient-to-r from-brand-purple to-brand-blue text-white hover:shadow-lg hover:shadow-purple-500/25 active:scale-95'}
            `}
          >
            {isLoading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Architecting...</span>
              </>
            ) : (
              <>
                <Wand2 className="w-4 h-4" />
                <span>Optimize</span>
                <ArrowRight className="w-4 h-4 ml-1" />
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default InputArea;