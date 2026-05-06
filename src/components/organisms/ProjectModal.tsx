"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { Project } from "@/types";
import { Badge } from "@/components/atoms/Badge";

interface ProjectModalProps {
  project: Project;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [isRendered, setIsRendered] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  // Mount animation
  useEffect(() => {
    setIsRendered(true);
    const timer = setTimeout(() => setIsVisible(true), 10);
    return () => clearTimeout(timer);
  }, []);

  // Handle escape key
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleClose();
    };
    window.addEventListener("keydown", handleEsc);
    // Prevent body scroll when modal is open
    document.body.style.overflow = "hidden";
    
    return () => {
      window.removeEventListener("keydown", handleEsc);
      document.body.style.overflow = "unset";
    };
  }, []);

  const handleClose = () => {
    setIsVisible(false);
    setTimeout(onClose, 300); // Wait for transition before unmounting
  };

  if (!isRendered) return null;

  return createPortal(
    <div 
      className="fixed inset-0 z-[9999] flex items-center justify-center p-4 sm:p-6 md:p-12"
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
        className={`glass-panel relative w-full max-w-4xl max-h-[90vh] flex flex-col md:flex-row overflow-hidden shadow-2xl transition-all duration-500 ease-out transform ${
          isVisible ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-8 scale-95"
        }`}
      >
        {/* Close Button */}
        <button 
          onClick={handleClose}
          className="absolute top-4 right-4 z-20 p-2 rounded-full bg-background/50 hover:bg-background text-foreground/70 hover:text-foreground transition-all backdrop-blur-md border border-card-border"
          aria-label="Close modal"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>

        {/* Left/Top Area: Image */}
        {project.image && (
          <div className="relative w-full h-48 md:h-auto md:w-2/5 shrink-0 bg-primary/5">
            <Image
              src={project.image}
              alt={project.title}
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent md:bg-gradient-to-r"></div>
          </div>
        )}

        {/* Right/Bottom Area: Content */}
        <div className="flex-1 overflow-y-auto p-6 md:p-10 custom-scrollbar relative z-10">
          <div className="space-y-6">
            
            {/* Header */}
            <div>
              <div className="text-sm font-medium text-foreground/50 tracking-wider uppercase mb-2">
                {project.completionDate}
              </div>
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <Badge variant="purple">{project.category}</Badge>
                {project.role && (
                  <Badge variant="default" className="border-primary/30 text-primary/90 bg-primary/5">
                    Role: {project.role}
                  </Badge>
                )}
              </div>
              <h2 className="text-3xl md:text-4xl font-bold font-outfit text-gradient leading-tight">{project.title}</h2>
            </div>

            {/* Description */}
            <div className="prose prose-invert max-w-none text-foreground/80 leading-relaxed">
              <p>{project.longDescription || project.description}</p>
            </div>

            {/* Contribution List */}
            {project.contribution && project.contribution.length > 0 && (
              <div>
                <h3 className="text-lg font-semibold font-outfit mb-3 text-foreground">Contribution</h3>
                <ul className="space-y-2">
                  {project.contribution.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-foreground/70 text-sm md:text-base">
                      <span className="text-primary mt-1 text-xs">◆</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Tech Stack */}
            <div>
              <h3 className="text-lg font-semibold font-outfit mb-3 text-foreground">Technologies</h3>
              <div className="flex flex-wrap gap-1.5">
                {project.techStack.map((tech) => (
                  <Badge key={tech} variant="default" size="sm">{tech}</Badge>
                ))}
              </div>
            </div>

            {/* Links */}
            {(project.link || project.github) && (
              <div className="pt-6 mt-6 border-t border-card-border flex flex-wrap gap-4">
                {project.link && (
                  <a 
                    href={project.link} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="px-6 py-2.5 rounded-full bg-primary text-white font-medium hover:bg-primary-dark transition-colors shadow-lg shadow-primary/25 flex items-center gap-2 group"
                  >
                    View Live Project
                    <span className="transform group-hover:translate-x-1 transition-transform">&rarr;</span>
                  </a>
                )}
                {project.github && (
                  <a 
                    href={project.github} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="px-6 py-2.5 rounded-full bg-card hover:bg-card-border border border-card-border text-foreground transition-colors font-medium"
                  >
                    View Source Code
                  </a>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
