import React from 'react'
import Card3 from './Card3'
import { Link } from 'react-router-dom'
const Projects = () => {
  return (
    <div className='bg-gradient-to-b from-slate-900 via-gray-900 to-black py-24 px-6 overflow-hidden'>

      
      <div className='flex justify-center items-center gap-4 mb-24'>

        <div className='h-1 w-20 bg-gradient-to-r from-cyan-400 to-violet-500 rounded-full'></div>

        <h1 className='text-6xl font-black tracking-wide'>

          <span className='text-white'>
            My
          </span>

          {' '}

          <span className='bg-gradient-to-r from-cyan-400 to-violet-500 bg-clip-text text-transparent'>
            Projects
          </span>

        </h1>

        <div className='h-1 w-20 bg-gradient-to-r from-violet-500 to-cyan-400 rounded-full'></div>

      </div>

      
      <div className='flex flex-wrap justify-center gap-12'>

       <Link to="/Ai">

  <Card3
    img1="/image.png"
    head="AI/ML"
  />

</Link>
<Link to="/fullstack">
        <Card3
          img1="/image1.png"
          head="FULL STACK"
        />
</Link>
<Link to="/frontend">
        <Card3
          img1="/frontent.png"
          head="FRONTEND PROJECTS"
        />
</Link>
      </div>

    </div>
  )
}

export default Projects