
import React, { useEffect } from 'react';
import { X, Camera, MapPin } from 'lucide-react';
import { Theme } from '../types';

interface GalleryModalProps {
  isOpen: boolean;
  onClose: () => void;
  theme: Theme;
}

const IMAGES = [
  { url: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&q=80&w=1200", caption: "Dawn over the Himalayan peaks" },
  { url: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=1200", caption: "The historic Mukteshwar ridge" },
  { url: "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&q=80&w=1200", caption: "Chauli Ki Jali - Nature's sculpture" },
  { url: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&q=80&w=1200", caption: "Pine forests of Kumaon" },
  { url: "https://images.unsplash.com/photo-1472712739516-7ad2b786e1f7?auto=format&fit=crop&q=80&w=1200", caption: "Starlit nights in Almora" },
  { url: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&q=80&w=1200", caption: "Mist-covered trails" },
];

const GalleryModal: React.FC<GalleryModalProps> = ({ isOpen, onClose, theme }) => {
  useEffect(() => {
    if (isOpen) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = 'unset';
    return () => { document.body.style.overflow = 'unset'; };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8 animate-in fade-in duration-300">
      <div className="absolute inset-0 bg-black/95 backdrop-blur-xl" onClick={onClose}></div>

      <div className={`relative w-full max-w-7xl h-full max-h-[90vh] rounded-[3rem] overflow-hidden flex flex-col shadow-2xl animate-in zoom-in-95 duration-500 ${
        theme === 'dark' ? 'bg-[#0a0a0a] border border-white/10' : 'bg-white border border-gray-200'
      }`}>
        <div className={`p-8 border-b flex items-center justify-between ${theme === 'dark' ? 'border-white/5' : 'border-gray-100'}`}>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-[#00f2ff]/10 text-[#00f2ff] flex items-center justify-center">
              <MapPin size={24} />
            </div>
            <div>
              <h2 className={`text-2xl font-black tracking-tight ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>Mukteshwar Heritage</h2>
              <p className="text-[10px] font-bold text-gray-500 uppercase tracking-[0.3em]">Cinematic Mountain Gallery</p>
            </div>
          </div>
          <button onClick={onClose} className="p-3 hover:bg-white/10 rounded-full transition-colors group">
            <X size={28} className="group-hover:rotate-90 transition-transform" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-8 md:p-12 custom-scrollbar">
          <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
            {IMAGES.map((img, i) => (
              <div key={i} className="group relative rounded-3xl overflow-hidden break-inside-avoid">
                <img 
                  src={img.url} 
                  alt={img.caption} 
                  className="w-full h-auto object-cover transition-transform duration-1000 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
                  <Camera size={20} className="text-[#00f2ff] mb-3 transform translate-y-4 group-hover:translate-y-0 transition-transform" />
                  {/* Fixed: Completed the truncated caption property and closed all tags */}
                  <p className="text-white text-lg font-bold tracking-tight transform translate-y-4 group-hover:translate-y-0 transition-transform delay-75">{img.caption}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// Fixed: Added default export to resolve "no default export" error in App.tsx
export default GalleryModal;
