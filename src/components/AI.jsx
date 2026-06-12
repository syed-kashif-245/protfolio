import React, { useEffect, useState } from 'react'

const AI = () => {

  const [showProjects, setShowProjects] = useState(false)

  useEffect(() => {

    setTimeout(() => {
      setShowProjects(true)
    }, 5000)

  }, [])

  return (

    <>

      {
        !showProjects ?

          // INTRO SCREEN
          <div className='min-h-screen bg-black flex items-center justify-center'>

            <h1 className='
              text-7xl
              font-extrabold
              text-cyan-400
              animate-pulse
              drop-shadow-[0_0_25px_cyan]
            '>

              AI / ML PROJECTS

            </h1>

          </div>

          :

         
          <div className='min-h-screen bg-black text-white p-10'>

            <h1 className='text-5xl font-bold mb-10 text-cyan-400'>
              My AI Projects
            </h1>

            <div className='grid grid-cols-3 gap-6'>

              <div className='bg-gray-900 p-5 rounded-xl hover:scale-105 transition text-white text-2xl font-semibold font-italic' onClick={() => window.open("https://gi-disease-detection-system.vercel.app/")}>
               Gi Diesies classifications
              </div>

              <div className='bg-gray-900 p-5 rounded-xl hover:scale-105 transition text-white text-2xl font-semibold font-italic'>
                firewall
              </div>

              <div className='bg-gray-900 p-5 rounded-xl hover:scale-105 transition'>
                Image Classifier
              </div>

            </div>

          </div>

      }

    </>

  )
}

export default AI