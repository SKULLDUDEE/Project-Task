"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

export default function GlobalUsers() {
  const [isVisible, setIsVisible] = useState(false);
  const [count, setCount] = useState(0);
  const sectionRef = useRef<HTMLDivElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          setIsVisible(true);
          hasAnimated.current = true;
          animateCount();
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const animateCount = () => {
    const duration = 2000;
    const steps = 60;
    const target = 25;
    let currentStep = 0;

    const interval = setInterval(() => {
      currentStep++;
      const progress = currentStep / steps;
      setCount(Math.floor(target * progress));

      if (currentStep >= steps) {
        clearInterval(interval);
        setCount(target);
      }
    }, duration / steps);
  };

  return (
    <section ref={sectionRef} className="py-16 px-8 lg:px-16">
      <div className="w-full mx-auto">
        <div className="text-center mb-10">
          <h2
            className={`text-3xl md:text-4xl font-bold text-white fade-in ${
              isVisible ? "visible" : ""
            }`}
          >
            Global Users
          </h2>
        </div>

        {/* Global Users Image with Counter Overlay */}
        <div
          className={`w-full mx-auto flex justify-center transition-all duration-1000 relative ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <div className="relative w-full max-w-6xl">
            <Image
              src="/global-users.png"
              alt="Global Users Statistics"
              width={1400}
              height={600}
              className="w-full h-auto rounded-2xl"
              priority
            />
            {/* Cover to hide original 25K text in image */}
            <div className="absolute top-[74%] left-[63%] transform -translate-x-1/2 -translate-y-1/2 bg-white rounded-2xl w-[120px] h-[80px] md:w-[140px] md:h-[90px]"></div>

            {/* Animated Counter Overlay - Positioned on middle phone's 25K card */}
            <div className="absolute top-[76%] left-[60%] transform -translate-x-1/2 -translate-y-1/2 z-10">
              <div className="bg-transparent px-4 py-3 md:px-6 md:py-4 shadow-lg relative">
                <div className="text-2xl md:text-3xl font-bold text-black text-left">
                  {count}K
                </div>
                
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
