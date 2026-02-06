import React from 'react';

interface IntroProps {
  onStart: () => void;
}

const Intro: React.FC<IntroProps> = ({ onStart }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-8 text-center bg-gradient-to-br from-slate-900 via-slate-800 to-black relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-indigo-500/10 rounded-full blur-[100px] animate-pulse"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-emerald-500/10 rounded-full blur-[100px] animate-pulse" style={{animationDelay: '2s'}}></div>
      </div>

      <div className="z-10 space-y-12 animate-fade-in-up">
        <div className="space-y-4">
          <p className="text-gray-400 tracking-[0.3em] text-sm uppercase">Archetype Project</p>
          <h1 className="text-5xl md:text-7xl font-serif-sc font-bold text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-400 drop-shadow-lg leading-tight">
            灵性动物<br/>人格测试
          </h1>
          <div className="w-16 h-[1px] bg-gray-600 mx-auto my-6"></div>
          <p className="font-serif-sc text-lg md:text-xl text-gray-300 max-w-md mx-auto leading-relaxed">
            六十四道诗意叩问<br/>
            探寻你灵魂深处的<br/>
            原始图腾
          </p>
        </div>

        <button 
          onClick={onStart}
          className="group relative px-12 py-4 bg-transparent border border-gray-600 rounded-full overflow-hidden transition-all duration-500 hover:border-white hover:scale-105 active:scale-95"
        >
          <div className="absolute inset-0 w-0 bg-white transition-all duration-[250ms] ease-out group-hover:w-full opacity-10"></div>
          <span className="relative font-serif-sc text-xl tracking-widest text-white">开启旅程</span>
        </button>
      </div>

      <div className="absolute bottom-8 text-gray-600 text-xs tracking-widest">
        16 TYPES SPIRITUAL ANIMAL TEST
      </div>
    </div>
  );
};

export default Intro;