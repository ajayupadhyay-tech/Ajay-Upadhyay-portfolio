
import React from 'react';
import { Theme } from '../types';
// Fixed: Added Cpu to the imports from lucide-react
import { Code, Brain, Zap, Terminal, Cpu } from 'lucide-react';

interface AboutProps {
  theme: Theme;
}

const About: React.FC<AboutProps> = ({ theme }) => {
  const features = [
    { icon: <Terminal />, title: "Automation First", desc: "Building pipelines that minimize human error." },
    { icon: <Brain />, title: "Machine Intelligence", desc: "Integrating Gemini and custom models into UX." },
    { icon: <Code />, title: "Clean Architectures", desc: "Focusing on maintainable, scalable TypeScript code." },
  ];

  return (
    <section id="about" className={`py-32 px-6 transition-theme ${theme === 'dark' ? 'bg-[#0d0d0d]' : 'bg-gray-50'}`}>
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div className="space-y-8">
            <div className="flex items-center gap-3">
              <div className="h-[2px] w-12 bg-[#00f2ff]"></div>
              <span className="text-[#00f2ff] text-xs font-black uppercase tracking-[0.3em]">Operational Philosophy</span>
            </div>
            <h2 className="text-4xl md:text-6xl font-black mb-8 tracking-tight">
              Driven by <span className="text-[#00f2ff]">Logic</span>, Inspired by <span className="italic">AI.</span>
            </h2>
            <p className={`text-lg leading-relaxed font-light ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
              Ajay Upadhyay is a Web & AI Intern specializing in the intersection of generative intelligence and modern front-end engineering. Based in Almora, his approach is defined by precision, speed, and a constant search for architectural elegance.
            </p>
            
            <div className="grid gap-6">
              {features.map((f, i) => (
                <div key={i} className={`flex gap-6 p-6 rounded-3xl border transition-all ${
                  theme === 'dark' ? 'bg-black/40 border-white/5 hover:border-[#00f2ff]/20' : 'bg-white border-gray-100 shadow-sm hover:shadow-md'
                }`}>
                  <div className="text-[#00f2ff] shrink-0 mt-1">{f.icon}</div>
                  <div>
                    <h4 className="font-bold mb-1">{f.title}</h4>
                    <p className="text-sm text-gray-500">{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative aspect-square">
            <div className="absolute inset-0 bg-[#00f2ff]/10 blur-[100px] rounded-full animate-pulse"></div>
            <div className={`relative w-full h-full rounded-[3rem] border-2 overflow-hidden p-1 ${
              theme === 'dark' ? 'border-white/5 bg-[#111]' : 'border-gray-200 bg-white'
            }`}>
              <div className="w-full h-full bg-[#0a0a0a] rounded-[2.8rem] flex items-center justify-center relative overflow-hidden group">
                {/* Abstract Visual Pattern */}
                <div className="absolute inset-0 opacity-20 pointer-events-none grid grid-cols-10 grid-rows-10 gap-2 p-10">
                  {Array.from({length: 100}).map((_, i) => (
                    <div key={i} className={`rounded-sm bg-[#00f2ff] transition-all duration-1000 group-hover:bg-white`} style={{ 
                      opacity: Math.random(),
                      transform: `scale(${Math.random() * 1.5})` 
                    }}></div>
                  ))}
                </div>
                <div className="relative z-10 text-center space-y-4">
                  {/* Fixed: Cpu component is now properly imported */}
                  <Cpu size={64} className="mx-auto text-[#00f2ff] animate-bounce" />
                  <p className="text-[#00f2ff] font-mono text-sm tracking-widest uppercase">System Status: Active</p>
                  <div className="text-white/20 font-mono text-[8px] max-w-[200px] mx-auto overflow-hidden text-left leading-tight">
                    {`const ajay = { status: 'learning', location: 'almora', tools: ['React', 'Gemini', 'Node'], passion: 'High-speed AI integrations' };`}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
