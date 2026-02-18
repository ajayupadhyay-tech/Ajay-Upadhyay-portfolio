
import React from 'react';
import { Theme } from '../types';

interface HeroProps {
  theme: Theme;
}

const Hero: React.FC<HeroProps> = ({ theme }) => {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Layer */}
      <div className="absolute inset-0 z-0">
        <div className={`absolute inset-0 transition-theme ${
          theme === 'dark' ? 'bg-[#0a0a0a]' : 'bg-white'
        }`}></div>
        
        {/* Animated Mesh Gradients */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-40">
          <div className="absolute -top-[20%] -left-[10%] w-[70%] h-[70%] bg-[#00f2ff] blur-[180px] rounded-full animate-mesh"></div>
          <div className="absolute -bottom-[20%] -right-[10%] w-[60%] h-[60%] bg-[#0080ff] blur-[150px] rounded-full animate-mesh" style={{ animationDelay: '-5s' }}></div>
        </div>

        {/* Subtle Grid Pattern */}
        <div className={`absolute inset-0 opacity-[0.03] ${theme === 'dark' ? 'invert' : ''}`} 
          style={{ backgroundImage: 'radial-gradient(#000 0.5px, transparent 0.5px)', backgroundSize: '30px 30px' }}>
        </div>
      </div>

      <div className="relative z-10 text-center px-6 max-w-4xl">
        <div className="inline-flex items-center gap-2 px-4 py-2 mb-8 text-[10px] font-bold tracking-[0.3em] uppercase bg-[#00f2ff]/10 text-[#00f2ff] rounded-full border border-[#00f2ff]/20 animate-in fade-in slide-in-from-top-4 duration-1000">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00f2ff] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#00f2ff]"></span>
          </span>
          AI & Web Specialist
        </div>
        
        <h1 className="text-6xl md:text-9xl font-black tracking-tighter mb-6 leading-none animate-in fade-in slide-in-from-bottom-8 duration-700">
          <span className={theme === 'dark' ? 'text-white' : 'text-gray-900'}>Ajay</span><br/>
          <span className="text-[#00f2ff] cyan-glow">Upadhyay</span>
        </h1>
        
        <p className={`text-lg md:text-2xl font-light mb-12 tracking-wide max-w-2xl mx-auto animate-in fade-in slide-in-from-bottom-12 duration-1000 ${
          theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
        }`}>
          Engineering high-performance web solutions and intelligent AI integrations.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center animate-in fade-in slide-in-from-bottom-16 duration-1000">
          <a 
            href="#projects" 
            className="group relative px-10 py-4 bg-[#00f2ff] text-black font-bold rounded-xl overflow-hidden transition-all hover:shadow-[0_0_30px_rgba(0,242,255,0.5)] active:scale-95"
          >
            <span className="relative z-10">Explore Projects</span>
            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
          </a>
          <a 
            href="#contact" 
            className={`px-10 py-4 border-2 font-bold rounded-xl transition-all active:scale-95 ${
              theme === 'dark' 
                ? 'border-white/10 text-white hover:bg-white/5 hover:border-white/20' 
                : 'border-gray-200 text-gray-900 hover:bg-gray-50'
            }`}
          >
            Get In Touch
          </a>
        </div>
      </div>

      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 opacity-30 animate-pulse">
        <span className="text-[10px] font-bold tracking-[0.2em] uppercase">Scroll</span>
        <div className={`w-[1px] h-16 ${theme === 'dark' ? 'bg-white' : 'bg-black'}`}></div>
      </div>
    </section>
  );
};

export default Hero;
