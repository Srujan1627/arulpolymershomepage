import React from 'react';
import { motion } from 'framer-motion';

export function HeroVideo() {
    return (
        <section className="relative w-full h-auto aspect-video md:h-[100vh] overflow-hidden bg-black group">
            {/* Background Video */}
            <video
                autoPlay
                loop
                muted
                playsInline
                className="absolute inset-0 w-full h-full object-cover"
            >
                <source src="/images/arul video.mp4" type="video/mp4" />
                Your browser does not support the video tag.
            </video>

            {/* Subtle Overlay */}
            <div className="absolute inset-0 bg-black/20" />

            {/* Bottom gradient to blend into next section seamlessly */}
            <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-black/60 to-transparent z-10 pointer-events-none" />

            {/* Content Container (Empty but preserved for structure) */}
            <div className="relative z-10 w-full h-full flex flex-col items-start justify-start text-left px-8 md:px-20 pt-32">
            </div>
        </section>
    );
}
