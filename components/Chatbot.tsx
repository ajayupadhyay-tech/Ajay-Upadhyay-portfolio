
import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, User, Bot, Loader2 } from 'lucide-react';
import { Theme, ChatMessage } from '../types';
import { geminiService } from '../services/geminiService';

interface ChatbotProps {
  theme: Theme;
}

const Chatbot: React.FC<ChatbotProps> = ({ theme }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', text: "Hi! I'm Ajay's AI assistant. Ask me anything about his work, skills, or how to contact him!" }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsLoading(true);

    const history = messages.map(m => ({
      role: m.role,
      parts: [{ text: m.text }]
    }));

    const response = await geminiService.getChatResponse(userMsg, history);
    
    setMessages(prev => [...prev, { role: 'model', text: response }]);
    setIsLoading(false);
  };

  return (
    <>
      {/* Trigger Button */}
      <button 
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-8 right-8 w-16 h-16 rounded-full flex items-center justify-center shadow-2xl z-[60] transition-all hover:scale-110 active:scale-95 ${
          isOpen ? 'scale-0 opacity-0' : 'scale-100 opacity-100'
        } ${theme === 'dark' ? 'bg-[#00f2ff] text-black' : 'bg-[#00f2ff] text-black'}`}
      >
        <MessageSquare size={28} />
        <span className="absolute -top-1 -right-1 flex h-4 w-4">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-black opacity-75"></span>
          <span className="relative inline-flex rounded-full h-4 w-4 bg-black"></span>
        </span>
      </button>

      {/* Chat Window */}
      <div className={`fixed bottom-8 right-8 w-[90vw] md:w-[400px] h-[600px] z-[70] flex flex-col transition-all duration-500 origin-bottom-right ${
        isOpen ? 'scale-100 opacity-100' : 'scale-0 opacity-0 pointer-events-none'
      } ${theme === 'dark' ? 'glass shadow-2xl rounded-3xl' : 'bg-white shadow-2xl rounded-3xl border border-gray-100'}`}>
        
        {/* Header */}
        <div className={`p-6 flex items-center justify-between border-b ${
          theme === 'dark' ? 'border-white/5' : 'border-gray-100'
        }`}>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#00f2ff]/20 flex items-center justify-center text-[#00f2ff]">
              <Bot size={24} />
            </div>
            <div>
              <h3 className={`font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>Ajay's AI</h3>
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-green-500"></div>
                <span className="text-[10px] uppercase font-bold text-gray-500">Online</span>
              </div>
            </div>
          </div>
          <button onClick={() => setIsOpen(false)} className="p-2 hover:bg-black/10 rounded-full transition-colors">
            <X size={20} />
          </button>
        </div>

        {/* Messages */}
        <div 
          ref={scrollRef}
          className="flex-1 overflow-y-auto p-6 space-y-4 custom-scrollbar"
        >
          {messages.map((m, i) => (
            <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[80%] p-4 rounded-2xl flex gap-3 ${
                m.role === 'user' 
                  ? 'bg-[#00f2ff] text-black rounded-tr-none' 
                  : (theme === 'dark' ? 'bg-white/5 text-gray-200 rounded-tl-none' : 'bg-gray-100 text-gray-800 rounded-tl-none')
              }`}>
                {m.role === 'model' && <Bot size={18} className="shrink-0 mt-1 opacity-50" />}
                <p className="text-sm leading-relaxed">{m.text}</p>
                {m.role === 'user' && <User size={18} className="shrink-0 mt-1 opacity-50" />}
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex justify-start">
              <div className={`max-w-[80%] p-4 rounded-2xl rounded-tl-none flex items-center gap-2 ${
                theme === 'dark' ? 'bg-white/5 text-gray-400' : 'bg-gray-100 text-gray-500'
              }`}>
                <Loader2 size={16} className="animate-spin" />
                <span className="text-sm">Thinking...</span>
              </div>
            </div>
          )}
        </div>

        {/* Input */}
        <div className={`p-4 border-t ${theme === 'dark' ? 'border-white/5' : 'border-gray-100'}`}>
          <div className={`flex items-center gap-2 p-2 rounded-2xl ${
            theme === 'dark' ? 'bg-black/50' : 'bg-gray-50'
          }`}>
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Ask about Ajay..."
              className="flex-1 bg-transparent px-2 py-1 outline-none text-sm"
            />
            <button 
              onClick={handleSend}
              disabled={isLoading || !input.trim()}
              className="p-2 bg-[#00f2ff] text-black rounded-xl hover:scale-105 active:scale-95 disabled:opacity-50 transition-all"
            >
              <Send size={18} />
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Chatbot;
