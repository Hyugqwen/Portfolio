"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Log } from "@/lib/markdown";
import { Badge } from "@/components/atoms/Badge";

interface LogModalProps {
  log: Log;
  onClose: () => void;
}

export function LogModal({ log, onClose }: LogModalProps) {
  const [isRendered, setIsRendered] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsRendered(true);
    const timer = setTimeout(() => setIsVisible(true), 10);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleClose();
    };
    window.addEventListener("keydown", handleEsc);
    document.body.style.overflow = "hidden";
    
    return () => {
      window.removeEventListener("keydown", handleEsc);
      document.body.style.overflow = "unset";
    };
  }, []);

  const handleClose = () => {
    setIsVisible(false);
    setTimeout(onClose, 300);
  };

  if (!isRendered) return null;

  const { frontmatter } = log;

  return createPortal(
    <div 
      className="fixed inset-0 z-[9999] flex items-center justify-center p-4 sm:p-6 md:p-8"
      aria-modal="true"
      role="dialog"
    >
      {/* Backdrop */}
      <div 
        className={`absolute inset-0 bg-background/80 backdrop-blur-sm transition-opacity duration-300 ease-out ${
          isVisible ? "opacity-100" : "opacity-0"
        }`}
        onClick={handleClose}
      />

      {/* Modal Content */}
      <div 
        className={`glass-panel relative w-full max-w-4xl max-h-[90vh] overflow-hidden shadow-2xl transition-all duration-500 ease-out transform flex flex-col ${
          isVisible ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-8 scale-95"
        }`}
      >
        {/* Header Strip */}
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary via-accent-purple to-accent-pink"></div>

        {/* Close Button */}
        <button 
          onClick={handleClose}
          className="absolute top-6 right-6 z-20 p-2 rounded-full bg-background/50 hover:bg-background text-foreground/70 hover:text-foreground transition-all backdrop-blur-md border border-card-border"
          aria-label="Close modal"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>

        {/* Scrollable Content Area */}
        <div className="flex-1 overflow-y-auto p-8 md:p-12 custom-scrollbar">
          <div className="max-w-3xl mx-auto space-y-10">
            
            {/* Top Meta */}
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-primary font-bold font-outfit tracking-wider uppercase text-sm">
                  {frontmatter.title.split(":")[0]} {/* Extracts "Week 1" */}
                </span>
                <span className="text-foreground/30">•</span>
                <span className="text-foreground/60 font-medium text-sm">
                  {frontmatter.dateRange || frontmatter.date}
                </span>
              </div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold font-outfit text-gradient leading-tight">
                {frontmatter.title.includes(":") ? frontmatter.title.split(":")[1].trim() : frontmatter.title}
              </h2>
              <p className="text-lg md:text-xl text-foreground/70 italic border-l-2 border-primary/30 pl-4 py-1">
                {frontmatter.description}
              </p>
            </div>

            {/* Project & Tags */}
            <div className="flex flex-wrap items-center gap-6 py-6 border-y border-card-border/50">
              {frontmatter.project && (
                <div className="space-y-1">
                  <span className="text-[10px] uppercase tracking-widest text-foreground/40 font-bold">Project</span>
                  <div className="text-lg font-bold font-outfit text-primary">{frontmatter.project}</div>
                </div>
              )}
              <div className="space-y-2">
                <span className="text-[10px] uppercase tracking-widest text-foreground/40 font-bold block">Focus Areas</span>
                <div className="flex flex-wrap gap-1.5">
                  {frontmatter.tags.map(tag => (
                    <Badge key={tag} variant="default" size="sm">{tag}</Badge>
                  ))}
                </div>
              </div>
            </div>

            {/* Main Details Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              
              {/* Tasks Accomplished */}
              {frontmatter.tasks && frontmatter.tasks.length > 0 && (
                <div className="space-y-4">
                  <h3 className="text-xl font-bold font-outfit flex items-center gap-2">
                    <span className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center text-sm">✓</span>
                    Tasks Accomplished
                  </h3>
                  <ul className="space-y-3">
                    {frontmatter.tasks.map((task, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-foreground/80 text-sm leading-relaxed">
                        <span className="text-primary/40 mt-1 text-[10px]">◆</span>
                        {task}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Learnings */}
              {frontmatter.learnings && frontmatter.learnings.length > 0 && (
                <div className="space-y-4">
                  <h3 className="text-xl font-bold font-outfit flex items-center gap-2">
                    <span className="w-8 h-8 rounded-lg bg-accent-purple/10 text-accent-purple flex items-center justify-center text-sm">💡</span>
                    Knowledge & Skills
                  </h3>
                  <ul className="space-y-3">
                    {frontmatter.learnings.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-foreground/80 text-sm leading-relaxed">
                        <span className="text-accent-purple/40 mt-1 text-[10px]">◆</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Daily Breakdown */}
            {frontmatter.daily && frontmatter.daily.length > 0 && (
              <div className="space-y-6 pt-6">
                <h3 className="text-xl font-bold font-outfit border-b border-card-border pb-3">Daily Breakdown</h3>
                <div className="space-y-4">
                  {frontmatter.daily.map((item, idx) => (
                    <div key={idx} className="flex gap-6 group">
                      <div className="w-24 shrink-0 text-xs font-mono text-foreground/40 pt-1">{item.date}</div>
                      <div className="relative pb-4 pl-6 border-l border-card-border group-last:border-transparent">
                        <div className="absolute left-[-4.5px] top-2 w-2 h-2 rounded-full bg-card-border group-hover:bg-primary transition-colors"></div>
                        <p className="text-foreground/90 text-sm">{item.activity}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>
        </div>
        
        {/* Footer info */}
        <div className="p-4 bg-primary/5 text-center text-[10px] uppercase tracking-widest text-foreground/30 font-bold border-t border-card-border">
          Activity Log Reference • {frontmatter.date}
        </div>
      </div>
    </div>,
    document.body
  );
}
