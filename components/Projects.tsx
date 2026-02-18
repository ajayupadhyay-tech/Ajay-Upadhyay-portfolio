
import React from 'react';
import { ExternalLink, Github, ArrowUpRight } from 'lucide-react';
import { Theme, Project } from '../types';

interface ProjectsProps {
  theme: Theme;
}

const PROJECTS: Project[] = [
  {
    id: 1,
    title: "AI-Powered Vision",
    description: "Real-time edge detection and predictive analysis dashboard with custom UI components.",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800",
    tech: ["React", "PyTorch", "Tailwind"],
    link: "#"
  },
  {
    id: 2,
    title: "Quantum E-Commerce",
    description: "Ultra-fast shopping experience featuring AI-curated themes and predictive checkout.",
    image: "https://images.unsplash.com/photo-1607799279861-4dd421887fb3?auto=format&fit=crop&q=80&w=800",
    tech: ["Next.js", "GraphQL", "Framer"],
    link: "#"
  },
  {
    id: 3,
    title: "Synapse Chat",
    description: "Enterprise-grade multi-modal AI assistant platform using localized vector databases.",
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800",
    tech: ["TS", "Gemini", "PostgreSQL"],
    link: "#"
  }
];

const Projects: React.FC<ProjectsProps> = ({ theme }) => {
  return (
    <section id="projects" className="py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <div className="max-w-xl">
            <span className="text-[#00f2ff] text-xs font-black uppercase tracking-[0.3em] mb-4 block">Selection</span>
            <h2 className="text-5xl md:text-7xl font-black tracking-tighter">Hand-crafted <span className="text-[#00f2ff]">Artifacts.</span></h2>
          </div>
          <button className={`px-8 py-3 border-2 rounded-full font-bold text-xs uppercase tracking-widest transition-all hover:bg-[#00f2ff] hover:text-black hover:border-[#00f2ff] ${
            theme === 'dark' ? 'border-white/10' : 'border-gray-200'
          }`}>
            View Archives
          </button>
        </div>

        <div className="grid lg:grid-cols-3 gap-10">
          {PROJECTS.map(project => (
            <div 
              key={project.id}
              className={`group relative rounded-[2rem] overflow-hidden border transition-all duration-500 card-glow flex flex-col ${
                theme === 'dark' ? 'bg-[#111] border-white/5' : 'bg-white border-gray-100 shadow-xl shadow-gray-200/50'
              }`}
            >
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                   <div className="flex gap-4">
                      <a href={project.link} className="w-10 h-10 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-[#00f2ff] hover:text-black transition-colors">
                        <ArrowUpRight size={20} />
                      </a>
                      <a href="#" className="w-10 h-10 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-[#00f2ff] hover:text-black transition-colors">
                        <Github size={20} />
                      </a>
                   </div>
                </div>
              </div>
              
              <div className="p-8 flex-1 flex flex-col">
                <div className="flex gap-2 mb-6 flex-wrap">
                  {project.tech.map(t => (
                    <span key={t} className="text-[10px] font-black tracking-widest uppercase px-3 py-1 rounded-full bg-gray-500/10 text-gray-500 border border-gray-500/10 group-hover:border-[#00f2ff]/30 group-hover:text-[#00f2ff] transition-colors">
                      {t}
                    </span>
                  ))}
                </div>
                <h3 className="text-2xl font-black mb-3 tracking-tight group-hover:text-[#00f2ff] transition-colors">
                  {project.title}
                </h3>
                <p className={`text-sm font-light leading-relaxed mb-8 flex-1 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>
                  {project.description}
                </p>
                
                <a href={project.link} className="inline-flex items-center gap-2 text-[10px] font-bold tracking-[0.2em] uppercase text-[#00f2ff] group/link">
                  Detailed Case Study 
                  <ArrowUpRight size={14} className="group-hover/link:translate-x-1 group-hover/link:-translate-y-1 transition-transform" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
