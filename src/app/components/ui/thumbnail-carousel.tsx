import React, { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, animate } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const items = [
  { id: 1, url: '/images/csr1.jpeg', title: 'CSR Initiative 1' },
  { id: 2, url: '/images/csr2.jpeg', title: 'CSR Initiative 2' },
  { id: 3, url: '/images/csr3.jpeg', title: 'CSR Initiative 3' },
  { id: 4, url: '/images/csr4.jpeg', title: 'CSR Initiative 4' },
  { id: 5, url: '/images/csr5.jpeg', title: 'CSR Initiative 5' },
  { id: 6, url: '/images/csr6.jpeg', title: 'CSR Initiative 6' },
  { id: 7, url: '/images/csr7.jpeg', title: 'CSR Initiative 7' },
  { id: 8, url: '/images/csr8.jpeg', title: 'CSR Initiative 8' },
  { id: 9, url: '/images/csr9.jpeg', title: 'CSR Initiative 9' },
  { id: 10, url: '/images/csr10.jpeg', title: 'CSR Initiative 10' },
  { id: 11, url: '/images/csr11.jpeg', title: 'CSR Initiative 11' },
  { id: 12, url: '/images/csr12.jpeg', title: 'CSR Initiative 12' },
  { id: 13, url: '/images/csr13.jpeg', title: 'CSR Initiative 13' },
  { id: 14, url: '/images/csr14.jpeg', title: 'CSR Initiative 14' },
];

const FULL_WIDTH_PX = 120;
const COLLAPSED_WIDTH_PX = 35;
const GAP_PX = 8; // Increased gap for better look
const MARGIN_PX = 2;

function Thumbnails({ index, setIndex }: { index: number, setIndex: (i: number) => void }) {
  const thumbnailsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (thumbnailsRef.current) {
      let scrollPosition = 0;
      for (let i = 0; i < index; i++) {
        scrollPosition += COLLAPSED_WIDTH_PX + GAP_PX;
      }

      scrollPosition += MARGIN_PX;

      const containerWidth = thumbnailsRef.current.offsetWidth;
      const centerOffset = containerWidth / 2 - FULL_WIDTH_PX / 2;
      scrollPosition -= centerOffset;

      thumbnailsRef.current.scrollTo({
        left: scrollPosition,
        behavior: 'smooth',
      });
    }
  }, [index]);

  return (
    <div
      ref={thumbnailsRef}
      className='overflow-x-auto pb-4 scroll-smooth'
      style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
    >
      <style>{`
        .overflow-x-auto::-webkit-scrollbar {
          display: none;
        }
      `}</style>
      <div className='flex gap-2 h-20' style={{ width: 'fit-content' }}>
        {items.map((item, i) => (
          <motion.button
            key={item.id}
            onClick={() => setIndex(i)}
            initial={false}
            animate={i === index ? 'active' : 'inactive'}
            variants={{
              active: {
                width: FULL_WIDTH_PX,
                marginLeft: MARGIN_PX,
                marginRight: MARGIN_PX,
              },
              inactive: {
                width: COLLAPSED_WIDTH_PX,
                marginLeft: 0,
                marginRight: 0,
              },
            }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className='relative shrink-0 h-full overflow-hidden rounded-[5px] border border-[#00B4D8]/20'
          >
            <img
              src={item.url}
              alt={item.title}
              className='w-full h-full object-cover pointer-events-none select-none grayscale-0'
              draggable={false}
            />
          </motion.button>
        ))}
      </div>
    </div>
  );
}

export default function ThumbnailCarousel() {
  const [index, setIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const x = useMotionValue(0);

  useEffect(() => {
    if (!isDragging && containerRef.current) {
      const containerWidth = containerRef.current.offsetWidth || 1;
      const targetX = -index * containerWidth;

      animate(x, targetX, {
        type: 'spring',
        stiffness: 300,
        damping: 30,
      });
    }
  }, [index, x, isDragging]);

  return (
    <div className='w-full max-w-5xl mx-auto p-4 lg:p-6'>
      <div className='flex flex-col gap-6'>
        {/* Main Carousel */}
        <div className='relative overflow-hidden rounded-[5px] bg-[#E0F7FA]/30 border border-[#00B4D8]/20 shadow-sm' ref={containerRef}>
          <motion.div
            className='flex'
            drag='x'
            dragElastic={0.2}
            dragMomentum={false}
            onDragStart={() => setIsDragging(true)}
            onDragEnd={(e, info) => {
              setIsDragging(false);
              const containerWidth = containerRef.current?.offsetWidth || 1;
              const offset = info.offset.x;
              const velocity = info.velocity.x;

              let newIndex = index;

              // If fast swipe, use velocity
              if (Math.abs(velocity) > 500) {
                newIndex = velocity > 0 ? index - 1 : index + 1;
              }
              // Otherwise use offset threshold (30% of container width)
              else if (Math.abs(offset) > containerWidth * 0.3) {
                newIndex = offset > 0 ? index - 1 : index + 1;
              }

              // Clamp index
              newIndex = Math.max(0, Math.min(items.length - 1, newIndex));
              setIndex(newIndex);
            }}
            style={{ x }}
          >
            {items.map((item) => (
              <div key={item.id} className='shrink-0 w-full h-[300px] md:h-[500px]'>
                <img
                  src={item.url}
                  alt={item.title}
                  className='w-full h-full object-contain select-none pointer-events-none drop-shadow-2xl'
                  draggable={false}
                />
              </div>
            ))}
          </motion.div>

          {/* Previous Button */}
          <motion.button
            disabled={index === 0}
            onClick={() => setIndex((i) => Math.max(0, i - 1))}
            className={`absolute left-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full flex items-center justify-center shadow-2xl transition-all z-10 border border-white/20 backdrop-blur-md
              ${
                index === 0
                  ? 'opacity-0 scale-50 cursor-not-allowed'
                  : 'bg-white/90 text-[#00B4D8] hover:scale-110 hover:bg-white'
              }`}
          >
            <ChevronLeft className='w-6 h-6' strokeWidth={3} />
          </motion.button>

          {/* Next Button */}
          <motion.button
            disabled={index === items.length - 1}
            onClick={() => setIndex((i) => Math.min(items.length - 1, i + 1))}
            className={`absolute right-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full flex items-center justify-center shadow-2xl transition-all z-10 border border-white/20 backdrop-blur-md
              ${
                index === items.length - 1
                  ? 'opacity-0 scale-50 cursor-not-allowed'
                  : 'bg-white/90 text-[#00B4D8] hover:scale-110 hover:bg-white'
              }`}
          >
            <ChevronRight className='w-6 h-6' strokeWidth={3} />
          </motion.button>

          {/* Image Counter */}
          <div className='absolute bottom-8 left-1/2 -translate-x-1/2 bg-black/40 backdrop-blur-md text-white px-6 py-2 rounded-full text-xs font-bt-bold uppercase tracking-widest border border-white/10'>
            {index + 1} <span className='mx-2 opacity-40'>/</span> {items.length}
          </div>
        </div>

        <Thumbnails index={index} setIndex={setIndex} />
      </div>
    </div>
  );
}
