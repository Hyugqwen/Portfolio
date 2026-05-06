"use client";

import { useState, useMemo } from "react";
import projectsData from "@/data/projects.json";
import { ProjectCard } from "@/components/molecules/ProjectCard";
import { Project } from "@/types";
import { ScrollReveal } from "@/components/atoms/ScrollReveal";
import { ProjectModal } from "@/components/organisms/ProjectModal";

export default function WorkPage() {
  const [activeFilter, setActiveFilter] = useState<string>("All");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const categories = useMemo(() => {
    const cats = new Set(projectsData.map((p) => p.category));
    return ["All", ...Array.from(cats)];
  }, []);

  const filteredProjects = useMemo(() => {
    if (activeFilter === "All") return projectsData as Project[];
    return (projectsData as Project[]).filter((p) => p.category === activeFilter);
  }, [activeFilter]);

  return (
    <div className="flex flex-col relative w-full min-h-screen">
      {/* Background Glow matching the Hero Section */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-[500px] bg-primary/20 blur-[120px] rounded-full pointer-events-none -z-10 dark:bg-primary/10"></div>

      <div className="container mx-auto px-6 max-w-7xl pb-24">
        
        {/* Header Section */}
        <header className="space-y-6 text-center max-w-3xl mx-auto pt-40 pb-16 animate-slide-up">
          <h1 className="text-5xl md:text-6xl font-bold font-outfit tracking-tight">
            My <span className="text-gradient">Work</span>
          </h1>
          <p className="text-lg md:text-xl text-foreground/60 leading-relaxed">
            A showcase of systems, applications, and experiments I've built during my internships and independent studies.
          </p>
        </header>

        {/* Filter Section */}
        <ScrollReveal>
          <div className="flex justify-center mb-12">
            <div className="glass-panel p-2 rounded-full inline-flex flex-wrap gap-1 justify-center max-w-full overflow-x-auto no-scrollbar shadow-sm border border-card-border/50">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveFilter(category)}
                  className={`px-4 py-2 rounded-full text-sm font-semibold transition-all duration-300 whitespace-nowrap ${
                    activeFilter === category
                      ? "bg-primary text-white shadow-lg shadow-primary/30 scale-105"
                      : "text-foreground/70 hover:text-foreground hover:bg-foreground/5"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </ScrollReveal>

        {/* Projects Grid */}
        <ScrollReveal delay="0.1s">
          <div className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-6 gap-8 w-full mt-4 auto-rows-fr">
            {filteredProjects.map((project, index) => {
              const total = filteredProjects.length;
              let classes = "animate-slide-up h-full w-full ";
              
              // Mobile: span 1 (in a 1-col grid)
              classes += "col-span-1 ";

              // Tablet: 4 columns, 2 items per row
              const mdRemainder = total % 2;
              const isLastRowMd = index >= total - mdRemainder;
              if (isLastRowMd && mdRemainder === 1) {
                classes += "md:col-start-2 md:col-span-2 ";
              } else {
                classes += "md:col-span-2 md:col-start-auto ";
              }

              // Desktop: 6 columns, 3 items per row
              const lgRemainder = total % 3;
              const isLastRowLg = index >= total - lgRemainder;
              
              if (isLastRowLg && lgRemainder === 1) {
                classes += "lg:col-start-3 lg:col-span-2 ";
              } else if (isLastRowLg && lgRemainder === 2) {
                if (index === total - 2) {
                  classes += "lg:col-start-2 lg:col-span-2 ";
                } else {
                  classes += "lg:col-start-4 lg:col-span-2 ";
                }
              } else {
                classes += "lg:col-start-auto lg:col-span-2 ";
              }

              return (
                <div 
                  key={project.id} 
                  className={classes}
                  style={{ animationDelay: `${index * 0.15}s` }}
                >
                  <ProjectCard 
                    project={project as Project} 
                    onClick={() => setSelectedProject(project as Project)}
                  />
                </div>
              );
            })}
          </div>
        </ScrollReveal>
        
        {/* Empty State */}
        {filteredProjects.length === 0 && (
          <div className="text-center py-20 opacity-60">
            <p>No projects found for this category.</p>
          </div>
        )}
      </div>

      {/* Expanded Project Modal */}
      {selectedProject && (
        <ProjectModal 
          project={selectedProject} 
          onClose={() => setSelectedProject(null)} 
        />
      )}
    </div>
  );
}
