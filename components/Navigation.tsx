'use client';

import { useState } from 'react';
import Image from 'next/image';

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinkStyle = {
    fontFamily: 'var(--font-inter), Inter, sans-serif',
    fontWeight: 400,
    fontSize: '16px',
    lineHeight: '75%',
    letterSpacing: '0%',
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-sm border-b border-gray-800">
      <div className="w-full h-[88px] flex items-center justify-between" style={{ paddingLeft: '140px', paddingRight: '140px' }}>
        {/* Logo Only - No Text */}
        <div className="flex items-center">
          <Image
            src="/Logo.png"
            alt="ScaffoldGen Logo"
            width={40}
            height={60}
            className="w-30 h-8"
          />
        </div>

        {/* Desktop Menu - Shifted to Right */}
        <div className="hidden lg:flex items-center ml-auto" style={{ gap: '32px' }}>
          <a
            href="#downloads"
            className="text-gray-300 hover:text-[#ff6b35] transition-colors whitespace-nowrap"
            style={navLinkStyle}
          >
            Downloads
          </a>
          <a
            href="#releases"
            className="text-gray-300 hover:text-[#ff6b35] transition-colors whitespace-nowrap"
            style={navLinkStyle}
          >
            Releases
          </a>

          {/* Search Bar with Icon on Right */}
          <div className="relative flex-shrink-0" style={{ width: '240px', height: '44px' }}>
            <input
              type="text"
              placeholder="Search..."
              className="w-full h-full bg-gray-900 text-gray-300 focus:outline-none focus:border-[#ff6b35] pl-4 pr-10"
              style={{
                borderRadius: '4px',
                borderWidth: '1px',
                borderColor: '#374151',
                fontFamily: 'var(--font-inter), Inter, sans-serif',
                fontSize: '14px',
              }}
            />
            <svg
              className="w-4 h-4 text-gray-400 absolute right-3 top-1/2 transform -translate-y-1/2 cursor-pointer hover:text-[#ff6b35]"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </div>

          <a
            href="#docs"
            className="text-gray-300 hover:text-[#ff6b35] transition-colors whitespace-nowrap"
            style={navLinkStyle}
          >
            Docs
          </a>
          <a
            href="#snippet-manager"
            className="text-gray-300 hover:text-[#ff6b35] transition-colors whitespace-nowrap"
            style={navLinkStyle}
          >
            Snippet Manager
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="lg:hidden text-gray-300 hover:text-white"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            {isMenuOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="lg:hidden px-8 py-4 space-y-3 border-t border-gray-800">
          <a
            href="#downloads"
            className="block text-gray-300 hover:text-[#ff6b35] transition-colors"
            onClick={() => setIsMenuOpen(false)}
          >
            Downloads
          </a>
          <a
            href="#releases"
            className="block text-gray-300 hover:text-[#ff6b35] transition-colors"
            onClick={() => setIsMenuOpen(false)}
          >
            Releases
          </a>

          {/* Mobile Search */}
          <div className="relative">
            <input
              type="text"
              placeholder="Search..."
              className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-2 pr-10 text-sm text-gray-300 focus:outline-none focus:border-[#ff6b35]"
            />
            <svg
              className="w-4 h-4 text-gray-400 absolute right-3 top-1/2 transform -translate-y-1/2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </div>

          <a
            href="#docs"
            className="block text-gray-300 hover:text-[#ff6b35] transition-colors"
            onClick={() => setIsMenuOpen(false)}
          >
            Docs
          </a>
          <a
            href="#snippet-manager"
            className="block text-gray-300 hover:text-[#ff6b35] transition-colors"
            onClick={() => setIsMenuOpen(false)}
          >
            Snippet Manager
          </a>
        </div>
      )}
    </nav>
  );
}
