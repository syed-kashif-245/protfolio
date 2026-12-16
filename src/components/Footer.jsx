import React from 'react'
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-slate-950 text-white border-t border-violet-500/20 py-10 md:py-12">
      <div className="container-fluid flex flex-col items-center justify-center text-center">
        <h1 className="text-fluid-3xl md:text-4xl font-black bg-gradient-to-r from-cyan-400 to-violet-500 bg-clip-text text-transparent">
          Syed Kashif
        </h1>

        <p className="text-gray-400 mt-3 text-fluid-base md:text-lg">
          Frontend & Full Stack Developer
        </p>

        <p className="text-gray-500 mt-2 text-fluid-sm md:text-sm">
          Open to Software Development Opportunities 🚀
        </p>

        <div className="flex gap-6 md:gap-8 mt-6 md:mt-8">
          <a
            href="https://github.com/syed-kashif-245"
            target="_blank"
            rel="noopener noreferrer"
            className="touch-target flex items-center justify-center text-fluid-2xl md:text-3xl hover:text-cyan-400 hover:scale-110 transition-all duration-300"
            aria-label="GitHub"
          >
            <FaGithub />
          </a>

          <a
            href="https://www.linkedin.com/in/syed-kashif-033286294"
            target="_blank"
            rel="noopener noreferrer"
            className="touch-target flex items-center justify-center text-fluid-2xl md:text-3xl hover:text-violet-400 hover:scale-110 transition-all duration-300"
            aria-label="LinkedIn"
          >
            <FaLinkedin />
          </a>

          <a
            href="mailto:syedkashif2405@gmail.com"
            className="touch-target flex items-center justify-center text-fluid-2xl md:text-3xl hover:text-pink-400 hover:scale-110 transition-all duration-300"
            aria-label="Email"
          >
            <FaEnvelope />
          </a>
        </div>

        <div className="w-32 md:w-40 h-[2px] bg-gradient-to-r from-cyan-400 to-violet-500 mt-8 md:mt-10 rounded-full mx-auto" />

        <p className="text-gray-600 text-fluid-xs md:text-sm mt-4 md:mt-6">
          Designed &amp; Developed by Syed Kashif © 2026
        </p>
      </div>
    </footer>
  )
}

export default Footer