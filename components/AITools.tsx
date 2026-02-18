
import React, { useState } from 'react';
import { Sparkles, BarChart3, Lightbulb, Loader2, Code2, Map, Layers } from 'lucide-react';
import { geminiService } from '../services/geminiService';
import { Theme } from '../types';

interface AIToolsProps {
  theme: Theme;
}

const AITools: React.FC<AIToolsProps> = ({ theme }) => {
  // Existing tools state
  const [skill, setSkill] = useState('');
  const [skillResult, setSkillResult] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const [interest, setInterest] = useState('');
  const [projectResult, setProjectResult] = useState('');
  const [isSuggesting, setIsSuggesting] = useState(false);

  // New tools state
  const [code, setCode] = useState('');
  const [codeResult, setCodeResult] = useState('');
  const [isMentoring, setIsMentoring] = useState(false);

  const [role, setRole] = useState('');
  const [roleResult, setRoleResult] = useState('');
  const [isMapping, setIsMapping] = useState(false);

  const [goal, setGoal] = useState('');
  const [stackResult, setStackResult] = useState('');
  const [isStacking, setIsStacking] = useState(false);

  const handleAnalyze = async () => {
    if (!skill.trim()) return;
    setIsAnalyzing(true);
    const result = await geminiService.analyzeSkill(skill);
    setSkillResult(result || '');
    setIsAnalyzing(false);
  };

  const handleSuggest = async () => {
    if (!interest.trim()) return;
    setIsSuggesting(true);
    const result = await geminiService.suggestProject(interest);
    setProjectResult(result || '');
    setIsSuggesting(false);
  };

  const handleMentor = async () => {
    if (!code.trim()) return;
    setIsMentoring(true);
    const result = await geminiService.mentorCode(code);
    setCodeResult(result || '');
    setIsMentoring(false);
  };

  const handleMap = async () => {
    if (!role.trim()) return;
    setIsMapping(true);
    const result = await geminiService.mapCareer(role);
    setRoleResult(result || '');
    setIsMapping(false);
  };

  const handleStack = async () => {
    if (!goal.trim()) return;
    setIsStacking(true);
    const result = await geminiService.recommendStack(goal);
    setStackResult(result || '');
    setIsStacking(false);
  };

  return (
    <section id="ai-tools" className="py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-20">
          <span className="text-[#00f2ff] text-xs font-black uppercase tracking-[0.3em] mb-4 block">Interactive Intelligence</span>
          <h2 className="text-5xl md:text-7xl font-black tracking-tighter">AI Playground.</h2>
          <p className={`mt-6 text-lg max-w-2xl mx-auto font-light ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
            Explore these experimental AI tools powered by Gemini 3. From skill roadmaps to code reviews.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Skill Analyzer */}
          <ToolCard 
            theme={theme}
            title="Skill Analyzer"
            icon={<BarChart3 size={24} />}
            desc="Input a technology to see its complexity and roadmap."
            placeholder="e.g. React, Docker, Python"
            value={skill}
            onChange={setSkill}
            onAction={handleAnalyze}
            isLoading={isAnalyzing}
            result={skillResult}
          />

          {/* Project Suggester */}
          <ToolCard 
            theme={theme}
            title="Idea Engine"
            icon={<Lightbulb size={24} />}
            desc="Enter an interest to get a unique project concept."
            placeholder="e.g. Fintech, Healthcare, Web3"
            value={interest}
            onChange={setInterest}
            onAction={handleSuggest}
            isLoading={isSuggesting}
            result={projectResult}
          />

          {/* Code Mentor */}
          <ToolCard 
            theme={theme}
            title="Code Mentor"
            icon={<Code2 size={24} />}
            desc="Paste a code snippet for an AI review."
            placeholder="Paste your code here..."
            isTextArea
            value={code}
            onChange={setCode}
            onAction={handleMentor}
            isLoading={isMentoring}
            result={codeResult}
          />

          {/* Career Path Mapper */}
          <ToolCard 
            theme={theme}
            title="Career Mapper"
            icon={<Map size={24} />}
            desc="Type a job role to see a 3-step growth path."
            placeholder="e.g. Senior Frontend Engineer"
            value={role}
            onChange={setRole}
            onAction={handleMap}
            isLoading={isMapping}
            result={roleResult}
          />

          {/* Tech Stack Wizard */}
          <ToolCard 
            theme={theme}
            title="Stack Wizard"
            icon={<Layers size={24} />}
            desc="Describe a project goal for a stack recommendation."
            placeholder="e.g. Real-time chat app with AI"
            value={goal}
            onChange={setGoal}
            onAction={handleStack}
            isLoading={isStacking}
            result={stackResult}
          />
        </div>
      </div>
    </section>
  );
};

interface ToolCardProps {
  theme: Theme;
  title: string;
  icon: React.ReactNode;
  desc: string;
  placeholder: string;
  value: string;
  onChange: (val: string) => void;
  onAction: () => void;
  isLoading: boolean;
  result: string;
  isTextArea?: boolean;
}

const ToolCard: React.FC<ToolCardProps> = ({ theme, title, icon, desc, placeholder, value, onChange, onAction, isLoading, result, isTextArea }) => (
  <div className={`p-8 rounded-[2.5rem] border transition-all flex flex-col ${
    theme === 'dark' ? 'bg-[#111] border-white/5 hover:border-[#00f2ff]/30' : 'bg-white border-gray-100 shadow-xl'
  }`}>
    <div className="flex items-center gap-4 mb-6">
      <div className="w-12 h-12 bg-[#00f2ff]/10 text-[#00f2ff] rounded-2xl flex items-center justify-center">
        {icon}
      </div>
      <h3 className="text-xl font-black tracking-tight">{title}</h3>
    </div>
    <div className="space-y-5 flex-1 flex flex-col">
      <p className="text-xs text-gray-500 font-bold uppercase tracking-widest">{desc}</p>
      <div className="relative">
        {isTextArea ? (
          <textarea 
            rows={3}
            placeholder={placeholder}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className={`w-full px-5 py-4 rounded-2xl outline-none focus:ring-2 focus:ring-[#00f2ff]/50 transition-all text-sm font-mono resize-none ${
              theme === 'dark' ? 'bg-black text-white border-white/10' : 'bg-gray-50 text-gray-900 border-gray-200'
            }`}
          />
        ) : (
          <input 
            type="text"
            placeholder={placeholder}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className={`w-full px-5 py-4 rounded-2xl outline-none focus:ring-2 focus:ring-[#00f2ff]/50 transition-all text-sm ${
              theme === 'dark' ? 'bg-black text-white border-white/10' : 'bg-gray-50 text-gray-900 border-gray-200'
            }`}
          />
        )}
      </div>
      <button 
        onClick={onAction}
        disabled={isLoading || !value.trim()}
        className="w-full py-4 bg-[#00f2ff] text-black font-black uppercase tracking-widest text-[10px] rounded-2xl flex items-center justify-center gap-2 transition-all hover:shadow-[0_0_30px_rgba(0,242,255,0.4)] active:scale-[0.98] disabled:opacity-50"
      >
        {isLoading ? <Loader2 className="animate-spin" size={16} /> : <Sparkles size={16} />}
        Process Request
      </button>
      {result && (
        <div className={`p-5 rounded-2xl animate-in fade-in slide-in-from-top-4 duration-500 whitespace-pre-wrap text-xs leading-relaxed border mt-auto ${
          theme === 'dark' ? 'bg-black/50 text-gray-400 border-white/5' : 'bg-[#00f2ff]/5 text-gray-700 border-[#00f2ff]/20'
        }`}>
          {result}
        </div>
      )}
    </div>
  </div>
);

export default AITools;
