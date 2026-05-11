"use client";

import { Project } from "@/types";
import { Badge } from "@/components/atoms/Badge";
import Image from "next/image";

interface ProjectCardProps {
  project: Project;
  onClick?: () => void;
}

export function ProjectCard({ project, onClick }: ProjectCardProps) {
  return (
    <div 
      onClick={onClick}
      className={`glass-panel flex flex-col h-full space-y-5 p-6 relative overflow-hidden group transition-all duration-300 text-left ${
        onClick ? 'cursor-pointer hover:scale-[1.02] hover:shadow-xl hover:shadow-primary/10' : 'cursor-default'
      }`}
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={(e) => onClick && e.key === 'Enter' && onClick()}
    >
      {/* Background Image */}
      {project.image && (
        <>
          <div className="absolute inset-0 z-0">
            <Image
              src={project.image}
              alt={project.title}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover opacity-60 group-hover:opacity-80 transition-opacity duration-500"
            />
          </div>
          {/* Dark overlay to ensure text readability */}
          <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/70 to-background/40 z-0"></div>
        </>
      )}

      {/* Glow effect on hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent-purple/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none z-0"></div>
      
      {/* Top Border Indicator */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary via-accent-purple to-accent-pink transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500"></div>
      
      <div className="relative z-10 space-y-2">
        <div className="flex justify-between items-center">
          <span className="text-xs font-medium text-foreground/50 tracking-wider uppercase">{project.completionDate}</span>
          <Badge variant="purple" size="sm" className="shrink-0">{project.category}</Badge>
        </div>
        <h3 className="text-xl font-bold font-outfit tracking-tight group-hover:text-primary transition-colors">{project.title}</h3>
      </div>
      
      <p className="text-foreground/70 text-sm leading-relaxed flex-1 relative z-10">{project.description}</p>
      
      <div className="flex flex-col gap-4 pt-2 relative z-10 mt-auto">
        <div className="flex flex-wrap gap-1.5">
          {project.techStack.map((tech) => (
            <Badge key={tech} variant="default" size="sm">{tech}</Badge>
          ))}
        </div>
        
        {(project.link || project.github) && (
          <div className="flex gap-4 text-sm mt-2 pt-4 border-t border-card-border">
            {project.link && (
              <a href={project.link} target="_blank" rel="noopener noreferrer" className="text-primary hover:text-primary-dark transition-colors font-medium flex items-center gap-1 group/link">
                View Live 
                <span className="transform group-hover/link:translate-x-1 transition-transform">&rarr;</span>
              </a>
            )}
            {project.github && (
              <a href={project.github} target="_blank" rel="noopener noreferrer" className="text-foreground/60 hover:text-foreground transition-colors font-medium">
                GitHub
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
