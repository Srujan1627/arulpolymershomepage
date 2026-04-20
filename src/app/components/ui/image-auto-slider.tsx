import React from 'react';
import { ImageWithFallback } from '../figma/ImageWithFallback';

interface SliderItem {
  title?: string;
  desc?: string;
  src: string;
}

interface ImageAutoSliderProps {
  items?: SliderItem[];
  images?: string[]; // Backward compatibility
  duration?: number;
}

export const ImageAutoSlider = ({ items: customItems, images: customImages, duration = 30 }: ImageAutoSliderProps) => {
  // Normalize items from either props
  const normalizedItems: SliderItem[] = customItems 
    ? customItems 
    : customImages 
      ? customImages.map(src => ({ src }))
      : [
          { src: "/images/i1.png", title: "Mining & Mineral", desc: "Industrial Solutions" },
          { src: "/images/i2.png", title: "Water Desalination", desc: "WRAS Approved" },
          { src: "/images/i3.png", title: "Power Plants", desc: "High Performance" },
          { src: "/images/i4.png", title: "Agriculture", desc: "Durable Polymers" }
        ];

  // Duplicate items for seamless loop
  const duplicatedItems = [...normalizedItems, ...normalizedItems, ...normalizedItems];

  return (
    <>
      <style>{`
        @keyframes scroll-right-infinite {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-33.33%);
          }
        }

        .infinite-scroll-v2 {
          animation: scroll-right-infinite ${duration}s linear infinite;
        }

        .scroll-container-v2 {
          mask: linear-gradient(
            90deg,
            transparent 0%,
            black 10%,
            black 90%,
            transparent 100%
          );
          -webkit-mask: linear-gradient(
            90deg,
            transparent 0%,
            black 10%,
            black 90%,
            transparent 100%
          );
        }

        .image-item-v2 {
          transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1), filter 0.6s ease;
        }

        .image-item-v2:hover {
          transform: scale(1.05) translateY(-8px);
          filter: brightness(1.1);
        }
      `}</style>
      
      <div className="w-full bg-transparent relative overflow-hidden flex items-center justify-center py-20">
        <div className="relative z-10 w-full flex items-center justify-center overflow-hidden">
          <div className="scroll-container-v2 w-full max-w-[100vw]">
            <div className="infinite-scroll-v2 flex gap-8 w-max px-10">
              {duplicatedItems.map((item, index) => (
                <div
                  key={index}
                  className="image-item-v2 group flex-shrink-0 w-64 h-[400px] md:w-80 md:h-[500px] rounded-[5px] overflow-hidden shadow-xl border border-[#00B4D8]/20 relative"
                >
                  <ImageWithFallback
                    src={item.src}
                    alt={item.title || "Gallery image"}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  {(item.title || item.desc) && (
                    <div className="absolute inset-x-0 bottom-0 p-8 bg-[#0A192F]/80 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                      {item.title && <div className="text-white font-bt-headline text-2xl uppercase tracking-tighter mb-1">{item.title}</div>}
                      {item.desc && <div className="text-[#00B4D8] font-mont-regular text-[10px] uppercase tracking-widest">{item.desc}</div>}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
