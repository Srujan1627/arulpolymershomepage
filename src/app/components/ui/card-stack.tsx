import React, { useState } from 'react';
import { motion, useMotionValue, useTransform, AnimatePresence } from 'framer-motion';
import { Moon, Sun, RotateCcw, Shuffle, ChevronLeft, ChevronRight } from 'lucide-react';

interface Card {
  id: number;
  src: string;
  alt: string;
  title: string;
  description: string;
}

export default function CardStack({ items }: { items?: Card[] }) {
  const initialCards: Card[] = items || [
    {
      id: 1,
      src: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500&h=300&fit=crop",
      alt: "Card 1",
      title: "Alpine Peaks",
      description: "Majestic snow-capped mountains"
    },
    {
      id: 2,
      src: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=500&h=300&fit=crop",
      alt: "Card 2",
      title: "Tropical Paradise",
      description: "Crystal clear beach waters"
    },
    {
      id: 3,
      src: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=500&h=300&fit=crop",
      alt: "Card 3",
      title: "Enchanted Forest",
      description: "Lush green wilderness"
    },
    {
      id: 4,
      src: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=500&h=300&fit=crop",
      alt: "Card 4",
      title: "Misty Valley",
      description: "Dreamy landscape photography"
    },
    {
      id: 5,
      src: "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=500&h=300&fit=crop",
      alt: "Card 5",
      title: "Starry Night",
      description: "Celestial mountain views"
    },
    {
      id: 6,
      src: "https://images.unsplash.com/photo-1511884642898-4c92249e20b6?w=500&h=300&fit=crop",
      alt: "Card 6",
      title: "Sunset Horizon",
      description: "Golden hour magic"
    },
    {
      id: 7,
      src: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=500&h=300&fit=crop",
      alt: "Card 7",
      title: "Rolling Hills",
      description: "Peaceful countryside"
    },
    {
      id: 8,
      src: "https://images.unsplash.com/photo-1475924156734-496f6cac6ec1?w=500&h=300&fit=crop",
      alt: "Card 8",
      title: "Aurora Dreams",
      description: "Northern lights spectacle"
    }
  ];

  const [cards, setCards] = useState<Card[]>(initialCards);
  const [isDark, setIsDark] = useState(false);
  const [dragDirection, setDragDirection] = useState<'up' | 'down' | null>(null);
  const [showInfo, setShowInfo] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const dragY = useMotionValue(0);
  const rotateX = useTransform(dragY, [-200, 0, 200], [15, 0, -15]);

  // Configuration
  const offset = 10;
  const scaleStep = 0.06;
  const dimStep = 0.15;
  const stiff = 170;
  const damp = 26;
  const borderRadius = 24;
  const swipeThreshold = 50;

  const spring = {
    type: 'spring' as const,
    stiffness: stiff,
    damping: damp
  };

  const moveToEnd = () => {
    setCards(prev => [...prev.slice(1), prev[0]]);
    setCurrentIndex((prev) => (prev + 1) % initialCards.length);
  };

  const moveToStart = () => {
    setCards(prev => [prev[prev.length - 1], ...prev.slice(0, -1)]);
    setCurrentIndex((prev) => (prev - 1 + initialCards.length) % initialCards.length);
  };

  const shuffleCards = () => {
    const shuffled = [...cards].sort(() => Math.random() - 0.5);
    setCards(shuffled);
  };

  const resetCards = () => {
    setCards(initialCards);
    setCurrentIndex(0);
  };

  const handleDragEnd = (_: any, info: any) => {
    const velocity = info.velocity.y;
    const offset = info.offset.y;

    if (Math.abs(offset) > swipeThreshold || Math.abs(velocity) > 500) {
      if (offset < 0 || velocity < 0) {
        setDragDirection('up');
        setTimeout(() => {
          moveToEnd();
          setDragDirection(null);
        }, 150);
      } else {
        setDragDirection('down');
        setTimeout(() => {
          moveToStart();
          setDragDirection(null);
        }, 150);
      }
    }
    dragY.set(0);
  };

  // Theme configuration
  const theme = {
    dark: {
      bg: 'bg-transparent',
      text: 'text-white',
      textSecondary: 'text-gray-400',
      toggleBg: 'bg-gray-800/80 hover:bg-gray-700/80',
      toggleBorder: 'border-gray-700',
      infoBox: 'bg-gray-900/90 border-gray-700',
      shadowCard: '0 25px 50px rgba(0, 0, 0, 0.7)',
      shadowCardBack: '0 15px 30px rgba(0, 0, 0, 0.4)',
      cardBorder: 'border-2 border-gray-700',
      controlBg: 'bg-gray-800/80 hover:bg-gray-700/80',
      cardInfoBg: 'bg-gradient-to-t from-black/80 to-transparent'
    },
    light: {
      bg: 'bg-transparent',
      text: 'text-gray-900',
      textSecondary: 'text-gray-600',
      toggleBg: 'bg-white/80 hover:bg-gray-100/80',
      toggleBorder: 'border-gray-300',
      infoBox: 'bg-white/90 border-gray-300',
      shadowCard: '0 25px 50px rgba(0, 0, 0, 0.15)',
      shadowCardBack: '0 15px 30px rgba(0, 0, 0, 0.08)',
      cardBorder: 'border-2 border-slate-100',
      controlBg: 'bg-white/80 hover:bg-gray-100/80',
      cardInfoBg: 'bg-gradient-to-t from-white/90 to-transparent'
    }
  };

  const currentTheme = isDark ? theme.dark : theme.light;

  return (
    <div className={`w-full h-full flex flex-col items-center justify-center ${currentTheme.bg} relative overflow-visible min-h-[500px]`}>
      
      {/* Top Control Bar */}
      <div className="absolute top-0 left-0 right-0 flex items-center justify-between z-30">
        <div className="flex gap-2">
          <motion.button
            onClick={resetCards}
            className={`p-2 rounded-xl ${currentTheme.controlBg} border ${currentTheme.toggleBorder} backdrop-blur-sm transition-colors duration-200`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            title="Reset"
          >
            <RotateCcw className={`w-4 h-4 ${currentTheme.text}`} />
          </motion.button>
          <motion.button
            onClick={shuffleCards}
            className={`p-2 rounded-xl ${currentTheme.controlBg} border ${currentTheme.toggleBorder} backdrop-blur-sm transition-colors duration-200`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            title="Shuffle"
          >
            <Shuffle className={`w-4 h-4 ${currentTheme.text}`} />
          </motion.button>
        </div>

        <motion.button
          onClick={() => setIsDark(!isDark)}
          className={`p-2 rounded-xl ${currentTheme.toggleBg} border ${currentTheme.toggleBorder} backdrop-blur-sm transition-colors duration-200`}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          {isDark ? (
            <Sun className="w-4 h-4 text-yellow-500" />
          ) : (
            <Moon className="w-4 h-4 text-slate-600" />
          )}
        </motion.button>
      </div>

      {/* Navigation Buttons */}
      <motion.button
        onClick={moveToStart}
        className={`absolute -left-4 top-1/2 -translate-y-1/2 p-3 rounded-full ${currentTheme.controlBg} border ${currentTheme.toggleBorder} backdrop-blur-sm transition-colors duration-200 z-20 shadow-lg`}
        whileHover={{ scale: 1.1, x: -5 }}
        whileTap={{ scale: 0.9 }}
      >
        <ChevronLeft className={`w-5 h-5 ${currentTheme.text}`} />
      </motion.button>

      <motion.button
        onClick={moveToEnd}
        className={`absolute -right-4 top-1/2 -translate-y-1/2 p-3 rounded-full ${currentTheme.controlBg} border ${currentTheme.toggleBorder} backdrop-blur-sm transition-colors duration-200 z-20 shadow-lg`}
        whileHover={{ scale: 1.1, x: 5 }}
        whileTap={{ scale: 0.9 }}
      >
        <ChevronRight className={`w-5 h-5 ${currentTheme.text}`} />
      </motion.button>

      {/* Card Stack Container */}
      <div className="relative w-full max-w-[400px] aspect-[3/4] z-10 mx-auto">
        <ul className="relative w-full h-full m-0 p-0">
          <AnimatePresence>
            {cards.map(({ id, src, alt, title, description }, i) => {
              const isFront = i === 0;
              const brightness = Math.max(0.3, 1 - i * dimStep);
              const baseZ = cards.length - i;

              return (
                <motion.li
                  key={id}
                  className={`absolute w-full h-full list-none overflow-hidden ${currentTheme.cardBorder} bg-slate-50`}
                  style={{
                    borderRadius: `${borderRadius}px`,
                    cursor: isFront ? 'grab' : 'auto',
                    touchAction: 'none',
                    boxShadow: isFront
                      ? currentTheme.shadowCard
                      : currentTheme.shadowCardBack,
                    rotateX: isFront ? rotateX : 0,
                    transformPerspective: 1000
                  }}
                  animate={{
                    top: `${i * -6}%`,
                    scale: 1 - i * scaleStep,
                    filter: `brightness(${brightness})`,
                    zIndex: baseZ,
                    opacity: dragDirection && isFront ? 0 : 1
                  }}
                  exit={{
                    opacity: 0,
                    scale: 0.8,
                    transition: { duration: 0.2 }
                  }}
                  transition={spring}
                  drag={isFront ? 'y' : false}
                  dragConstraints={{ top: 0, bottom: 0 }}
                  dragElastic={0.7}
                  onDrag={(_, info) => {
                    if (isFront) {
                      dragY.set(info.offset.y);
                    }
                  }}
                  onDragEnd={handleDragEnd}
                  whileDrag={
                    isFront
                      ? {
                          zIndex: cards.length + 1,
                          cursor: 'grabbing',
                          scale: 1.05,
                        }
                      : {}
                  }
                  onHoverStart={() => isFront && setShowInfo(true)}
                  onHoverEnd={() => setShowInfo(false)}
                >
                  <img
                    src={src}
                    alt={alt}
                    className="w-full h-full object-contain pointer-events-none select-none p-4"
                    draggable={false}
                  />
                  
                  {/* Card Info Overlay */}
                  <motion.div
                    className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-slate-900/40 to-transparent backdrop-blur-sm"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ 
                      opacity: isFront && (showInfo || !isFront) ? 1 : 0,
                      y: isFront && (showInfo || !isFront) ? 0 : 20
                    }}
                    transition={{ duration: 0.2 }}
                  >
                    <h3 className="text-slate-900 font-bt-headline text-xl uppercase tracking-tight">{title}</h3>
                    <p className="text-slate-600 text-sm font-mont-medium">{description}</p>
                  </motion.div>
                </motion.li>
              );
            })}
          </AnimatePresence>
        </ul>
      </div>

      {/* Progress Indicator */}
      <div className="mt-12 flex gap-2 z-20">
        {initialCards.map((_, i) => (
          <motion.div
            key={i}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              i === currentIndex % initialCards.length
                ? `bg-[#FF1A24] w-6`
                : `bg-slate-200 w-1.5`
            }`}
            whileHover={{ scale: 1.2 }}
          />
        ))}
      </div>
    </div>
  );
}
