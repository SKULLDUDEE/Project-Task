'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';

export default function Features() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="min-h-screen bg-black flex items-center justify-center p-4 md:p-8">
      <div className="relative w-full max-w-6xl">
        {/* Center Icon with connecting lines */}
        <div
  className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10"
  style={{ marginTop: '20px',marginLeft:'13px' }}
>


          <div className="relative">
            {/* Circular Ring */}
            <div className="absolute inset-0 -m-12">
              <svg className="w-38 h-34" viewBox="0 0 128 128">
                <circle
                  cx="40"
                  cy="35"
                  r="50"
                  fill="none"
                  stroke="#ea580c"
                  strokeWidth="0.5"
                  opacity="0.3"
                />
              </svg>
            </div>

            {/* First rotating dot - Leader */}
            <div className="absolute inset-0 -m-12 animate-spin-slow">
              <svg className="w-38 h-34" viewBox="0 0 128 128">
                <circle cx="64" cy="4" r="3" fill="#ea580c" />
              </svg>
            </div>

            {/* Second rotating dot - Chaser */}
            <div className="absolute inset-0 -m-12 animate-spin-slow" style={{ animationDelay: '-4s' }}>
              <svg className="w-38 h-34" viewBox="0 0 128 128">
                <circle cx="64" cy="4" r="3" fill="#ea580c" opacity="0.7" />
              </svg>
            </div>



            {/* Center icon with new logo */}
            <div className="relative w-20 h-20 rounded-full flex items-center justify-center shadow-2xl">
              <Image
                src="/center-logo.png"
                alt="ScaffoldGen Logo"
                width={80}
                height={80}
                className="object-contain"
              />
            </div>
          </div>
        </div>

        {/* Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Top Left - Multi-Template with orange glow */}
          <div className={`relative flex flex-col items-center justify-center p-12 md:p-16 pb-32 md:pb-40 rounded-lg fade-in ${isVisible ? 'visible' : ''}`}>
            {/* Orange glow effect */}
            <div className="absolute top-0 left-0 w-140 h-50 bg-orange-600/40 rounded-full blur-2xl"></div>
            <div className="w-14 h-14 md:w-16 md:h-16 bg-gradient-to-br from-orange-600 to-orange-700 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-orange-900/50 relative z-10">
              <Image
                src="/firstlogo.png"
                alt="Multi-Template Icon"
                width={32}
                height={32}
                className="w-7 h-7 md:w-8 md:h-8"
              />
            </div>
            <h3 className="text-white text-lg md:text-xl font-semibold mb-3 text-center max-w-xs break-words">
              Multi-Template & Multi-Language Support
            </h3>
            <p className="text-gray-400 text-center text-xs md:text-sm max-w-xs leading-relaxed">
              Enables developers to work across different technology stacks with a unified command interface.
            </p>
          </div>

          {/* Top Right - Interactive Configuration */}
          <div className={`flex flex-col items-center justify-center p-12 md:p-16 pb-32 md:pb-40 rounded-lg border-l-2 border-orange-600/60 fade-in ${isVisible ? 'visible' : ''}`} style={{ transitionDelay: '0.1s' }}>
            <div className="w-14 h-14 md:w-16 md:h-16 bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-blue-900/50">
              <Image
                src="/secondlogo.png"
                alt="Interactive Configuration Icon"
                width={32}
                height={32}
                className="w-7 h-7 md:w-8 md:h-8"
              />
            </div>
            <h3 className="text-white text-lg md:text-xl font-semibold mb-3 text-center max-w-xs break-words">
              Interactive Configuration & Prompting
            </h3>
            <p className="text-gray-400 text-center text-xs md:text-sm max-w-xs leading-relaxed">
              Provides a user-friendly experience and minimizes errors from manual configuration.
            </p>
          </div>

          {/* Bottom Left - Component Generation */}
          <div className={`flex flex-col items-center justify-center p-12 md:p-16 pt-40 md:pt-48 rounded-lg border-t-2 border-orange-600/60 fade-in ${isVisible ? 'visible' : ''}`} style={{ transitionDelay: '0.2s' }}>
            <div className="w-14 h-14 md:w-16 md:h-16 bg-gradient-to-br from-red-700 to-red-800 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-red-900/50">
              <Image
                src="/thirdlogo.png"
                alt="Component Generation Icon"
                width={32}
                height={32}
                className="w-7 h-7 md:w-8 md:h-8"
              />
            </div>
            <h3 className="text-white text-lg md:text-xl font-semibold mb-3 text-center max-w-xs break-words">
              Component & Module Generation
            </h3>
            <p className="text-gray-400 text-center text-xs md:text-sm max-w-xs leading-relaxed">
              Significantly speeds up repetitive coding tasks and enforces best practices.
            </p>
          </div>

          {/* Bottom Right - Post-Processing Pipeline with orange glow */}
          <div className={`relative flex flex-col items-center justify-start p-12 md:p-16 pt-48 md:pt-56 rounded-lg border-t-2 border-l-2 border-orange-600/60 fade-in ${isVisible ? 'visible' : ''}`} style={{ transitionDelay: '0.3s' }}>
            {/* Orange glow effect */}
            <div className="absolute bottom-0 right-0 w-140 h-50 bg-orange-600/30 rounded-full blur-3xl "></div>
            <div className="w-14 h-14 md:w-16 md:h-16 bg-gradient-to-br from-yellow-700 to-yellow-800 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-yellow-900/50 relative z-10">
              <Image
                src="/fourthlogo.png"
                alt="Post-Processing Icon"
                width={32}
                height={32}
                className="w-7 h-7 md:w-8 md:h-8"
              />
            </div>
            <h3 className="text-white text-lg md:text-xl font-semibold mb-3 text-center max-w-xs break-words">
              Extensible Post-Processing Pipeline
            </h3>
            <p className="text-gray-400 text-center text-xs md:text-sm max-w-xs leading-relaxed">
              Delivers a fully functional, ready-to-code project immediately after generation.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
