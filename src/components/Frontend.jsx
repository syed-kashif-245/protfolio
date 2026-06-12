import React, { useEffect, useState } from 'react'

const Frontend = () => {

  const [showProjects, setShowProjects] = useState(false)

  useEffect(() => {

    setTimeout(() => {
      setShowProjects(true)
    }, 5000)

  }, [])

  return (

    !showProjects ?

      <div className='min-h-screen bg-black text-white flex items-center justify-center'>

        <h1 className='text-6xl font-bold text-cyan-400'>
          Frontend
        </h1>

      </div>

      :

      <div className='min-h-screen bg-black text-white p-10'>

        <h1 className='text-5xl font-bold mb-10 text-cyan-400'>
          My Frontend Projects
        </h1>

        <div className='grid grid-cols-3 gap-6'>

          <div
            className='bg-gray-900 p-5 rounded-xl hover:scale-105 transition text-white text-2xl font-semibold italic cursor-pointer'
            onClick={() => window.open("https://sd-hub-beta.vercel.app/")}
          >
            Sd Hub
          </div>

          <div className='bg-gray-900 p-5 rounded-xl hover:scale-105 transition text-white text-2xl font-semibold italic'>
            Real estate
          </div>

           <div
            className='bg-gray-900 p-5 rounded-xl hover:scale-105 transition text-white text-2xl font-semibold italic cursor-pointer'
            onClick={() => window.open("https://to-do-list-nine-pi-20.vercel.app/")}
          >
            To-Do-List
          </div>
           <div
            className='bg-gray-900 p-5 rounded-xl hover:scale-105 transition text-white text-2xl font-semibold italic cursor-pointer'
            onClick={() => window.open("https://traffic-project-pi.vercel.app/")}
          >
            Traffic-Lights
          </div>
          <div
            className='bg-gray-900 p-5 rounded-xl hover:scale-105 transition text-white text-2xl font-semibold italic cursor-pointer'
            onClick={() => window.open("https://calculator-project-ashen-eight.vercel.app/")}
          >
            Calculator
          </div>
          <div
            className='bg-gray-900 p-5 rounded-xl hover:scale-105 transition text-white text-2xl font-semibold italic cursor-pointer'
            onClick={() => window.open("https://registration-project-nine.vercel.app/")}
          >
            Registration Form
          </div>
          <div
            className='bg-gray-900 p-5 rounded-xl hover:scale-105 transition text-white text-2xl font-semibold italic cursor-pointer'
            onClick={() => window.open("https://fetch-data-ecru.vercel.app/")}
          >
            Fetching Data
          </div>
           <div
            className='bg-gray-900 p-5 rounded-xl hover:scale-105 transition text-white text-2xl font-semibold italic cursor-pointer'
            onClick={() => window.open("https://clock-project-phi.vercel.app/")}
          >
            Timer
          </div>
           <div
            className='bg-gray-900 p-5 rounded-xl hover:scale-105 transition text-white text-2xl font-semibold italic cursor-pointer'
            onClick={() => window.open("https://coursera-olive.vercel.app/")}
          >
            Coursera
          </div>
          <div
            className='bg-gray-900 p-5 rounded-xl hover:scale-105 transition text-white text-2xl font-semibold italic cursor-pointer'
            onClick={() => window.open("https://colour-rust.vercel.app/")}
          >
            Colour
          </div>
          <div
            className='bg-gray-900 p-5 rounded-xl hover:scale-105 transition text-white text-2xl font-semibold italic cursor-pointer'
            onClick={() => window.open("https://number-guess-game-two-lyart.vercel.app/")}
          >
            Guess Number
          </div>
          <div
            className='bg-gray-900 p-5 rounded-xl hover:scale-105 transition text-white text-2xl font-semibold italic cursor-pointer'
            onClick={() => window.open("https://snake-game-tau-roan.vercel.app/")}
          >
            Snake Game
          </div>
        </div>

      </div>

  )
}

export default Frontend