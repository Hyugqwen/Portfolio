import { Button } from "@/components/atoms/Button";
import { Badge } from "@/components/atoms/Badge";
import projectsData from "@/data/projects.json";
import { ProjectCard } from "@/components/molecules/ProjectCard";
import { Project } from "@/types";
import { ScrollReveal } from "@/components/atoms/ScrollReveal";
import dynamic from "next/dynamic";
import Image from "next/image";

const ImageCarousel = dynamic(() => import("@/components/molecules/ImageCarousel").then(mod => mod.ImageCarousel), {
  loading: () => <div className="w-full h-[400px] bg-card/10 animate-pulse rounded-2xl"></div>,
});
import { 
  SiFlutter, SiDart, SiReact, SiNextdotjs, SiTypescript, 
  SiTailwindcss, SiHtml5, SiCss, SiNodedotjs, SiMongodb, 
  SiDiscord, SiGithub, SiGit, SiFigma, SiCanva 
} from "react-icons/si";
import { FaRobot, FaShieldAlt } from "react-icons/fa";

export default function Home() {
  return (
    <div className="flex flex-col animate-fade-in relative w-full">
      {/* Background Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-[500px] bg-primary/20 blur-[120px] rounded-full pointer-events-none -z-10 dark:bg-primary/10"></div>

      {/* Hero Section */}
      <section className="relative flex flex-col items-center justify-center text-center pt-48 pb-32 px-6 overflow-hidden w-full min-h-screen border-b border-card-border/30">
        {/* Video Background */}
        {/* Video Background - Optimized for desktop, hidden on mobile for performance */}
        <video 
          autoPlay 
          loop 
          muted 
          playsInline 
          poster="/hero-poster.png"
          preload="none"
          className="absolute inset-0 w-full h-full object-cover -z-20 opacity-80 dark:opacity-60 hidden md:block"
        >
          <source src="/hero-bg.mp4" type="video/mp4" />
        </video>

        {/* Static Background Image - Shown on mobile for performance */}
        <div className="absolute inset-0 -z-20 md:hidden overflow-hidden">
          <Image 
            src="/hero-poster.png" 
            alt="Hero Background" 
            fill 
            priority
            className="object-cover opacity-80 dark:opacity-60"
          />
        </div>
        
        {/* Uniform Overlay for Readability */}
        <div className="absolute inset-0 bg-background/40 -z-10 pointer-events-none"></div>
        
        <div className="relative z-10 flex flex-col items-center max-w-5xl mx-auto space-y-6">
          
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold font-outfit tracking-tight max-w-4xl leading-[1.1] animate-slide-up" style={{ animationDelay: '0.2s' }}>
            Hello! I'm <span className="text-gradient">Eugene!</span>
          </h1>
          
          <div className="text-base md:text-lg text-foreground/80 max-w-2xl animate-slide-up space-y-2 mt-4" style={{ animationDelay: '0.3s' }}>
            <p className="font-bold text-foreground">Front End Developer &bull; BS Information Technology</p>
            <p className="font-medium text-foreground/90">Student Intern at Makerspace Innovhub OPC</p>
            <p className="leading-relaxed pt-2">I build digital experiences that inspire, focusing on modern web technologies, performance optimization, and beautiful user interfaces.</p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 pt-8 animate-slide-up" style={{ animationDelay: '0.4s' }}>
            <Button href="/work" variant="primary" size="lg" className="w-full sm:w-auto">View my Works</Button>
            <Button href="#about" variant="secondary" size="lg" className="w-full sm:w-auto">About Me</Button>
          </div>
        </div>
      </section>

      <div id="about" className="container mx-auto px-6 max-w-7xl pt-16 pb-24 scroll-mt-12">
        {/* About Section */}
        <ScrollReveal>
          <section className="space-y-6">
            <div className="flex flex-col items-center text-center border-b border-card-border pb-6">
            <h2 className="text-4xl font-bold font-outfit tracking-tight">About Me</h2>
            <p className="text-foreground/60 mt-2">A little bit about my background</p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-stretch">
            <div className="lg:col-span-3 glass-panel p-8 md:p-12 text-foreground/80 leading-relaxed space-y-4 text-lg h-full flex flex-col justify-center">
              <p>
                I am an IT student building high-performance digital products with a focus on structural integrity and precision. Specializing in Mobile and Frontend development, I use Flutter, Dart, and React to transform complex ideas into seamless, user-centric interfaces.            </p>
              <p>
                What sets my work apart is my background in auditing. I don't just write code that works; I engineer systems that are optimized, secure, and built to withstand scrutiny. Whether I’m styling with Tailwind CSS, ensuring type-safety with TypeScript, or deploying Next.js applications, I bring an auditor’s eye to every pixel and logic gate.            </p>
              <p>
                While I lead with the frontend, I am a versatile problem solver. From Node.js/MongoDB backends to discord.js automation, I step into the fullstack realm whenever a project demands end-to-end excellence.            </p>
            </div>
            
            <div className="lg:col-span-2">
              <ImageCarousel />
            </div>
          </div>
        </section>
        </ScrollReveal>
      </div>

      <div className="container mx-auto px-6 max-w-7xl space-y-24 pb-16">

        {/* Featured Projects */}
        <ScrollReveal>
          <section className="space-y-10 flex flex-col items-center">
            <div className="flex flex-col items-center text-center border-b border-card-border pb-6 w-full max-w-3xl">
            <h2 className="text-4xl font-bold font-outfit tracking-tight">Featured Work</h2>
            <p className="text-foreground/60 mt-2">Highlighting my flagship projects</p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 w-full">
            {projectsData.filter(project => project.id === 'sillag' || project.id === 'attendancesync').map((project) => (
              <ProjectCard key={project.id} project={project as Project} />
            ))}
          </div>
          <Button href="/work" variant="ghost" size="md" className="mt-4">View All &rarr;</Button>
        </section>
        </ScrollReveal>

        {/* Tech Stack */}
        <ScrollReveal>
          <section className="space-y-10 flex flex-col items-center">
            <div className="flex flex-col items-center text-center border-b border-card-border pb-6 w-full max-w-3xl">
            <h2 className="text-4xl font-bold font-outfit tracking-tight">Tech Stack</h2>
            <p className="text-foreground/60 mt-2">Tools and technologies I use to build digital experiences</p>
          </div>
          
            <div className="flex flex-col items-center gap-10 w-full max-w-4xl mt-4">
              
              <div className="space-y-4 text-center">
                <h3 className="text-lg font-semibold text-foreground/80 font-outfit">Mobile & Frontend</h3>
                <div className="flex flex-wrap justify-center gap-3">
                  <Badge variant="cyan" icon={<SiFlutter />}>Flutter</Badge>
                  <Badge variant="cyan" icon={<SiDart />}>Dart</Badge>
                  <Badge variant="pink" icon={<SiReact />}>React</Badge>
                  <Badge variant="pink" icon={<SiNextdotjs />}>Next.js</Badge>
                  <Badge variant="pink" icon={<SiTailwindcss />}>Tailwind CSS</Badge>
                  <Badge variant="pink" icon={<SiHtml5 />}>HTML5</Badge>
                  <Badge variant="pink" icon={<SiCss />}>CSS3</Badge>
                </div>
              </div>

              <div className="space-y-4 text-center">
                <h3 className="text-lg font-semibold text-foreground/80 font-outfit">Backend & Systems</h3>
                <div className="flex flex-wrap justify-center gap-3">
                  <Badge variant="green" icon={<SiNodedotjs />}>Node.js</Badge>
                  <Badge variant="green" icon={<SiMongodb />}>MongoDB</Badge>
                  <Badge variant="green" icon={<SiDiscord />}>Discord.js</Badge>
                </div>
              </div>

              <div className="space-y-4 text-center">
                <h3 className="text-lg font-semibold text-foreground/80 font-outfit">Tools & Methodologies</h3>
                <div className="flex flex-wrap justify-center gap-3">
                  <Badge variant="purple" icon={<SiTypescript />}>TypeScript</Badge>
                  <Badge variant="purple" icon={<SiGithub />}>GitHub</Badge>
                  <Badge variant="purple" icon={<SiGit />}>Git</Badge>
                  <Badge variant="purple" icon={<SiFigma />}>Figma</Badge>
                  <Badge variant="purple" icon={<SiCanva />}>Canva</Badge>
                  <Badge variant="purple" icon={<FaRobot />}>Claude AI</Badge>
                  <Badge variant="purple" icon={<FaShieldAlt />}>System Auditing</Badge>
                </div>
              </div>

            </div>
        </section>
        </ScrollReveal>

        {/* Live Internship Timeline */}
        <ScrollReveal>
          <section className="space-y-10 flex flex-col items-center">
            <div className="flex flex-col items-center text-center border-b border-card-border pb-6 w-full max-w-3xl">
            <h2 className="text-4xl font-bold font-outfit tracking-tight">Experience</h2>
            <p className="text-foreground/60 mt-2">My Internship Journey and Roles</p>
          </div>
          
          <div className="glass-panel p-8 md:p-12 relative overflow-hidden w-full">
            <div className="absolute top-0 right-0 w-64 h-64 bg-accent-pink/5 blur-[80px] rounded-full pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary/5 blur-[80px] rounded-full pointer-events-none"></div>
            
            <div className="w-full overflow-y-auto max-h-[400px] pr-4 custom-scrollbar">
              <div className="max-w-4xl mx-auto relative">
                <div className="absolute left-10 md:left-14 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-accent-purple to-transparent hidden md:block"></div>
                
                <div className="space-y-12 relative z-10 pb-6">
                  <div className="relative pl-0 md:pl-20 flex flex-col md:flex-row gap-4 md:gap-8 group">
                    <div className="absolute left-10 w-3 h-3 rounded-full bg-card-border -translate-x-[5px] hidden md:block group-hover:bg-accent-purple group-hover:scale-125 transition-all mt-1.5"></div>
                    <div className="text-sm font-medium text-foreground/60 w-32 shrink-0 pt-1">Feb 12, 2026</div>
                    <div>
                      <h4 className="text-2xl font-bold font-outfit">Makerspace Innovhub OPC</h4>
                      <p className="font-medium text-foreground/80 mt-1">Front End Developer &bull; Sillag</p>
                      <p className="text-foreground/70 leading-relaxed mt-3 max-w-2xl">Entered as an Intern from Urdaneta City University. Immediately assigned as a Front End Developer for the Sillag Development Team.</p>
                    </div>
                  </div>

                  <div className="relative pl-0 md:pl-20 flex flex-col md:flex-row gap-4 md:gap-8 group">
                    <div className="absolute left-10 w-3 h-3 rounded-full bg-card-border -translate-x-[5px] hidden md:block group-hover:bg-accent-purple group-hover:scale-125 transition-all mt-1.5"></div>
                    <div className="text-sm font-medium text-foreground/60 w-32 shrink-0 pt-1">Mar 19, 2026</div>
                    <div>
                      <h4 className="text-2xl font-bold font-outfit">Base Philippines Hackathon</h4>
                      <p className="font-medium text-foreground/80 mt-1">Web3 Developer &bull; Cabbage Farm</p>
                      <p className="text-foreground/70 leading-relaxed mt-3 max-w-2xl">Participated in the hackathon and developed Cabbage Farm, an innovative NFT farming game integrating Ethereum and Coinbase Wallet.</p>
                    </div>
                  </div>
                  <div className="relative pl-0 md:pl-20 flex flex-col md:flex-row gap-4 md:gap-8 group">
                    <div className="absolute left-10 w-3 h-3 rounded-full bg-card-border -translate-x-[5px] hidden md:block group-hover:bg-accent-purple group-hover:scale-125 transition-all mt-1.5"></div>
                    <div className="text-sm font-medium text-foreground/60 w-32 shrink-0 pt-1">Apr 16, 2026</div>
                    <div>
                      <h4 className="text-2xl font-bold font-outfit">Promptgraph QA</h4>
                      <p className="font-medium text-foreground/80 mt-1">Quality Assurance</p>
                      <p className="text-foreground/70 leading-relaxed mt-3 max-w-2xl">Handed over the Sillag project for deployment and was successfully onboarded into the Promptgraph team as a QA.</p>
                    </div>
                  </div>

                  <div className="relative pl-0 md:pl-20 flex flex-col md:flex-row gap-4 md:gap-8 group">
                    <div className="absolute left-10 w-3 h-3 rounded-full bg-card-border -translate-x-[5px] hidden md:block group-hover:bg-accent-purple group-hover:scale-125 transition-all mt-1.5"></div>
                    <div className="text-sm font-medium text-foreground/60 w-32 shrink-0 pt-1">Apr 21, 2026</div>
                    <div>
                      <h4 className="text-2xl font-bold font-outfit">AttendanceSync</h4>
                      <p className="font-medium text-foreground/80 mt-1">Solo Project &bull; Full Stack</p>
                      <p className="text-foreground/70 leading-relaxed mt-3 max-w-2xl">Assigned a solo project by my supervisor. Developed AttendanceSync, a Discord bot dedicated to monitoring and managing team attendance.</p>
                    </div>
                  </div>
                  
                  <div className="relative pl-0 md:pl-20 flex flex-col md:flex-row gap-4 md:gap-8 group">
                    <div className="absolute left-10 w-3 h-3 rounded-full bg-card-border -translate-x-[5px] hidden md:block group-hover:bg-accent-purple group-hover:scale-125 transition-all mt-1.5"></div>
                    <div className="text-sm font-medium text-foreground/60 w-32 shrink-0 pt-1">May 02, 2026</div>
                    <div>
                      <h4 className="text-2xl font-bold font-outfit">Portfolio Development</h4>
                      <p className="font-medium text-foreground/80 mt-1">Final Internship Requirement</p>
                      <p className="text-foreground/70 leading-relaxed mt-3 max-w-2xl">Initiated the creation of this portfolio as one of the final requirements of the internship to showcase my development journey and projects.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        </ScrollReveal>
      </div>
    </div>
  );
}
