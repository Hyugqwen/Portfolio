import { getAllLogs } from "@/lib/markdown";
import { ScrollReveal } from "@/components/atoms/ScrollReveal";
import { LogsList } from "@/components/organisms/LogsList";

export const metadata = {
  title: "Logs | My Portfolio",
  description: "Weekly internship activity logs and technical documentation.",
};

export default function LogsPage() {
  const logs = getAllLogs();

  return (
    <div className="flex flex-col animate-fade-in relative">
      <div className="container mx-auto px-6 max-w-5xl pt-40 pb-24">
        {/* Header */}
        <header className="flex flex-col items-center text-center mb-16 space-y-4">
          <ScrollReveal>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-outfit text-gradient mb-2">Activity Logs</h1>
            <p className="text-lg md:text-xl text-foreground/70 max-w-2xl mx-auto">
              A weekly record of what I've learned, built, and optimized during my internship journey.
            </p>
          </ScrollReveal>
        </header>

        <LogsList logs={logs} />
      </div>
    </div>
  );
}
