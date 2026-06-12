import React from 'react'

const Card3 = ({ img1, head }) => {
  return (
    <div className='group relative h-[420px] w-96 rounded-3xl overflow-hidden bg-gray-900 border border-gray-700 shadow-2xl hover:-translate-y-3 hover: transition-all duration-500'>

      
      <div className='absolute inset-0 bg-gradient-to-br from-violet-600/20 via-transparent to-cyan-500/20 opacity-0 group-hover:opacity-100 transition-all duration-500 z-10'></div>

      
      <div className='overflow-hidden h-72'>
        <img
          src={img1}
          alt="/"
          className='w-full h-full object-cover group-hover:scale-110 transition-all duration-700'
        />
      </div>

      
      <div className='p-6 flex flex-col items-center justify-center text-center gap-4'>

        <h1 className='text-3xl font-extrabold bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent tracking-wide'>
          {head}
        </h1>

        <p className='text-gray-400 text-sm leading-relaxed'>
          Creative and modern project collection with responsive UI and smooth interactions.
        </p>

        
        <button className='px-6 py-2 rounded-full bg-gradient-to-r from-violet-600 to-cyan-500 text-white font-semibold hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-cyan-500/40'>
          View Project
        </button>

      </div>

      
      <div className='absolute -top-10 -right-10 w-40 h-40 bg-violet-500/20 rounded-full blur-3xl'></div>
      <div className='absolute -bottom-10 -left-10 w-40 h-40 bg-cyan-500/20 rounded-full blur-3xl'></div>

    </div>
  )
}

export default Card3