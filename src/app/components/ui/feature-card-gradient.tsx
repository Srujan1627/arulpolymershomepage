import React, { useId } from "react";

interface FeatureCardGradientProps {
  title?: string;
  description?: string;
  icon?: React.ReactNode;
  className?: string;
  size?: number;
  color?: string;
}

export function FeatureCardGradient({ title, description, icon, className, size, color }: FeatureCardGradientProps) {
  const hasContent = title || description || icon;
  
  if (!hasContent) {
    return <Grid size={size} color={color} className={className} />;
  }

  return (
    <div
      className={`relative bg-white p-10 rounded-[3rem] overflow-hidden border border-slate-100 ${className}`}
    >
      <Grid size={size} color={color} />
      <div className="relative z-20">
        {icon && (
          <div className="w-14 h-14 rounded-2xl bg-white border border-slate-100 flex items-center justify-center text-[#0066FF] mb-8 shadow-sm">
            {icon}
          </div>
        )}
        {title && (
          <p className="text-2xl font-bt-headline text-black uppercase tracking-tight">
            {title}
          </p>
        )}
        {description && (
          <p className="text-slate-500 mt-4 text-xs font-mont-regular leading-relaxed">
            {description}
          </p>
        )}
        <div className="h-0.5 w-full bg-[#E31E24]/10 mt-8" />
      </div>
    </div>
  );
}

export const Grid = ({
  pattern,
  size,
  color,
  className,
}: {
  pattern?: number[][];
  size?: number;
  color?: string;
  className?: string;
}) => {
  const p = pattern ?? [
    [Math.floor(Math.random() * 4) + 7, Math.floor(Math.random() * 6) + 1],
    [Math.floor(Math.random() * 4) + 7, Math.floor(Math.random() * 6) + 1],
    [Math.floor(Math.random() * 4) + 7, Math.floor(Math.random() * 6) + 1],
    [Math.floor(Math.random() * 4) + 7, Math.floor(Math.random() * 6) + 1],
    [Math.floor(Math.random() * 4) + 7, Math.floor(Math.random() * 6) + 1],
  ];
  return (
    <div className={`pointer-events-none absolute left-1/2 top-0 -ml-20 -mt-2 h-full w-full [mask-image:linear-gradient(white,transparent)] ${className}`}>
      <div className="absolute inset-0 bg-gradient-to-r [mask-image:radial-gradient(farthest-side_at_top,white,transparent)] dark:from-zinc-900/30 from-zinc-100/30 to-zinc-300/30 dark:to-zinc-900/30 opacity-100">
        <GridPattern
          width={size ?? 20}
          height={size ?? 20}
          x="-12"
          y="4"
          squares={p}
          className={`absolute inset-0 h-full w-full ${color === 'white' ? 'stroke-white/10 fill-white/10' : 'stroke-slate-200 fill-slate-100/50'} opacity-100`}
        />
      </div>
    </div>
  );
};

export function GridPattern({ width, height, x, y, squares, ...props }: any) {
  const patternId = useId();

  return (
    <svg aria-hidden="true" {...props}>
      <defs>
        <pattern
          id={patternId}
          width={width}
          height={height}
          patternUnits="userSpaceOnUse"
          x={x}
          y={y}
        >
          <path d={`M.5 ${height}V.5H${width}`} fill="none" />
        </pattern>
      </defs>
      <rect
        width="100%"
        height="100%"
        strokeWidth={0}
        fill={`url(#${patternId})`}
      />
      {squares && (
        <svg x={x} y={y} className="overflow-visible">
          {squares.map(([x, y]: any) => (
            <rect
              strokeWidth="0"
              key={`${x}-${y}`}
              width={width + 1}
              height={height + 1}
              x={x * width}
              y={y * height}
              className="animate-[pulse_4s_easeInOut_infinite] fill-slate-200"
            />
          ))}
        </svg>
      )}
    </svg>
  );
}
