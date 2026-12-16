import React, { useEffect, useState } from 'react'

const Frontend = () => {
  const [showProjects, setShowProjects] = useState(false)

  useEffect(() => {
    setTimeout(() => {
      setShowProjects(true)
    }, 5000)
  }, [])

  const projects = [
    { name: "Sd Hub", url: "https://sd-hub-beta.vercel.app/" },
    { name: "Real estate", url: null },
    { name: "To-Do-List", url: "https://to-do-list-nine-pi-20.vercel.app/" },
    { name: "Traffic-Lights", url: "https://traffic-project-pi.vercel.app/" },
    { name: "Calculator", url: "https://calculator-project-ashen-eight.vercel.app/" },
    { name: "Registration Form", url: "https://registration-project-nine.vercel.app/" },
    { name: "Fetching Data", url: "https://fetch-data-ecru.vercel.app/" },
    { name: "Timer", url: "https://clock-project-phi.vercel.app/" },
    { name: "Coursera", url: "https://coursera-olive.vercel.app/" },
    { name: "Colour", url: "https://colour-rust.vercel.app/" },
    { name: "Guess Number", url: "https://number-guess-game-two-lyart.vercel.app/" },
    { name: "Snake Game", url: "https://snake-game-tau-roan.vercel.app/" },
  ]

  return (
    <>
      {!showProjects ? (
        <div className="min-h-screen bg-black flex items-center justify-center p-4">
          <h1 className="text-fluid-4xl md:text-6xl font-bold text-cyan-400 text-center px-4">
            Frontend
          </h1>
        </div>
      ) : (
        <div className="min-h-screen bg-black text-white p-4 md:p-10">
          <div className="max-w-7xl mx-auto">
            <h1 className="text-fluid-3xl md:text-5xl font-bold mb-10 text-cyan-400 text-center">
              My Frontend Projects
            </h1>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
              {projects.map((project, index) => (
                <div
                  key={index}
                  className="bg-gray-900 p-5 md:p-6 rounded-xl hover:scale-105 transition-all duration-300 cursor-pointer group border border-gray-800 hover:border-cyan-500/50"
                  onClick={() => project.url && window.open(project.url)}
                  style={{ cursor: project.url ? 'pointer' : 'default' }}
                >
                  <p className="text-fluid-base md:text-xl font-semibold italic text-white group-hover:text-cyan-400 transition-colors">
                    {project.name}
                  </p>
                  {project.url && (
                    <p className="text-fluid-xs text-gray-500 mt-2">Click to view</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export default Frontend