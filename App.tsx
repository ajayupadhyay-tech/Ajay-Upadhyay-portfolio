
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import AITools from './components/AITools';
import Contact from './components/Contact';
import GalleryModal from './components/GalleryModal';
import Chatbot from './components/Chatbot';
import { Theme } from './types';

const App: React.FC = () => {
  const [theme, setTheme] = useState<Theme>('dark');
  const [isGalleryOpen, setIsGalleryOpen] = useState(false);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));
  };

  useEffect(() => {
    if (theme === 'dark') {
      document.body.style.backgroundColor = '#0a0a0a';
      document.body.classList.add('dark');
    } else {
      document.body.style.backgroundColor = '#ffffff';
      document.body.classList.remove('dark');
    }
  }, [theme]);

  return (
    <div className={`min-h-screen transition-colors duration-500 ${theme === 'dark' ? 'bg-[#0a0a0a] text-white' : 'bg-white text-gray-900'}`}>
      <Navbar 
        theme={theme} 
        toggleTheme={toggleTheme} 
        onOpenGallery={() => setIsGalleryOpen(true)} 
      />
      
      <main>
        <Hero theme={theme} />
        <About theme={theme} />
        <Projects theme={theme} />
        <AITools theme={theme} />
        <Contact theme={theme} />
      </main>

      <footer className={`py-12 text-center text-sm border-t ${theme === 'dark' ? 'border-white/5 text-gray-500' : 'border-gray-100 text-gray-400'}`}>
        <p className="mb-2">&copy; {new Date().getFullYear()} Ajay Upadhyay. No Images, Just Intelligence.</p>
        <div className="flex justify-center gap-4 text-[10px] font-bold tracking-widest uppercase">
          <span className="text-[#00f2ff]">Performance First</span>
          <span className="opacity-30">|</span>
          <span>Fully Responsive</span>
          <span className="opacity-30">|</span>
          <span className="text-[#00f2ff]">AI Driven</span>
        </div>
      </footer>

      <GalleryModal 
        isOpen={isGalleryOpen} 
        onClose={() => setIsGalleryOpen(false)} 
        theme={theme}
      />
      
      <Chatbot theme={theme} />
    </div>
  );
};

export default App;
