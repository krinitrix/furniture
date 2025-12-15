import React, { useState } from 'react';
import { Sparkles, Send, Loader2, Palette, Armchair, Lightbulb } from 'lucide-react';
import { getDesignAdvice } from '../services/geminiService';
import { DesignAdvice } from '../types';

const AiInteriorConsultant: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [advice, setAdvice] = useState<DesignAdvice | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) return;

    setLoading(true);
    setError(null);
    setAdvice(null);

    try {
      const result = await getDesignAdvice(prompt);
      setAdvice(result);
    } catch (err) {
      setError("We couldn't generate advice at this moment. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="ai-consultant" className="py-24 bg-stone-900 text-stone-50 relative overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-stone-800 rounded-full blur-3xl opacity-20 -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-stone-700 rounded-full blur-3xl opacity-20 translate-x-1/3 translate-y-1/3"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <div className="inline-flex items-center space-x-2 bg-stone-800 rounded-full px-4 py-1.5 mb-6">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span className="text-xs font-medium uppercase tracking-wider text-stone-300">Powered by Gemini AI</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-serif mb-6">Your Personal Interior Designer</h2>
          <p className="text-stone-400 text-lg">
            Describe your room, your style, or the mood you want to create. Our AI will curate a personalized palette and furniture selection for you.
          </p>
        </div>

        <div className="max-w-2xl mx-auto">
          <form onSubmit={handleSubmit} className="relative mb-12">
            <input
              type="text"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="e.g., 'A cozy reading nook with scandinavian vibes and lots of plants...'"
              className="w-full bg-stone-800 border-none rounded-2xl py-5 pl-6 pr-16 text-lg text-stone-100 placeholder-stone-500 focus:ring-2 focus:ring-stone-600 focus:outline-none shadow-xl transition-all"
            />
            <button
              type="submit"
              disabled={loading || !prompt.trim()}
              className="absolute right-3 top-3 bg-stone-100 text-stone-900 p-2 rounded-xl hover:bg-stone-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {loading ? <Loader2 className="w-6 h-6 animate-spin" /> : <Send className="w-6 h-6" />}
            </button>
          </form>

          {error && (
            <div className="text-center p-4 bg-red-900/20 text-red-200 rounded-lg mb-8 border border-red-900/50">
              {error}
            </div>
          )}

          {advice && (
            <div className="bg-stone-800/50 backdrop-blur-sm rounded-3xl p-8 border border-stone-700 animate-fade-in-up">
              <div className="mb-8 text-center">
                <h3 className="text-2xl font-serif italic text-stone-200 mb-2">"{advice.moodDescription}"</h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Palette */}
                <div className="space-y-4">
                  <div className="flex items-center space-x-2 text-stone-400 mb-2">
                    <Palette className="w-5 h-5" />
                    <span className="text-sm font-medium uppercase tracking-wide">Palette</span>
                  </div>
                  <div className="flex space-x-2">
                    {advice.colorPalette.map((color, idx) => (
                      <div key={idx} className="group relative">
                        <div 
                          className="w-10 h-10 rounded-full border-2 border-stone-700 shadow-lg cursor-pointer transform hover:scale-110 transition-transform"
                          style={{ backgroundColor: color }}
                        />
                        <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 bg-black text-white text-[10px] py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                          {color}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Items */}
                <div className="space-y-4">
                  <div className="flex items-center space-x-2 text-stone-400 mb-2">
                    <Armchair className="w-5 h-5" />
                    <span className="text-sm font-medium uppercase tracking-wide">Essentials</span>
                  </div>
                  <ul className="space-y-2">
                    {advice.suggestedItems.map((item, idx) => (
                      <li key={idx} className="text-stone-200 flex items-start">
                        <span className="w-1.5 h-1.5 bg-stone-500 rounded-full mt-2 mr-2 flex-shrink-0"></span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tip */}
                <div className="space-y-4">
                  <div className="flex items-center space-x-2 text-stone-400 mb-2">
                    <Lightbulb className="w-5 h-5" />
                    <span className="text-sm font-medium uppercase tracking-wide">Styling Tip</span>
                  </div>
                  <p className="text-stone-300 text-sm leading-relaxed">
                    {advice.stylingTip}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default AiInteriorConsultant;
