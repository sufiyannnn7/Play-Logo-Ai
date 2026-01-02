
import React, { useState, useRef } from 'react';
import { 
  Plus, 
  Sparkles, 
  Gamepad2, 
  Heart, 
  Download, 
  Settings2, 
  Type as TypeIcon, 
  Palette, 
  Image as ImageIcon,
  Zap,
  Trash2,
  RefreshCw,
  Cpu,
  MessageSquare,
  Wand2
} from 'lucide-react';
import { LogoConfig, LogoStyle, GenerationState } from './types';
import { generateLogo } from './services/geminiService';

const STYLES: { id: LogoStyle; label: string; icon: React.ReactNode; color: string }[] = [
  { id: 'cute', label: 'Cute Mascot', icon: <Heart size={18} />, color: 'from-pink-400 to-rose-500' },
  { id: 'gaming', label: 'Pro Gaming', icon: <Gamepad2 size={18} />, color: 'from-indigo-500 to-purple-600' },
  { id: 'cyberpunk', label: 'Cyberpunk', icon: <Cpu size={18} />, color: 'from-cyan-400 to-blue-500' },
  { id: 'minimal', label: 'Minimalist', icon: <Settings2 size={18} />, color: 'from-emerald-400 to-teal-500' },
  { id: 'chibi', label: 'Chibi Art', icon: <Sparkles size={18} />, color: 'from-amber-400 to-orange-500' },
  { id: 'retro', label: 'Retro 8-Bit', icon: <Zap size={18} />, color: 'from-yellow-400 to-red-500' },
];

