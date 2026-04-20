import React, { useEffect, useRef, ReactNode } from 'react';

interface GlowCardProps {
    children: ReactNode;
    className?: string;
    glowColor?: 'blue' | 'red';
    useGradient?: boolean;
}

const GlowCard: React.FC<GlowCardProps> = ({
    children,
    className = '',
    glowColor = 'blue',
    useGradient = false,
}) => {
    const cardRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const syncPointer = (e: PointerEvent) => {
            const { clientX: x, clientY: y } = e;
            if (cardRef.current) {
                const rect = cardRef.current.getBoundingClientRect();
                const xPos = x - rect.left;
                const yPos = y - rect.top;
                cardRef.current.style.setProperty('--x', xPos.toFixed(2));
                cardRef.current.style.setProperty('--xp', (xPos / rect.width).toFixed(2));
                cardRef.current.style.setProperty('--y', yPos.toFixed(2));
                cardRef.current.style.setProperty('--yp', (yPos / rect.height).toFixed(2));
            }
        };
        cardRef.current?.addEventListener('pointermove', syncPointer);
        return () => cardRef.current?.removeEventListener('pointermove', syncPointer);
    }, []);

    const baseColor = glowColor === 'blue' ? '210' : '0';

    const beforeAfterStyles = `
        [data-glowcard]::before,
        [data-glowcard]::after {
            pointer-events: none;
            content: "";
            position: absolute;
            inset: calc(var(--border-size) * -1);
            border: var(--border-size) solid transparent;
            border-radius: calc(var(--radius) * 1px);
            background-attachment: fixed;
            background-size: calc(100% + (2 * var(--border-size))) calc(100% + (2 * var(--border-size)));
            background-repeat: no-repeat;
            background-position: 50% 50%;
            mask: linear-gradient(transparent, transparent), linear-gradient(white, white);
            mask-clip: padding-box, border-box;
            mask-composite: intersect;
        }
        [data-glowcard]::before {
            background-image: radial-gradient(
                calc(var(--spotlight-size) * 0.75) calc(var(--spotlight-size) * 0.75) at
                calc(var(--x, 0) * 1px) calc(var(--y, 0) * 1px),
                hsl(var(--hue, 210) 100% 70% / 1), transparent 100%
            );
            filter: brightness(2);
        }
        [data-glowcard]::after {
            background-image: radial-gradient(
                calc(var(--spotlight-size) * 0.5) calc(var(--spotlight-size) * 0.5) at
                calc(var(--x, 0) * 1px) calc(var(--y, 0) * 1px),
                hsl(0 100% 100% / 1), transparent 100%
            );
        }
    `;

    const gradientBg = useGradient 
        ? 'linear-gradient(to right, #8E2435, #2D4589, #0066FF)' 
        : 'var(--backdrop, white)';

    return (
        <>
            <style dangerouslySetInnerHTML={{ __html: beforeAfterStyles }} />
            <div
                ref={cardRef}
                data-glowcard
                style={{
                    '--base': baseColor,
                    '--spread': '20',
                    '--radius': '28',
                    '--border': '2',
                    '--backdrop': useGradient ? 'transparent' : 'white',
                    '--size': '400',
                    '--border-size': 'calc(var(--border, 2) * 1px)',
                    '--spotlight-size': 'calc(var(--size, 150) * 1px)',
                    '--hue': `calc(var(--base) + (var(--xp, 0) * var(--spread)))`,
                    backgroundImage: `
                        radial-gradient(
                            var(--spotlight-size) var(--spotlight-size) at
                            calc(var(--x, 0) * 1px) calc(var(--y, 0) * 1px),
                            hsl(var(--hue, 210) 100% 70% / 0.15), transparent
                        ), ${gradientBg}`,
                    position: 'relative',
                    touchAction: 'none',
                } as React.CSSProperties}
                className={`rounded-[1.75rem] relative ${useGradient ? 'border-none text-white' : 'border border-slate-100'} shadow-2xl overflow-hidden transition-all duration-300 ${className}`}
            >
                {children}
            </div>
        </>
    );
};

export { GlowCard };
