'use client';

import { useEffect, useRef, useState } from 'react';

export default function About() {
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
    <section ref={sectionRef} className="py-32 pt-48 relative z-10">
      {/* Outer Container */}
      <div
        className="mx-auto"
        style={{
          width: '1840px',
          paddingLeft: '140px',
          paddingRight: '140px',
          gap: '10px',
        }}
      >
        {/* Inner Container with Black Background */}
        <div
          className="flex items-center"
          style={{
            width: '1560px',
            borderRadius: '32px',
            padding: '38px',
            background: '#000000',
            gap: '80px',
            boxShadow: `
              14px 22px 58px 0px #FA6D231F,
              57px 89px 106px 0px #FA6D231A,
              127px 201px 143px 0px #FA6D230F,
              226px 357px 169px 0px #FA6D2305,
              354px 558px 185px 0px #FA6D2300
            `,
          }}
        >
          {/* Left Content - About Us Box */}
          <div
            className={`slide-left flex flex-col ${isVisible ? 'visible' : ''}`}
            style={{
              width: '450px',
              gap: '26px',
            }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white">
              About ScaffoldGen CLI
            </h2>
            <p className="text-gray-400 text-base md:text-lg leading-relaxed">
              Our CLI tool is a powerful and versatile command-line interface that
              helps developers streamline their workflow and boost their
              productivity. With a wide range of features and customization
              options, it's the perfect tool for any developer looking to optimize
              their development process.
            </p>
            <button
              className="bg-[#ff6b35] hover:bg-[#ff8c61] text-white font-semibold transition-all duration-300 transform hover:scale-105"
              style={{
                width: '136px',
                height: '51px',
                paddingTop: '12px',
                paddingRight: '18px',
                paddingBottom: '12px',
                paddingLeft: '18px',
                gap: '10px',
                borderRadius: '8px',
              }}
            >
              Learn More
            </button>
          </div>

          {/* Right Terminal Preview */}
          <div
            className={`slide-right ${isVisible ? 'visible' : ''}`}
            style={{
              width: '730px',
              height: '551.3421020507812px',
              gap: '9.61px',
            }}
          >
            {/* Terminal Image */}
            <img
              src="/terminal-preview.png"
              alt="ScaffoldGen Terminal Preview"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'contain',
                borderRadius: '15.37px',
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
