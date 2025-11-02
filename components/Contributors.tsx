'use client';

import { useEffect, useRef, useState } from 'react';

export default function Contributors() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const contributors = [
    { id: 1, name: 'Name 1', role: 'Core Contributor' },
    { id: 2, name: 'Name 2', role: 'Core Contributor' },
    { id: 3, name: 'Name 3', role: 'Core Contributor' },
    { id: 4, name: 'Name 4', role: 'Core Contributor' },
  ];

  return (
    <section ref={sectionRef} className="w-full bg-black py-16 flex justify-center items-center">
      {/* Main Container */}
      <div className="w-full max-w-7xl px-8 md:px-12 lg:px-16 xl:px-20">
        
        {/* Section Title */}
        <h2
          className={`text-white text-3xl md:text-4xl lg:text-5xl font-bold text-center transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          Major Contributors
        </h2>

        {/* 👇 Force visible space below heading (cannot collapse) */}
        <div className="h-16 md:h-20"></div>

        {/* Contributors Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10 lg:gap-12 justify-items-center">
          {contributors.map((contributor, index) => (
            <div
              key={contributor.id}
              className={`relative w-full max-w-[260px] aspect-square rounded-lg transition-all duration-700 ease-out transform ${
                isVisible
                  ? 'opacity-100 translate-y-0 scale-100'
                  : 'opacity-0 translate-y-10 scale-95'
              }`}
              style={{
                background:
                  'linear-gradient(90deg, #0B0B0A 45.3%, #371D0F 100%)',
                transitionDelay: `${index * 0.15}s`,
              }}
            >
              {/* Avatar */}
              <div className="absolute top-8 left-1/2 -translate-x-1/2">
                <div className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-gray-800/50 flex items-center justify-center border border-gray-700 shadow-md shadow-black/40">
                  <svg
                    className="w-6 h-6 md:w-8 md:h-8 text-gray-500"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                    />
                  </svg>
                </div>
              </div>

              {/* Contributor Info */}
              <div className="absolute bottom-6 md:bottom-8 left-0 right-0 text-center px-4 md:px-6">
                <h3 className="text-white text-lg md:text-xl font-semibold mb-2">
                  {contributor.name}
                </h3>
                <p className="text-gray-400 text-xs md:text-sm">
                  {contributor.role}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
