"use client";

import Image from "next/image";

export default function Footer() {
  return (
    <footer className="w-full bg-black border-t border-gray-800/50">
      <div className="container mx-auto px-6 py-16">
        {/* Footer Grid */}
        <div className="flex flex-col md:flex-row md:justify-center md:items-start gap-20 md:gap-[14rem] lg:gap-[18rem] mb-16">
          {/* Logo Section */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <Image
              src="/group-742.png"
              alt="ScaffoldGen Logo"
              width={230}
              height={70}
              className="object-contain mb-6"
            />
            <p className="text-gray-400 text-base leading-relaxed max-w-[260px]">
              Build faster with our powerful CLI tool for modern development.
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <h3 className="text-white text-lg font-semibold mb-6 tracking-tight">
              Quick Links
            </h3>
            <ul className="flex flex-col space-y-3">
              {["Downloads", "Releases", "Documentation", "Support"].map(
                (item) => (
                  <li key={item}>
                    <a
                      href="#"
                      className="text-gray-400 hover:text-white transition-colors duration-200 text-base"
                    >
                      {item}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Connect with Us */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left mx-4 md:mx-0">
            <h3 className="text-white text-lg font-semibold mb-6 tracking-tight">
              Connect with Us
            </h3>
            <ul className="flex flex-col space-y-4">
              {[
                { name: "LinkedIn", icon: "/linkedin.png" },
                { name: "GitHub", icon: "/github.png" },
                { name: "Discord", icon: "/discord.png" },
              ].map(({ name, icon }) => (
                <li key={name}>
                  <a
                    href="#"
                    className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors duration-200"
                  >
                    <Image
                      src={icon}
                      alt={name}
                      width={20}
                      height={20}
                      className="object-contain"
                    />
                    <span className="text-base">{name}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Divider and Copyright */}
        <div className="border-t border-gray-800/50 pt-8 text-center">
          <p className="text-gray-500 text-sm">
            © 2024 ScaffoldGenCLI. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
