'use client';
import React, { useRef } from 'react';
import { cn } from '../../../lib/utils';

interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
  spotlightColor?: string;
}

export const SpotlightCard: React.FC<SpotlightCardProps> = ({ 
  children, 
  className = '', 
  spotlightColor = 'rgba(255, 255, 255, 0.15)' 
}) => {
  const divRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!divRef.current) return;
    const rect = divRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    divRef.current.style.setProperty('--mouse-x', `${x}px`);
    divRef.current.style.setProperty('--mouse-y', `${y}px`);
    divRef.current.style.setProperty('--spotlight-color', spotlightColor);
  };

  return (
    <div 
      ref={divRef} 
      onMouseMove={handleMouseMove} 
      className={cn(
        "relative rounded-[2rem] border border-slate-100 bg-white overflow-hidden isolate shadow-sm",
        "after:content-[''] after:absolute after:inset-0 after:bg-[radial-gradient(circle_at_var(--mouse-x)_var(--mouse-y),_var(--spotlight-color),_transparent_70%)]",
        "after:opacity-0 hover:after:opacity-100 after:transition-opacity after:duration-500 after:pointer-events-none after:z-20",
        className
      )}
    >
      <div className="relative z-10 h-full w-full">
        {children}
      </div>
    </div>
  );
};
