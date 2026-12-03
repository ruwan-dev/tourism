// src/components/HeroSlider.tsx
"use client";

import { useState, useEffect } from "react";

export default function HeroSlider() {
  const slides = [
    { bg: "/slide2.png" },
    { bg: "/slide1.png" },
    { bg: "/slide3.png" }
  ];

  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length]);

  return (
    <div className="relative h-full min-h-[100dvh] w-full overflow-hidden flex items-center justify-center text-white">
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${index === currentSlide ? "opacity-100 z-10" : "opacity-0 z-0"}`}
        >
          {/* Background Image */}
          <div
            className={`absolute inset-0 bg-cover bg-center transition-transform duration-[6000ms] ease-out ${index === currentSlide ? "scale-110" : "scale-100"}`}
            style={{ backgroundImage: `url('${slide.bg}')` }}
          />
          
          {/* Dark Overlay */}
          <div className="absolute inset-0 bg-black/40" />
        </div>
      ))}
      
      {/* Slider Controls (Dots) */}
      {/* 📌 වෙනස්කම 2: bottom-[20%] md:bottom-32 වෙනුවට bottom-6 md:bottom-10 දමා ඇත. 
          z-40 දැමුවේ යටින් එන කළු gradient එකට උඩින් මෙය click කළ හැකි වීමටයි. */}
      <div className="absolute bottom-6 md:bottom-10 z-40 flex space-x-3">
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentSlide(idx)}
            className={`h-3 rounded-full transition-all duration-500 ${idx === currentSlide ? "bg-amber-500 w-10" : "bg-white/50 w-3 hover:bg-white/80"}`}
          />
        ))}
      </div>
    </div>
  );
}