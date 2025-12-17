import React from 'react';
import { Sparkles, Terminal, Box, Feather } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="w-full py-6 px-4 sm:px-8 flex flex-col md:flex-row justify-between items-center border-b border-slate-800 bg-slate-950/50 sticky top-0 z-50 backdrop-blur-md">
      <div className="flex items-center gap-3 mb-4 md:mb-0">
        <div className="bg-gradient-to-tr from-brand-purple to-brand-blue p-2 rounded-lg shadow-lg shadow-purple-500/20">
          <Sparkles className="text-white w-6 h-6" />
        </div>
        <div>
          <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
            PromptArchitect
          </h1>
          <p className="text-xs text-slate-500 font-mono tracking-wider">AI INPUT OPTIMIZER</p>
        </div>
      </div>
      
      <div className="flex gap-6 text-sm text-slate-400">
        <div className="flex items-center gap-2 hover:text-white transition-colors">
          <Feather className="w-4 h-4 text-purple-400" />
          <span>Refiner</span>
        </div>
        <div className="flex items-center gap-2 hover:text-white transition-colors">
          <Box className="w-4 h-4 text-blue-400" />
          <span>System</span>
        </div>
        <div className="flex items-center gap-2 hover:text-white transition-colors">
          <Terminal className="w-4 h-4 text-emerald-400" />
          <span>Code</span>
        </div>
      </div>
    </header>
  );
};

export default Header;