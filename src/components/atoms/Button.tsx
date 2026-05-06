import React from 'react';
import Link from 'next/link';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  href?: string;
  children: React.ReactNode;
}

export function Button({ 
  variant = 'primary', 
  size = 'md', 
  className = '', 
  href,
  children, 
  ...props 
}: ButtonProps) {
  
  const baseStyles = "relative inline-flex items-center justify-center font-medium transition-all duration-300 rounded-full focus:outline-none focus:ring-2 focus:ring-primary/50 disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden group tracking-wide";
  
  const variants = {
    primary: "bg-primary text-white shadow-lg shadow-primary/30 hover:shadow-primary/50 hover:-translate-y-0.5 hover:bg-primary-dark",
    secondary: "bg-card hover:bg-card/80 text-foreground backdrop-blur-md border border-card-border hover:border-foreground/20 shadow-sm hover:-translate-y-0.5",
    outline: "border-2 border-primary/40 text-primary hover:border-primary hover:bg-primary/10 hover:-translate-y-0.5",
    ghost: "text-foreground/70 hover:text-foreground hover:bg-foreground/5"
  };
  
  const sizes = {
    sm: "px-4 py-2.5 text-sm", // Still a bit small, but better
    md: "px-6 py-3 text-base min-h-[44px]", // Guaranteed 44px
    lg: "px-8 py-4 text-lg min-h-[52px]"
  };

  const classes = `${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`;
  const content = (
    <>
      <span className="relative z-10 flex items-center gap-2">{children}</span>
      {variant === 'primary' && (
        <span className="absolute inset-0 rounded-full mix-blend-overlay opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-tr from-transparent via-white/30 to-transparent"></span>
      )}
    </>
  );

  if (href) {
    if (href.startsWith('#')) {
      return (
        <a href={href} className={classes}>
          {content}
        </a>
      );
    }
    
    return (
      <Link href={href} className={classes}>
        {content}
      </Link>
    );
  }

  return (
    <button className={classes} {...props}>
      {content}
    </button>
  );
}
