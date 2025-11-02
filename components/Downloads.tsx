'use client';

import { useEffect, useRef, useState } from 'react';

export default function Downloads() {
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
    <section ref={sectionRef} id="downloads" className="pt-32 pb-16 flex justify-center">
      {/* Outer Container */}
      <div
        style={{
          width: '1840px',
          paddingLeft: '140px',
          paddingRight: '140px',
          marginTop: '80px',
        }}
      >
        {/* Inner Box Container */}
        <div
          className="flex items-center justify-center mx-auto"
          style={{
            width: '1560px',
            height: '207px',
            gap: '40px',
          }}
        >
          {/* Latest Download Card */}
          <div
            className={`bg-[#1a1a1a] border border-gray-800 card-hover fade-in ${isVisible ? 'visible' : ''}`}
            style={{
              width: '550px',
              height: '207px',
              borderRadius: '8px',
              padding: '24px',
            }}
          >
            <h3 className="text-2xl font-bold text-white mb-3">Latest Download</h3>
            <p className="text-gray-400 text-sm mb-5 leading-relaxed">
              The latest stable build is now available for download on Linux, macOS
              and Windows. Get the latest features and improvements by downloading the latest stable
              release.
            </p>
            <button
  className="bg-[#ff6b35] hover:bg-[#ff8c61] text-white font-semibold transition-all duration-300 transform hover:scale-105 text-sm"
  style={{
    width: '206px',
    height: '51px',
    paddingTop: '12px',
    paddingRight: '18px',
    paddingBottom: '12px',
    paddingLeft: '18px',
    gap: '10px',
    borderRadius: '8px',
    marginTop: '20px',
  }}
>
  Download Latest
</button>

          </div>

          {/* Latest Release Card */}
          <div
            className={`bg-[#1a1a1a] border border-gray-800 card-hover fade-in ${isVisible ? 'visible' : ''}`}
            style={{
              width: '550px',
              height: '207px',
              borderRadius: '8px',
              padding: '24px',
              transitionDelay: '0.2s',
            }}
          >
            <h3 className="text-2xl font-bold text-white mb-3">Latest Release</h3>
            <p className="text-gray-400 text-sm mb-5 leading-relaxed">
              Stay up to date with the latest version of ScaffoldGen CLI, packed with new features and
              improvements. Every release has a built-in auto-update and put the latest version.
            </p>
            <button
  className="bg-[#ff6b35] hover:bg-[#ff8c61] text-white font-semibold transition-all duration-300 transform hover:scale-105 text-sm"
  style={{
    width: '206px',
    height: '51px',
    paddingTop: '12px',
    paddingRight: '18px',
    paddingBottom: '12px',
    paddingLeft: '18px',
    gap: '10px',
    borderRadius: '8px',
    marginTop: '20px',
  }}
>
  View On Github
</button>

          </div>
        </div>
      </div>
    </section>
  );
}
