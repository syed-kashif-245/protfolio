import React from 'react'

const Header = () => {
  return (
    <div className='bg-[oklch(27.5%_0.011_216.9)] flex justify-between h-16 items-center'>
      <div>
        <a href="/" className='pl-8 flex gap-1'>
          <p className='text-white font-bold text-2xl'>Syed</p>
          <p className='text-2xl font-bold text-[oklch(55.8%_0.288_302.321)]'>
            Kashif
          </p>
        </a>
      </div>

      <div className='flex gap-8 pr-8 text-white font-medium text-base'>
        <a href="#home">Home</a>
        <a href="#about">About</a>
        <a href="#projects">Projects</a>
        <a href="#contact">Contact</a>
      </div>
    </div>
  )
}

export default Header