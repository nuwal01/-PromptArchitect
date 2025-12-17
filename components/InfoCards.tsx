import React from 'react';
import { Rocket, Settings, Terminal } from 'lucide-react';

const InfoCards: React.FC = () => {
  return (
    <div className="w-full max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-4 mb-8 px-2">
      <div className="glass-panel p-4 rounded-xl border border-white/5 hover:border-purple-500/30 transition-colors group">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2 rounded-lg bg-purple-500/10 group-hover:bg-purple-500/20 transition-colors">
             <Rocket className="w-5 h-5 text-purple-400" />
          </div>
          <h3 className="font-semibold text-slate-200">The Refiner</h3>
        </div>
        <p className="text-sm text-slate-400 leading-relaxed">
          Transforms vague ideas into CO-STAR structured prompts. Perfect for creative writing, emails, and general queries.
        </p>
      </div>

      <div className="glass-panel p-4 rounded-xl border border-white/5 hover:border-blue-500/30 transition-colors group">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2 rounded-lg bg-blue-500/10 group-hover:bg-blue-500/20 transition-colors">
             <Settings className="w-5 h-5 text-blue-400" />
          </div>
          <h3 className="font-semibold text-slate-200">System Generator</h3>
        </div>
        <p className="text-sm text-slate-400 leading-relaxed">
          Creates robust personas and system instructions. Use this to define how an AI should behave.
        </p>
      </div>

      <div className="glass-panel p-4 rounded-xl border border-white/5 hover:border-emerald-500/30 transition-colors group">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2 rounded-lg bg-emerald-500/10 group-hover:bg-emerald-500/20 transition-colors">
             <Terminal className="w-5 h-5 text-emerald-400" />
          </div>
          <h3 className="font-semibold text-slate-200">Code Architect</h3>
        </div>
        <p className="text-sm text-slate-400 leading-relaxed">
          Generates detailed technical specifications for coding tasks. Don't write code; architect it.
        </p>
      </div>
    </div>
  );
};

export default InfoCards;