import React, { useState } from 'react';
import { AnimalProfile } from '../types';
import { generatePoster } from '../services/posterService';
import { Share2, RefreshCw } from 'lucide-react';

interface ResultProps {
  result: AnimalProfile;
  onRestart: () => void;
}

const Result: React.FC<ResultProps> = ({ result, onRestart }) => {
  const [posterUrl, setPosterUrl] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [showModal, setShowModal] = useState(false);
  
  // High-end background blend
  const bgStyle = {
    background: `linear-gradient(to bottom, #000000 0%, ${result.colors[1]}20 50%, #000000 100%)`
  };

  const handleGeneratePoster = async () => {
    setIsGenerating(true);
    try {
      const url = await generatePoster(result);
      setPosterUrl(url);
      setShowModal(true);
    } catch (e) {
      console.error("Poster generation failed", e);
      alert("海报生成失败，请重试");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="min-h-screen relative overflow-y-auto overflow-x-hidden text-white transition-colors duration-1000" style={bgStyle}>
      
      {/* Decorative Noise */}
      <div className="fixed inset-0 opacity-[0.03] pointer-events-none z-0 mix-blend-overlay" style={{backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`}}></div>

      {/* Content Container */}
      <div className="relative z-10 flex flex-col items-center px-6 py-12 max-w-3xl mx-auto text-center space-y-8 animate-fade-in pb-32">
        
        {/* Intro Tag */}
        <div className="text-xs md:text-sm tracking-[0.5em] text-white/40 uppercase font-sans animate-fade-in-up">
          Your Spiritual Archetype
        </div>

        {/* Flat Gradient Illustration */}
        <div className="relative w-64 h-64 md:w-80 md:h-80 my-8 animate-fade-in-up delay-100 group">
             {/* Glowing backing */}
             <div className="absolute inset-0 rounded-full blur-[60px] opacity-40 animate-pulse-slow" style={{background: result.colors[0]}}></div>
             
             {/* Main Circle shape with gradient */}
             <div className="absolute inset-4 rounded-full shadow-2xl overflow-hidden border border-white/10 backdrop-blur-sm">
                <div className="absolute inset-0 opacity-80" 
                     style={{
                       background: `radial-gradient(circle at 30% 30%, ${result.colors[0]}, ${result.colors[1]})`
                     }}>
                </div>
                {/* Abstract organic shapes inside */}
                <div className="absolute top-[-20%] left-[-20%] w-[80%] h-[80%] rounded-full mix-blend-overlay blur-2xl opacity-60 animate-blob" style={{background: result.colors[0]}}></div>
                <div className="absolute bottom-[-20%] right-[-20%] w-[80%] h-[80%] rounded-full mix-blend-overlay blur-2xl opacity-60 animate-blob animation-delay-2000" style={{background: '#ffffff'}}></div>
             </div>
             
             {/* Character Text Overlay */}
             <div className="absolute inset-0 flex items-center justify-center">
               <span className="text-8xl md:text-9xl font-serif-sc text-white drop-shadow-[0_4px_20px_rgba(0,0,0,0.3)] opacity-90">{result.name[0]}</span>
             </div>
        </div>

        {/* Name & Title */}
        <div className="animate-fade-in-up delay-200">
          <h1 className="text-5xl md:text-7xl font-serif-sc font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-b from-white to-white/60 tracking-tight">
            {result.name}
          </h1>
          <p className="text-lg md:text-xl font-light tracking-[0.5em] text-white/70 font-serif-sc uppercase border-t border-b border-white/10 py-3 inline-block">
            {result.subtitle}
          </p>
        </div>

        {/* Poem */}
        <div className="font-serif-sc text-xl md:text-2xl leading-loose text-white/90 italic opacity-80 animate-fade-in-up delay-300">
            <p>{result.poem.substring(0, 7)}</p>
            <p>{result.poem.substring(7)}</p>
        </div>

        {/* Detailed Description Cards */}
        <div className="w-full grid grid-cols-1 gap-4 text-left animate-fade-in-up delay-500">
           <div className="bg-white/5 backdrop-blur-md rounded-xl p-8 border border-white/5 hover:border-white/20 transition-colors">
              <h3 className="text-xs uppercase tracking-widest text-white/40 mb-4 font-sans">灵魂解析 SOUL ANALYSIS</h3>
              <p className="text-gray-300 leading-relaxed font-serif-sc text-justify">{result.description}</p>
           </div>
           
           <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 bg-white/5 backdrop-blur-md rounded-xl p-8 border border-white/5 hover:border-white/20 transition-colors">
                <h3 className="text-xs uppercase tracking-widest text-white/40 mb-4 font-sans">关键词 KEYWORDS</h3>
                <div className="flex flex-wrap gap-2">
                  {result.traits.map(trait => (
                    <span key={trait} className="px-4 py-2 rounded-full border border-white/10 text-sm tracking-widest bg-white/5 text-gray-300">
                      {trait}
                    </span>
                  ))}
                </div>
              </div>
              
               <div className="flex-1 bg-white/5 backdrop-blur-md rounded-xl p-8 border border-white/5 hover:border-white/20 transition-colors flex flex-col justify-center items-center text-center">
                 <h3 className="text-xs uppercase tracking-widest text-white/40 mb-2 font-sans">稀有度 RARITY</h3>
                 <div className="text-3xl text-white/80 font-serif-sc">{(Math.random() * (15 - 2) + 2).toFixed(1)}%</div>
               </div>
           </div>
        </div>
      </div>

      {/* Floating Action Bar */}
      <div className="fixed bottom-0 left-0 w-full p-6 bg-gradient-to-t from-black via-black/90 to-transparent z-40">
        <div className="max-w-md mx-auto flex gap-4">
            <button 
                onClick={handleGeneratePoster}
                disabled={isGenerating}
                className="flex-1 flex items-center justify-center gap-2 py-4 px-6 bg-white text-black rounded-full font-bold hover:bg-gray-200 transition active:scale-95 disabled:opacity-50 shadow-[0_0_20px_rgba(255,255,255,0.2)]"
            >
                {isGenerating ? (
                   <span className="animate-pulse tracking-widest text-xs uppercase">绘制中...</span>
                ) : (
                  <>
                    <Share2 size={18} />
                    <span className="tracking-widest text-xs uppercase font-sans font-bold">生成灵性海报</span>
                  </>
                )}
            </button>
            <button 
                onClick={onRestart}
                className="w-14 h-14 flex items-center justify-center bg-white/10 border border-white/20 text-white rounded-full hover:bg-white/20 transition active:scale-95 backdrop-blur-md"
            >
                <RefreshCw size={20} />
            </button>
        </div>
      </div>

      {/* Poster Modal */}
      {showModal && posterUrl && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-xl p-6" onClick={() => setShowModal(false)}>
           <div className="relative max-w-sm w-full animate-fade-in-up" onClick={e => e.stopPropagation()}>
              <div className="bg-gray-900 rounded-lg shadow-2xl border border-white/10 overflow-hidden relative">
                 <img src={posterUrl} alt="Result Poster" className="w-full h-auto block" />
                 {/* Close Button overlay */}
                 <button 
                  onClick={() => setShowModal(false)}
                  className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center bg-black/50 text-white rounded-full backdrop-blur-md"
                >
                  ✕
                </button>
              </div>
              <p className="text-center text-white/50 text-xs mt-6 tracking-widest uppercase animate-pulse">
                 长按图片保存，分享你的灵性原型
              </p>
           </div>
        </div>
      )}
    </div>
  );
};

export default Result;