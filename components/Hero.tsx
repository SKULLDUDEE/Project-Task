'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <div className="w-full flex justify-center">
      <section
        className="relative flex items-center justify-center overflow-hidden"
        style={{
          width: '1840px',
          height: '665px',
          paddingTop: '150px',
          paddingRight: '56px',
          paddingBottom: '300px',
          paddingLeft: '56px',
          marginTop: '88px'
        }}
      >
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-black via-black to-[#0a0a0a]" />

        {/* Content - Centered */}
        <div className={`relative z-10 flex flex-col items-center justify-center text-center w-full transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-[#ff6b35] via-[#ff8c61] to-[#ff6b35] bg-clip-text text-transparent">
          ScaffoldGen
        </h1>
        <p className="text-gray-300 text-lg md:text-xl mb-8 max-w-3xl mx-auto leading-relaxed text-center">
          A powerful command-line interface tool for developers, designed to streamline your workflow and boost your productivity
        </p>

        {/* Buttons Container */}
        <div
          className="flex flex-row justify-center items-center"
          style={{
            width: '482px',
            height: '51px',
            gap: '36px'
          }}
        >
          <button
            className="text-white font-semibold transition-all duration-300 transform hover:scale-105 glow-orange"
            style={{
              width: '308px',
              height: '36px',
              background: '#FA6C25',
              borderRadius: '8px',
              border: 'none',
              cursor: 'pointer'
            }}
          >
            Download for Linux
          </button>
          <button
            className="bg-transparent text-white font-semibold transition-all duration-300"
            style={{
              width: '308px',
              height: '36px',
              border: '2px solid #ff6b35',
              borderRadius: '8px',
              cursor: 'pointer'
            }}
          >
            Download for Windows
          </button>
        </div>
      </div>

      {/* Glowing Ring Animation with Blue Accent - Static Sun-like */}
      <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-1/2 w-[8200px] h-[800px] pointer-events-none z-20">
        <div className="relative w-full h-full">
          <Image
            src="/Ring.png"
            alt="Glowing Ring"
            fill
            className="object-contain glow-ring"
            priority
          />
          {/* Blue/Cyan accent on top */}
          <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-full h-1/3 bg-gradient-to-b from-cyan-400/30 to-transparent blur-2xl"></div>
        </div>
      </div>

      {/* Center Logo for Ring */}
      <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-1/2 w-24 h-24 pointer-events-none z-30">
        <Image
          src="/ringndcentrelogo.png"
          alt="Center Logo"
          width={96}
          height={96}
          className="object-contain"
        />
      </div>
    </section>
    </div>
  );
}
