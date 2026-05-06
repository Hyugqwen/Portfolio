import React, { ReactNode } from 'react';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'pink' | 'green' | 'purple' | 'cyan';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  style?: React.CSSProperties;
  icon?: ReactNode;
}

export function Badge({ 
  children, 
  variant = 'default',
  size = 'md',
  className = '',
  style,
  icon
}: BadgeProps) {
  
  const sizeStyles = {
    sm: "px-2.5 py-0.5 text-[0.75rem]",
    md: "px-4 py-2 text-sm",
    lg: "px-5 py-2.5 text-base"
  };
  
  const baseStyles = `group inline-flex items-center justify-center rounded-full font-semibold tracking-wide transition-all duration-300 border backdrop-blur-md shadow-sm hover:scale-105 hover:-translate-y-[2px] cursor-default ${sizeStyles[size]}`;
  
  const variants = {
    default: "bg-primary/10 text-primary border-primary/20 hover:shadow-[0_0_15px_rgba(37,99,235,0.4)] hover:bg-primary/20",
    pink: "bg-accent-pink/10 text-accent-pink border-accent-pink/20 hover:shadow-[0_0_15px_rgba(236,72,153,0.4)] hover:bg-accent-pink/20",
    green: "bg-accent-green/10 text-accent-green border-accent-green/20 hover:shadow-[0_0_15px_rgba(16,185,129,0.4)] hover:bg-accent-green/20",
    purple: "bg-accent-purple/10 text-accent-purple border-accent-purple/20 hover:shadow-[0_0_15px_rgba(139,92,246,0.4)] hover:bg-accent-purple/20",
    cyan: "bg-accent-cyan/10 text-accent-cyan border-accent-cyan/20 hover:shadow-[0_0_15px_rgba(6,182,212,0.4)] hover:bg-accent-cyan/20",
  };

  return (
    <span className={`${baseStyles} ${variants[variant]} ${className}`} style={style}>
      {icon && (
        <span className="max-w-0 opacity-0 overflow-hidden group-hover:max-w-[24px] group-hover:opacity-100 group-hover:mr-2 transition-all duration-300 ease-out flex items-center">
          {icon}
        </span>
      )}
      <span>{children}</span>
    </span>
  );
}
