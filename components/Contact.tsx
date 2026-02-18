
import React from 'react';
import { Phone, Mail, Send, MapPin, Linkedin, Github } from 'lucide-react';
import { Theme } from '../types';

interface ContactProps {
  theme: Theme;
}

const Contact: React.FC<ContactProps> = ({ theme }) => {
  return (
    <section id="contact" className={`py-32 px-6 transition-theme ${theme === 'dark' ? 'bg-[#0a0a0a]' : 'bg-gray-50'}`}>
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-20">
          <div>
            <span className="text-[#00f2ff] text-xs font-black uppercase tracking-[0.3em] mb-4 block">Contact</span>
            <h2 className="text-5xl md:text-7xl font-black tracking-tighter mb-10 leading-[0.9]">Ready for the <span className="text-[#00f2ff] italic">Next Evolution?</span></h2>
            <p className={`text-xl font-light mb-16 max-w-lg ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>
              Available for strategic internships and collaborative projects starting Summer 2025. 
            </p>

            <div className="space-y-4">
              <a 
                href="tel:6395979790" 
                className={`group flex items-center justify-between p-8 rounded-3xl border transition-all hover:-translate-y-1 ${
                  theme === 'dark' ? 'bg-[#111] border-white/5 hover:border-[#00f2ff]/30' : 'bg-white border-gray-100 shadow-xl hover:shadow-2xl'
                }`}
              >
                <div className="flex items-center gap-6">
                  <div className="w-12 h-12 flex items-center justify-center bg-[#00f2ff]/10 text-[#00f2ff] rounded-2xl group-hover:scale-110 transition-transform">
                    <Phone size={24} />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase font-bold tracking-widest text-gray-500 mb-1">Call Anytime</p>
                    <p className="text-xl font-bold">+91 6395979790</p>
                  </div>
                </div>
                <Send className="text-gray-500 opacity-0 group-hover:opacity-100 transition-opacity" size={20} />
              </a>

              <a 
                href="mailto:ajayupadhyayinfo26@gmail.com" 
                className={`group flex items-center justify-between p-8 rounded-3xl border transition-all hover:-translate-y-1 ${
                  theme === 'dark' ? 'bg-[#111] border-white/5 hover:border-[#00f2ff]/30' : 'bg-white border-gray-100 shadow-xl hover:shadow-2xl'
                }`}
              >
                <div className="flex items-center gap-6">
                  <div className="w-12 h-12 flex items-center justify-center bg-[#00f2ff]/10 text-[#00f2ff] rounded-2xl group-hover:scale-110 transition-transform">
                    <Mail size={24} />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase font-bold tracking-widest text-gray-500 mb-1">Write Email</p>
                    <p className="text-xl font-bold">ajayupadhyayinfo26@gmail.com</p>
                  </div>
                </div>
                <Send className="text-gray-500 opacity-0 group-hover:opacity-100 transition-opacity" size={20} />
              </a>
            </div>

            <div className="mt-12 flex gap-4">
               {[Github, Linkedin].map((Icon, idx) => (
                 <a key={idx} href="#" className={`w-14 h-14 flex items-center justify-center rounded-2xl border transition-all hover:bg-[#00f2ff] hover:text-black hover:border-[#00f2ff] ${
                   theme === 'dark' ? 'border-white/5 bg-[#111]' : 'border-gray-200 bg-white'
                 }`}>
                   <Icon size={22} />
                 </a>
               ))}
            </div>
          </div>

          <div className={`p-10 md:p-14 rounded-[3rem] border transition-all ${
            theme === 'dark' ? 'bg-[#0d0d0d] border-white/5 shadow-inner' : 'bg-white border-gray-100 shadow-2xl'
          }`}>
            <h3 className="text-3xl font-black tracking-tight mb-8">Send a Brief</h3>
            <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-500 ml-1">Identity</label>
                  <input 
                    type="text" 
                    placeholder="Jane Doe"
                    className={`w-full px-6 py-5 rounded-2xl outline-none focus:ring-2 focus:ring-[#00f2ff]/50 transition-all font-medium ${
                      theme === 'dark' ? 'bg-black text-white border-white/10' : 'bg-gray-50 text-gray-900 border-gray-200'
                    }`}
                  />
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-500 ml-1">Digital Mail</label>
                  <input 
                    type="email" 
                    placeholder="jane@company.com"
                    className={`w-full px-6 py-5 rounded-2xl outline-none focus:ring-2 focus:ring-[#00f2ff]/50 transition-all font-medium ${
                      theme === 'dark' ? 'bg-black text-white border-white/10' : 'bg-gray-50 text-gray-900 border-gray-200'
                    }`}
                  />
                </div>
              </div>
              <div className="space-y-3">
                <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-500 ml-1">Message</label>
                <textarea 
                  rows={4}
                  placeholder="What are we building together?"
                  className={`w-full px-6 py-5 rounded-2xl outline-none focus:ring-2 focus:ring-[#00f2ff]/50 transition-all font-medium resize-none ${
                    theme === 'dark' ? 'bg-black text-white border-white/10' : 'bg-gray-50 text-gray-900 border-gray-200'
                  }`}
                ></textarea>
              </div>
              <button 
                type="submit" 
                className="group w-full py-6 bg-[#00f2ff] text-black font-black uppercase tracking-[0.3em] text-xs rounded-2xl flex items-center justify-center gap-3 hover:shadow-[0_0_40px_rgba(0,242,255,0.4)] transition-all active:scale-[0.98]"
              >
                Establish Connection <Send size={16} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
