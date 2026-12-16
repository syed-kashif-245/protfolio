import React from 'react'
import Card3 from './Card3'
import { Link } from 'react-router-dom'

const Projects = () => {
  return (
    <section id="projects" className="bg-gradient-to-b from-slate-900 via-gray-900 to-black py-20">
      <div className="container-fluid">
        <div className="flex flex-col items-center text-center mb-12">
          <div className="flex gap-4 items-center justify-center mb-6 flex-wrap">
            <div className="h-1 w-16 md:w-20 bg-gradient-to-r from-cyan-400 to-violet-500 rounded-full" />
            <h1 className="text-fluid-4xl md:text-6xl font-black tracking-wide flex flex-col md:flex-row gap-2 md:gap-4 items-center">
              <span className="text-white">My</span>
              <span className="bg-gradient-to-r from-cyan-400 to-violet-500 bg-clip-text text-transparent">
                Projects
              </span>
            </h1>
            <div className="h-1 w-16 md:w-20 bg-gradient-to-r from-violet-500 to-cyan-400 rounded-full" />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 justify-center max-w-7xl mx-auto">
          <Link to="/ai" className="block">
            <Card3
              img1="/image.png"
              head="AI/ML"
            />
          </Link>
          <Link to="/fullstack" className="block">
            <Card3
              img1="/image1.png"
              head="FULL STACK"
            />
          </Link>
          <Link to="/frontend" className="block">
            <Card3
              img1="/frontent.png"
              head="FRONTEND PROJECTS"
            />
          </Link>
        </div>
      </div>
    </section>
  )
}

export default Projects