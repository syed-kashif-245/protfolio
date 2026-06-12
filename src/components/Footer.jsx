import React from 'react'
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className='bg-slate-950 text-white border-t border-violet-500/20 py-12 px-6'>

      
      <div className='max-w-6xl mx-auto flex flex-col items-center justify-center text-center'>

        
        <h1 className='text-4xl font-black bg-gradient-to-r from-cyan-400 to-violet-500 bg-clip-text text-transparent'>
          Syed Kashif
        </h1>

        
        <p className='text-gray-400 mt-4 text-lg'>
          Frontend & Full Stack Developer
        </p>

        
        <p className='text-gray-500 mt-2 text-sm'>
          Open to Software Development Opportunities 🚀
        </p>

        
        <div className='flex gap-8 mt-8 text-3xl'>

          <a
            href='https://github.com/syed-kashif-245'
            target='_blank'
            className='hover:text-cyan-400 hover:scale-125 transition-all duration-300'
          >
            <FaGithub />
          </a>

          <a
            href='https://www.linkedin.com/in/syed-kashif-033286294'
            target='_blank'
            className='hover:text-violet-400 hover:scale-125 transition-all duration-300'
          >
            <FaLinkedin />
          </a>

          <a
            href='mailto:syedkashif2405@gmail.com'
            className='hover:text-pink-400 hover:scale-125 transition-all duration-300'
          >
            <FaEnvelope />
          </a>

        </div>

        
        <div className='w-40 h-[2px] bg-gradient-to-r from-cyan-400 to-violet-500 mt-10 rounded-full'></div>

        
        <p className='text-gray-600 text-sm mt-6'>
          Designed & Developed by Syed Kashif © 2026
        </p>

      </div>

    </footer>
  )
}

export default Footer