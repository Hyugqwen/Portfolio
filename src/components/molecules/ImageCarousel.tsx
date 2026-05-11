"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

const images = [
  { src: "/cat1.jpg", alt: "Gallery Image 1" },
  { src: "/cat2.jpg", alt: "Gallery Image 2" },
  { src: "/glasses.jpg", alt: "Gallery Image 3" },
  { src: "/mirror.jpg", alt: "Gallery Image 4" },
];

export function ImageCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 4000); // Change image every 4 seconds
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative overflow-hidden w-full h-full min-h-[400px] flex items-center justify-center bg-card/10 rounded-2xl p-4 md:p-8">
      <div className="relative w-72 h-[26rem] md:w-80 md:h-[28rem]">
        {images.map((image, index) => {
          // Determine the shape based on whether the index is even or odd
          const isEven = index % 2 === 0;
          const clipPath = isEven 
            ? 'polygon(15% 0, 100% 0, 85% 100%, 0 100%)' 
            : 'polygon(0 0, 85% 0, 100% 100%, 15% 100%)';
            
          const isCurrent = index === currentIndex;
          const isNext = index === (currentIndex + 1) % images.length;
          
          let stateClasses = "opacity-0 scale-95 z-0";
          if (isCurrent) {
            stateClasses = "opacity-100 scale-100 z-20 translate-x-0 translate-y-0";
          } else if (isNext) {
            // Silhouette / Background Preview of the next image
            stateClasses = "opacity-30 scale-90 z-10 translate-x-10 translate-y-6 blur-[2px] brightness-50";
          }
            
          return (
            <div
              key={index}
              className={`absolute inset-0 bg-card overflow-hidden group transition-all duration-1000 ease-in-out ${stateClasses}`}
              style={{ clipPath }}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                priority={index === 0}
                className="object-cover bg-background/50 transition-transform duration-[10s] ease-linear group-hover:scale-110"
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}
