import React from "react"
import { Swiper, SwiperSlide } from "swiper/react"

import "swiper/css"
import "swiper/css/effect-coverflow"
import "swiper/css/pagination"
import "swiper/css/navigation"
import { SparklesIcon } from "lucide-react"
import {
  Autoplay,
  EffectCoverflow,
  Navigation,
  Pagination,
} from "swiper/modules"

import { Badge } from "./badge"

interface CarouselProps {
  images: { src: string; alt: string; title?: string; desc?: string }[]
  autoplayDelay?: number
  showPagination?: boolean
  showNavigation?: boolean
}

export const CardCarousel: React.FC<CarouselProps> = ({
  images,
  autoplayDelay = 1500,
  showPagination = true,
  showNavigation = true,
}) => {
  const css = `
  .swiper {
    width: 100%;
    padding-bottom: 50px;
    padding-top: 20px;
  }
  
  .swiper-slide {
    background-position: center;
    background-size: cover;
    width: 320px;
    height: 450px;
    border-radius: 24px;
    overflow: hidden;
  }
  
  .swiper-slide img {
    display: block;
    width: 100%;
    height: 100%;
    object-cover: cover;
  }
  
  .swiper-3d .swiper-slide-shadow-left {
    background-image: none;
  }
  .swiper-3d .swiper-slide-shadow-right{
    background: none;
  }

  .swiper-pagination-bullet-active {
    background: #0066FF !important;
  }
  `
  return (
    <section className="w-full">
      <style>{css}</style>
      <div className="mx-auto w-full max-w-6xl rounded-[32px] border border-black/5 p-4 shadow-sm bg-white/50 backdrop-blur-sm">
        <div className="relative mx-auto flex w-full flex-col rounded-[24px] border border-black/5 bg-slate-50/50 p-4 shadow-sm md:items-start md:rounded-b-[20px] md:rounded-t-[40px]">
          <Badge
            variant="outline"
            className="absolute left-6 top-8 rounded-full border border-[#0066FF]/20 bg-white/80 text-[#0066FF] py-1 px-4"
          >
            <SparklesIcon className="w-4 h-4 mr-2 fill-[#0066FF]/20" />
            Core Market Sectors
          </Badge>
          
          <div className="flex flex-col justify-center pb-8 pl-4 pt-16 md:items-start">
            <h3 className="text-3xl md:text-4xl opacity-90 font-bt-bold tracking-tight text-[#0066FF] uppercase">
              Industries We Serve
            </h3>
            <p className="text-slate-500 font-mont-regular mt-2">Precision rubber solutions for global industrial leaders.</p>
          </div>

          <div className="flex w-full items-center justify-center gap-4">
            <div className="w-full">
              <Swiper
                spaceBetween={30}
                autoplay={{
                  delay: autoplayDelay,
                  disableOnInteraction: false,
                }}
                effect={"coverflow"}
                grabCursor={true}
                centeredSlides={true}
                loop={true}
                slidesPerView={"auto"}
                coverflowEffect={{
                  rotate: 5,
                  stretch: 0,
                  depth: 100,
                  modifier: 2.5,
                  slideShadows: false
                }}
                pagination={showPagination ? { clickable: true } : false}
                navigation={
                  showNavigation
                }
                modules={[EffectCoverflow, Autoplay, Pagination, Navigation]}
              >
                {images.map((image, index) => (
                  <SwiperSlide key={index} className="shadow-2xl">
                    <div className="relative group h-full w-full">
                      <img
                        src={image.src}
                        className="size-full rounded-3xl object-cover transition-transform duration-700 group-hover:scale-110"
                        alt={image.alt}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-8 text-white">
                         <h4 className="text-xl font-bt-bold uppercase tracking-tight mb-2">{image.title}</h4>
                         <p className="text-xs font-mont-regular text-white/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                            {image.desc}
                         </p>
                      </div>
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
