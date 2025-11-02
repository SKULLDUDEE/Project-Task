'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';

export default function Loading() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate loading time
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  if (!isLoading) return null;

  return (
    <div className="fixed inset-0 z-[100] bg-black flex items-center justify-center">
      <div className="text-center">
        <div className="relative w-24 h-24 mx-auto mb-8">
          <Image
            src="/Logo.png"
            alt="Loading"
            fill
            className="object-contain animate-pulse"
          />
        </div>
        <div className="loader mx-auto mb-4"></div>
        <p className="text-gray-400 text-lg">Loading ScaffoldGen...</p>
      </div>
    </div>
  );
}
