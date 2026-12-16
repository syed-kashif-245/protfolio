import React from 'react'

const Card3 = ({ img1, head }) => {
  return (
    <div className="group relative h-full min-h-[420px] w-full md:w-96 rounded-3xl overflow-hidden bg-gray-900 border border-gray-700 shadow-2xl hover:-translate-y-3 hover:shadow-[0_20px_40px_-10px_rgba(139,92,246,0.3)] transition-all duration-500 flex flex-col">

      {/* Gradient overlay on hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-violet-600/20 via-transparent to-cyan-500/20 opacity-0 group-hover:opacity-100 transition-all duration-500 z-10" />

      {/* Image */}
      <div className="overflow-hidden h-56 md:h-72 flex-shrink-0">
        <img
          src={img1}
          alt={`${head} project preview`}
          className="w-full h-full object-cover group-hover:scale-110 transition-all duration-700"
        />
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col items-center justify-center text-center gap-4 flex-1 relative z-20">

        <h1 className="text-fluid-2xl font-extrabold bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent tracking-wide">
          {head}
        </h1>

        <p className="text-gray-400 text-fluid-sm leading-relaxed text-center">
          Creative and modern project collection with responsive UI and smooth interactions.
        </p>

        <button className="touch-target px-6 py-2.5 rounded-full bg-gradient-to-r from-violet-600 to-cyan-500 text-white font-semibold hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-cyan-500/40">
          View Project
        </button>

      </div>

      {/* Decorative blur elements */}
      <div className="absolute -top-10 -right-10 w-40 h-40 bg-violet-500/20 rounded-full blur-3xl hidden md:block" />
      <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-cyan-500/20 rounded-full blur-3xl hidden md:block" />

    </div>
  )
}

export default Card3