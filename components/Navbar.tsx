
import React, { useState, useEffect } from 'react';
import { Sun, Moon, Github, Linkedin, MapPin, Menu, X, Cpu } from 'lucide-react';
import { Theme } from '../types';

interface NavbarProps {
  theme: Theme;
  toggleTheme: () => void;
  onOpenGallery: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ theme, toggleTheme, onOpenGallery }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Projects', href: '#projects' },
    { name: 'AI Tools', href: '#ai-tools' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
      scrolled 
        ? (theme === 'dark' ? 'glass py-3' : 'glass-light py-3') 
        : 'bg-transparent py-6'
    }`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <a href="#home" className="text-2xl font-black tracking-tighter transition-transform hover:scale-105">
          <span className="text-[#00f2ff]">Ajay</span> <span className={theme === 'dark' ? 'text-white' : 'text-gray-900'}>Upadhyay</span>
        </a>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-10">
          {navLinks.map(link => (
            <a 
              key={link.name} 
              href={link.href} 
              className={`text-[10px] font-black uppercase tracking-[0.2em] transition-colors hover:text-[#00f2ff] ${
                theme === 'dark' ? 'text-gray-400' : 'text-gray-500'
              }`}
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Desktop Icons */}
        <div className="hidden lg:flex items-center gap-2">
          <button 
            onClick={toggleTheme} 
            className={`p-2.5 rounded-full transition-all hover:scale-110 ${theme === 'dark' ? 'hover:bg-white/5' : 'hover:bg-black/5'}`}
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          
          <div className={`h-6 w-[1px] mx-2 ${theme === 'dark' ? 'bg-white/10' : 'bg-gray-200'}`}></div>
          
          <a href="https://github.com" target="_blank" rel="noopener noreferrer" 
            className={`p-2.5 rounded-full transition-all hover:scale-110 hover:text-[#00f2ff] ${theme === 'dark' ? 'hover:bg-white/5' : 'hover:bg-black/5'}`}>
            <Github size={18} />
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" 
            className={`p-2.5 rounded-full transition-all hover:scale-110 hover:text-[#00f2ff] ${theme === 'dark' ? 'hover:bg-white/5' : 'hover:bg-black/5'}`}>
            <Linkedin size={18} />
          </a>
          <button 
            onClick={onOpenGallery} 
            className="ml-4 flex items-center gap-2 px-5 py-2.5 bg-[#00f2ff]/10 text-[#00f2ff] border border-[#00f2ff]/20 rounded-full text-[10px] font-black uppercase tracking-widest transition-all hover:bg-[#00f2ff] hover:text-black"
          >
            <MapPin size={14} />
            Almora
          </button>
        </div>

        {/* Mobile Controls */}
        <div className="lg:hidden flex items-center gap-4">
          <button onClick={toggleTheme} className="p-2">
            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          <button onClick={() => setIsOpen(!isOpen)} className="p-2 text-[#00f2ff]">
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`lg:hidden fixed inset-0 z-40 transition-transform duration-500 ease-in-out ${
        isOpen ? 'translate-x-0' : 'translate-x-full'
      } ${theme === 'dark' ? 'bg-[#0a0a0a]' : 'bg-white'}`}>
        <div className="flex flex-col h-full p-8 pt-24 gap-8">
          {navLinks.map(link => (
            <a 
              key={link.name} 
              href={link.href} 
              onClick={() => setIsOpen(false)}
              className="text-4xl font-black tracking-tight hover:text-[#00f2ff] transition-colors"
            >
              {link.name}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
