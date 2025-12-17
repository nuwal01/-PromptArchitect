import React, { useState } from 'react';
import Header from './components/Header';
import InputArea from './components/InputArea';
import OutputArea from './components/OutputArea';
import InfoCards from './components/InfoCards';
import { generateArchitectPrompt } from './services/gemini';
import { PromptResponse } from './types';

const App: React.FC = () => {
  const [response, setResponse] = useState<PromptResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async (input: string) => {
    setIsLoading(true);
    setError(null);
    setResponse(null);
    
    try {
      const result = await generateArchitectPrompt(input);
      setResponse(result);
    } catch (err) {
      setError("Failed to generate prompt. Please try again.");
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#020617] relative overflow-hidden flex flex-col">
      {/* Background Ambience */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-brand-purple/20 rounded-full blur-3xl -translate-y-1/2 pointer-events-none"></div>
      <div className="absolute bottom-0 right-1/4 w-[30rem] h-[30rem] bg-brand-blue/10 rounded-full blur-3xl translate-y-1/4 pointer-events-none"></div>
      
      <Header />

      <main className="flex-grow flex flex-col items-center px-4 pt-8 pb-12 w-full max-w-7xl mx-auto z-10">
        <div className="text-center mb-10 max-w-2xl">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight">
            Design. Define. <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-purple to-brand-blue">Deploy.</span>
          </h2>
          <p className="text-slate-400 text-lg">
            Stop wrestling with average outputs. Let the Architect structure your intent into the perfect prompt.
          </p>
        </div>

        <InputArea onGenerate={handleGenerate} isLoading={isLoading} />
        
        {!response && !isLoading && <InfoCards />}

        {error && (
            <div className="w-full max-w-4xl p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-200 text-center animate-in fade-in">
                {error}
            </div>
        )}

        <OutputArea response={response} />

      </main>

      <footer className="w-full py-6 text-center text-slate-600 text-sm border-t border-slate-900 bg-[#020617] z-20">
        <p>&copy; {new Date().getFullYear()} PromptArchitect. Powered by Gemini 2.5.</p>
      </footer>
    </div>
  );
};

export default App;