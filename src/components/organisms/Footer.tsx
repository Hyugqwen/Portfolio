import Link from "next/link";

export function Footer() {
  return (
    <footer className="relative mt-20 pt-20 pb-10 border-t border-card-border overflow-hidden">
      {/* Background ambient glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[50vw] h-[50vw] bg-primary/5 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          
          {/* Brand Column */}
          <div className="md:col-span-2 space-y-6">
            <Link href="/" className="text-2xl font-bold font-outfit tracking-tight text-gradient inline-block">
              Eugene.
            </Link>
            <p className="text-foreground/60 max-w-sm leading-relaxed text-lg">
              Front End Developer and Information Technology student specializing in building premium, user-centric web experiences.
            </p>
          </div>

          {/* Navigation Column */}
          <div className="space-y-6">
            <h4 className="text-sm font-bold uppercase tracking-widest text-foreground/40">Portfolio</h4>
            <ul className="space-y-4">
              <li>
                <Link href="/" className="text-foreground/70 hover:text-primary transition-colors">Home</Link>
              </li>
              <li>
                <Link href="/work" className="text-foreground/70 hover:text-primary transition-colors">Work Showcase</Link>
              </li>
              <li>
                <Link href="/logs" className="text-foreground/70 hover:text-primary transition-colors">Activity Logs</Link>
              </li>
            </ul>
          </div>

          {/* Contact Column */}
          <div className="space-y-6">
            <h4 className="text-sm font-bold uppercase tracking-widest text-foreground/40">Get in Touch</h4>
            <ul className="space-y-4">
              <li className="flex flex-col">
                <span className="text-xs text-foreground/40 mb-1">Email</span>
                <a href="mailto:eugenejack.velasco@gmail.com" className="text-foreground/70 hover:text-primary transition-colors break-all">
                  eugenejackbuquidvelasco@gmail.com
                </a>
              </li>
              <li className="flex flex-col">
                <span className="text-xs text-foreground/40 mb-1">Phone</span>
                <span className="text-foreground/70">+63 961 835 6381</span>
              </li>
              <li className="flex flex-col">
                <span className="text-xs text-foreground/40 mb-1">Socials</span>
                <div className="flex gap-4 mt-1">
                  <a 
                    href="https://github.com/Hyugqwen" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full glass-panel flex items-center justify-center hover:border-primary/50 hover:text-primary transition-all"
                    aria-label="GitHub"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
                  </a>
                  <a 
                    href="https://www.linkedin.com/in/eugene-jack-velasco-6598703b6" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full glass-panel flex items-center justify-center hover:border-primary/50 hover:text-primary transition-all"
                    aria-label="LinkedIn"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
                  </a>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-card-border/50 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-foreground/40 font-medium">
          <p>&copy; {new Date().getFullYear()} Eugene Jack Velasco. All rights reserved.</p>
          <div className="flex gap-6 uppercase tracking-widest text-[10px]">
            <span>Next.js 15</span>
            <span>Tailwind CSS 4</span>
            <span>TypeScript</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
