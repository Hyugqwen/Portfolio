"use client";

import { useState } from "react";
import { Log } from "@/lib/markdown";
import { Badge } from "@/components/atoms/Badge";
import { ScrollReveal } from "@/components/atoms/ScrollReveal";
import { LogModal } from "@/components/organisms/LogModal";

interface LogsListProps {
  logs: Log[];
}

export function LogsList({ logs }: LogsListProps) {
  const [selectedLog, setSelectedLog] = useState<Log | null>(null);

  return (
    <div className="grid grid-cols-1 gap-8 max-w-3xl mx-auto">
      {logs.map((log, index) => (
        <ScrollReveal key={log.slug} delay={`${index * 0.1}s`}>
          <div 
            onClick={() => setSelectedLog(log)}
            className="block group cursor-pointer"
          >
            <article className="glass-panel p-8 md:p-10 hover:border-primary/50 transition-all duration-300 relative overflow-hidden h-full">
              {/* Glow effect on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent-purple/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
              
              <div className="relative z-10">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                  <div className="space-y-1">
                    <span className="text-[10px] font-bold text-primary uppercase tracking-[0.2em]">
                      {log.frontmatter.title.split(":")[0]}
                    </span>
                    <h2 className="text-2xl md:text-3xl font-bold font-outfit group-hover:text-primary transition-colors">
                      {log.frontmatter.title.includes(":") ? log.frontmatter.title.split(":")[1].trim() : log.frontmatter.title}
                    </h2>
                  </div>
                  <time className="text-xs font-medium text-foreground/40 tracking-wider uppercase shrink-0">
                    {log.frontmatter.dateRange || log.frontmatter.date}
                  </time>
                </div>
                
                <p className="text-foreground/70 leading-relaxed mb-8 text-base md:text-lg line-clamp-2">
                  {log.frontmatter.description}
                </p>
                
                <div className="flex flex-wrap gap-1.5 mt-auto">
                  {log.frontmatter.tags.map(tag => (
                    <Badge key={tag} variant="default" size="sm">{tag}</Badge>
                  ))}
                </div>
              </div>
            </article>
          </div>
        </ScrollReveal>
      ))}

      {logs.length === 0 && (
        <div className="text-center py-24 glass-panel border-dashed">
          <p className="text-lg opacity-60">No logs found. Check back later!</p>
        </div>
      )}

      {/* Log Details Modal */}
      {selectedLog && (
        <LogModal 
          log={selectedLog} 
          onClose={() => setSelectedLog(null)} 
        />
      )}
    </div>
  );
}
