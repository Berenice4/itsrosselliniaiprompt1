import React, { useState } from 'react';
import { SLIDES } from '../constants';
import { Menu, X, Book, PanelLeftClose, PanelLeftOpen } from 'lucide-react';

interface SidebarProps {
  activeId: string;
  onToggleGlossary: () => void;
  isOpen: boolean;
  onToggle: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeId, onToggleGlossary, isOpen, onToggle }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const scrollToSlide = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <>
      {/* Desktop Left Book Index */}
      <nav className={`
        fixed left-0 top-0 bottom-0 w-64 bg-slate-950/80 backdrop-blur-md border-r border-white/5 
        flex-col z-40 overflow-hidden transition-transform duration-300
        hidden xl:flex
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        
        {/* Header */}
        <div className="p-6 border-b border-white/5 flex items-center justify-between">
             <div className="flex items-center gap-3">
                 <div className="w-8 h-8 bg-accent/10 rounded border border-accent/20 flex items-center justify-center">
                    <Book className="w-4 h-4 text-accent" />
                 </div>
                 <span className="font-bold text-white tracking-widest text-sm uppercase">Index</span>
             </div>
             <button 
                onClick={onToggle}
                className="p-1.5 hover:bg-white/10 rounded-lg text-slate-400 hover:text-white transition-colors"
                title="Hide Index"
             >
               <PanelLeftClose size={18} />
             </button>
        </div>

        {/* Scrollable List */}
        <div className="flex-1 overflow-y-auto py-4 px-4 space-y-1 scrollbar-thin scrollbar-thumb-slate-800">
            {SLIDES.map((slide, index) => (
            <button
                key={slide.id}
                onClick={() => scrollToSlide(slide.id)}
                className={`w-full text-left px-4 py-3 rounded-lg text-sm transition-all duration-200 group flex items-start gap-3 ${activeId === slide.id ? 'bg-accent/10 text-white border border-accent/20 shadow-[0_0_15px_rgba(14,165,233,0.1)]' : 'text-slate-500 hover:text-slate-300 hover:bg-white/5'}`}
            >
                <span className={`font-mono text-xs mt-0.5 ${activeId === slide.id ? 'text-accent' : 'text-slate-600'}`}>
                    {(index + 1).toString().padStart(2, '0')}
                </span>
                <span className="font-medium leading-tight truncate">
                   {slide.title}
                </span>
            </button>
            ))}
        </div>

        {/* Footer Actions */}
        <div className="p-4 border-t border-white/5 bg-slate-900/30">
            <button
                onClick={onToggleGlossary}
                className="w-full py-3 px-4 bg-slate-900 hover:bg-slate-800 border border-slate-700 hover:border-accent/50 rounded-lg text-slate-400 hover:text-white transition-all flex items-center justify-center gap-2 group"
            >
                <Book size={16} className="group-hover:text-accent transition-colors" />
                <span className="text-xs font-mono font-bold uppercase tracking-wider">Glossario</span>
            </button>
        </div>
      </nav>

      {/* Desktop Toggle Button (Visible when sidebar is closed) */}
      <button 
        onClick={onToggle}
        className={`
            fixed top-4 left-4 z-40 p-2 bg-slate-900/90 backdrop-blur-md text-slate-300 hover:text-white rounded-lg border border-slate-700 hover:border-accent/50 transition-all duration-300 shadow-lg
            hidden xl:flex
            ${isOpen ? 'opacity-0 pointer-events-none -translate-x-full' : 'opacity-100 translate-x-0'}
        `}
        title="Show Index"
      >
        <PanelLeftOpen size={24} />
      </button>

      {/* Mobile Menu Button */}
      <button 
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        className="xl:hidden fixed top-4 left-4 z-50 p-2 bg-slate-900/90 backdrop-blur-md text-white rounded-lg border border-slate-700"
      >
        {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Mobile Overlay Menu */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-slate-950/95 backdrop-blur-xl flex flex-col xl:hidden">
          <div className="p-6 border-b border-white/10 mt-12">
            <h2 className="text-xl font-bold text-white font-mono uppercase tracking-widest">Index</h2>
          </div>
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {SLIDES.map((slide, index) => (
              <button
                key={slide.id}
                onClick={() => scrollToSlide(slide.id)}
                className={`w-full text-left text-lg font-medium transition-colors flex gap-4 ${activeId === slide.id ? 'text-accent' : 'text-slate-400'}`}
              >
                <span className="font-mono text-sm opacity-50 mt-1">{(index + 1).toString().padStart(2, '0')}</span>
                {slide.title}
              </button>
            ))}
          </div>
          <div className="p-6 border-t border-white/10">
             <button
                onClick={() => {
                    setIsMobileMenuOpen(false);
                    onToggleGlossary();
                }}
                className="w-full py-4 bg-accent/10 border border-accent/20 rounded-xl text-accent font-bold uppercase tracking-widest flex items-center justify-center gap-2"
            >
                <Book size={20} />
                Glossario
            </button>
          </div>
        </div>
      )}
    </>
  );
};