const App: React.FC = () => {
  const [config, setConfig] = useState<LogoConfig>({
    style: 'cute',
    hasText: false,
    logoText: 'PLAYER ONE',
    customPrompt: '',
  });

  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [generation, setGeneration] = useState<GenerationState>({
    isGenerating: false,
    error: null,
    resultUrl: null,
  });

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setUploadedImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleGenerate = async () => {
    setGeneration({ ...generation, isGenerating: true, error: null });
    try {
      const url = await generateLogo(config, uploadedImage || undefined);
      setGeneration({ isGenerating: false, resultUrl: url, error: null });
    } catch (err: any) {
      setGeneration({ 
        isGenerating: false, 
        resultUrl: null, 
        error: err.message || "Something went wrong while generating your logo." 
      });
    }
  };

  const handleDownload = () => {
    if (!generation.resultUrl) return;
    const link = document.createElement('a');
    link.href = generation.resultUrl;
    link.download = `playlogo-${config.style}-${Date.now()}.png`;
    link.click();
  };

  const clearUpload = () => {
    setUploadedImage(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <div className="min-h-screen bg-[#0a0a0c] text-slate-200 selection:bg-purple-500/30">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 glass-panel border-b border-white/5 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2 group cursor-pointer">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center shadow-lg shadow-purple-500/20 group-hover:scale-110 transition-transform">
              <Sparkles className="text-white" size={24} />
            </div>
            <div>
              <h1 className="text-xl font-outfit font-bold tracking-tight text-white leading-none">PlayLogo <span className="gradient-text">AI</span></h1>
              <p className="text-[10px] text-slate-400 font-medium uppercase tracking-widest mt-0.5">Gaming Mascot Generator</p>
            </div>
          </div>
          
          <div className="hidden md:flex items-center gap-6">
            <nav className="flex items-center gap-6 text-sm font-medium text-slate-400">
              <a href="#" className="text-white hover:text-purple-400 transition-colors">Generator</a>
              <a href="#" className="hover:text-purple-400 transition-colors">Gallery</a>
            </nav>
            <div className="h-6 w-[1px] bg-white/10"></div>
            <button className="px-5 py-2 rounded-full bg-white text-black text-sm font-bold hover:bg-slate-200 transition-all">
              Pro Access
            </button>
          </div>
        </div>
      </header>

      <main className="pt-24 pb-12 px-4 md:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Sidebar: Controls */}
          <aside className="lg:col-span-4 space-y-6">
            {/* Style Selection */}
            <section className="glass-panel rounded-3xl p-6 border border-white/10 shadow-xl">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-lg bg-indigo-500/10 flex items-center justify-center text-indigo-400">
                  <Palette size={18} />
                </div>
                <h2 className="font-outfit font-bold text-lg">Select Style</h2>
              </div>
              
              <div className="grid grid-cols-2 gap-3">
                {STYLES.map((style) => (
                  <button
                    key={style.id}
                    onClick={() => setConfig({ ...config, style: style.id })}
                    className={`relative flex flex-col items-center gap-2 p-4 rounded-2xl border transition-all overflow-hidden ${
                      config.style === style.id 
                      ? 'border-white/40 bg-white/10 ring-2 ring-indigo-500/50 shadow-lg shadow-indigo-500/10' 
                      : 'border-white/5 bg-white/5 hover:bg-white/10'
                    }`}
                  >
                    <div className={`p-2 rounded-xl bg-gradient-to-br ${style.color} text-white shadow-lg`}>
                      {style.icon}
                    </div>
                    <span className="text-xs font-bold uppercase tracking-wider">{style.label}</span>
                    {config.style === style.id && (
                      <div className="absolute top-0 right-0 p-1">
                        <div className="w-2 h-2 rounded-full bg-indigo-400 shadow-[0_0_10px_rgba(129,140,248,0.8)]"></div>
                      </div>
                    )}
                  </button>
                ))}
              </div>
            </section>

            {/* AI Customization */}
            <section className="glass-panel rounded-3xl p-6 border border-white/10 shadow-xl">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-lg bg-purple-500/10 flex items-center justify-center text-purple-400">
                  <Wand2 size={18} />
                </div>
                <h2 className="font-outfit font-bold text-lg">AI Configuration</h2>
              </div>

              <div className="space-y-5">
                {/* Custom Prompt Text Box */}
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <MessageSquare size={14} className="text-slate-400" />
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Describe Your Idea</label>
                  </div>
                  <textarea 
                    value={config.customPrompt}
                    onChange={(e) => setConfig({...config, customPrompt: e.target.value})}
                    placeholder="E.g. A cybernetic wolf with neon eyes, or an adorable pixel-art dragon holding a shield. Leave blank for a surprise!"
                    rows={4}
                    className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all resize-none placeholder:text-slate-600"
                  />
                  <p className="text-[10px] text-slate-500 mt-2 leading-relaxed">AI will choose the best colors and mascot type based on your description and style.</p>
                </div>

                <div className="pt-2">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <TypeIcon size={14} className="text-slate-400" />
                      <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Brand Text</label>
                    </div>
                    <button 
                      onClick={() => setConfig({...config, hasText: !config.hasText})}
                      className={`relative inline-flex h-5 w-10 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${config.hasText ? 'bg-indigo-600' : 'bg-white/10'}`}
                    >
                      <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition duration-200 ease-in-out ${config.hasText ? 'translate-x-5' : 'translate-x-0'}`} />
                    </button>
                  </div>
                  {config.hasText && (
                    <input 
                      type="text" 
                      value={config.logoText}
                      onChange={(e) => setConfig({...config, logoText: e.target.value})}
                      placeholder="Enter brand name"
                      className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all animate-in slide-in-from-top-1 fade-in duration-200"
                    />
                  )}
                </div>
              </div>
            </section>

            {/* Inspiration Upload */}
            <section className="glass-panel rounded-3xl p-6 border border-white/10 shadow-xl">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-lg bg-teal-500/10 flex items-center justify-center text-teal-400">
                  <ImageIcon size={18} />
                </div>
                <h2 className="font-outfit font-bold text-lg">Visual Reference</h2>
              </div>

              {!uploadedImage ? (
                <div 
                  onClick={() => fileInputRef.current?.click()}
                  className="border-2 border-dashed border-white/10 rounded-2xl p-8 flex flex-col items-center justify-center gap-3 hover:border-indigo-500/50 hover:bg-white/5 transition-all cursor-pointer group"
                >
                  <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Plus className="text-slate-400" size={24} />
                  </div>
                  <div className="text-center">
                    <p className="text-sm font-bold text-white">Upload Reference</p>
                    <p className="text-[10px] text-slate-500 mt-1">Photo for inspiration</p>
                  </div>
                  <input 
                    type="file" 
                    ref={fileInputRef} 
                    onChange={handleImageUpload} 
                    className="hidden" 
                    accept="image/*"
                  />
                </div>
              ) : (
                <div className="relative group rounded-2xl overflow-hidden aspect-video border border-white/10 bg-black/40">
                  <img src={uploadedImage} alt="Reference" className="w-full h-full object-cover opacity-80" />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                    <button 
                      onClick={clearUpload}
                      className="p-3 rounded-full bg-red-500 text-white shadow-xl hover:scale-110 transition-transform"
                    >
                      <Trash2 size={20} />
                    </button>
                    <button 
                      onClick={() => fileInputRef.current?.click()}
                      className="p-3 rounded-full bg-white text-black shadow-xl hover:scale-110 transition-transform"
                    >
                      <RefreshCw size={20} />
                    </button>
                  </div>
                  <input 
                    type="file" 
                    ref={fileInputRef} 
                    onChange={handleImageUpload} 
                    className="hidden" 
                    accept="image/*"
                  />
                </div>
              )}
            </section>
          </aside>

          {/* Main Content: Canvas */}
          <div className="lg:col-span-8 flex flex-col gap-6">
            <div className="flex-1 glass-panel rounded-[2.5rem] p-8 border border-white/10 flex flex-col items-center justify-center min-h-[500px] relative overflow-hidden shadow-2xl">
              {/* Background ambient light */}
              <div className="absolute -top-40 -left-40 w-96 h-96 bg-indigo-600/20 blur-[120px] rounded-full pointer-events-none"></div>
              <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-purple-600/20 blur-[120px] rounded-full pointer-events-none"></div>

              {generation.isGenerating ? (
                <div className="flex flex-col items-center gap-8 animate-in fade-in zoom-in duration-500">
                  <div className="relative">
                    <div className="w-32 h-32 rounded-full border-4 border-indigo-500/20 border-t-indigo-500 animate-spin"></div>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <Sparkles className="text-indigo-400 animate-pulse" size={40} />
                    </div>
                  </div>
                  <div className="text-center space-y-2">
                    <h3 className="text-2xl font-outfit font-bold text-white">Gemini is Designing...</h3>
                    <p className="text-slate-400 max-w-xs mx-auto">Selecting the perfect mascot and color palette for your brand.</p>
                  </div>
                  <div className="w-64 h-2 bg-white/5 rounded-full overflow-hidden">
                    <div className="h-full bg-indigo-500 shimmer w-full"></div>
                  </div>
                </div>
              ) : generation.resultUrl ? (
                <div className="w-full h-full flex flex-col items-center justify-center animate-in fade-in zoom-in duration-700">
                  <div className="relative group">
                    <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-[2.5rem] blur opacity-30 group-hover:opacity-60 transition duration-1000 group-hover:duration-200"></div>
                    <div className="relative bg-[#0a0a0c] rounded-[2.2rem] p-2 overflow-hidden shadow-2xl">
                      <img 
                        src={generation.resultUrl} 
                        alt="Generated Logo" 
                        className="w-full max-w-[480px] aspect-square rounded-[2rem] shadow-inner"
                      />
                    </div>
                  </div>
                  <div className="flex items-center gap-4 mt-12">
                    <button 
                      onClick={handleDownload}
                      className="flex items-center gap-3 px-8 py-4 bg-white text-black rounded-2xl font-bold text-lg hover:bg-slate-200 hover:scale-105 transition-all shadow-xl active:scale-95"
                    >
                      <Download size={22} />
                      Download Final Logo
                    </button>
                    <button 
                      onClick={handleGenerate}
                      title="Regenerate with same settings"
                      className="p-4 rounded-2xl border border-white/10 bg-white/5 text-white hover:bg-white/10 transition-all hover:scale-105 active:scale-95"
                    >
                      <RefreshCw size={24} />
                    </button>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col items-center text-center max-w-sm gap-6 animate-in fade-in duration-1000">
                  <div className="w-24 h-24 rounded-3xl bg-indigo-600/10 border border-indigo-500/20 flex items-center justify-center mb-4">
                    <Sparkles className="text-indigo-400" size={48} />
                  </div>
                  <div className="space-y-3">
                    <h2 className="text-3xl font-outfit font-bold text-white">Your Logo Workspace</h2>
                    <p className="text-slate-400 text-lg">Pick a style, describe your vibe, and let AI handle the artistry, mascot selection, and colors.</p>
                  </div>
                  <div className="grid grid-cols-2 gap-4 w-full mt-4">
                    <div className="p-4 rounded-2xl bg-white/5 border border-white/5">
                      <p className="text-indigo-400 font-bold mb-1">Pick Vibe</p>
                      <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">Gaming / Cute / Retro</p>
                    </div>
                    <div className="p-4 rounded-2xl bg-white/5 border border-white/5">
                      <p className="text-pink-400 font-bold mb-1">Decide Content</p>
                      <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">Prompt / Reference</p>
                    </div>
                  </div>
                </div>
              )}

              {generation.error && (
                <div className="absolute bottom-8 left-8 right-8 bg-red-500/10 border border-red-500/30 p-4 rounded-2xl text-red-400 text-sm flex items-center gap-3 animate-in slide-in-from-bottom-4">
                  <div className="w-8 h-8 rounded-full bg-red-500/20 flex items-center justify-center shrink-0">!</div>
                  <p>{generation.error}</p>
                </div>
              )}
            </div>

            {/* Bottom Actions */}
            <div className="flex items-center justify-between gap-6 px-4">
              <div className="flex items-center gap-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">
                <div className="flex items-center gap-1.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-green-500"></div>
                  AI System Ready
                </div>
                <div className="h-4 w-[1px] bg-white/10"></div>
                <div>Model: Gemini 2.5 Flash</div>
              </div>
              
              <button 
                onClick={handleGenerate}
                disabled={generation.isGenerating}
                className={`group relative flex items-center gap-3 px-12 py-5 rounded-[1.5rem] font-bold text-xl overflow-hidden transition-all active:scale-95 ${
                  generation.isGenerating 
                  ? 'bg-slate-800 text-slate-400 cursor-not-allowed' 
                  : 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-2xl shadow-purple-600/30 hover:scale-105'
                }`}
              >
                {generation.isGenerating ? (
                   <RefreshCw className="animate-spin" size={24} />
                ) : (
                  <>
                    <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                    <Sparkles size={24} className="group-hover:rotate-12 transition-transform" />
                    <span>Create My Logo</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </main>

      {/* Background Decor */}
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none opacity-20">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-indigo-500/30 blur-[150px] rounded-full"></div>
        <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-purple-500/20 blur-[150px] rounded-full"></div>
      </div>
    </div>
  );
};

export default App;
