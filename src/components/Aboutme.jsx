import React from 'react'
import Card1 from './Card1'

const Aboutme = () => {
  return (
    <div className='bg-olive-900 '>
    <div className='flex justify-center pt-40 gap-4'>
      <p className='text-3xl font-bold text-violet-500 '>About </p><p className='text-white font-bold text-3xl'>Me</p>
      
    </div>
    <div>
      <p className='text-gray-300 flex justify-center mt-5 mb-4'>Get to know more about my background and passion</p>
    </div>
    <div className='flex'>
    <div className='w-1/2'>

    </div>
    <div className='w-1/2 ml-10'>
      <p className='text-white font-semibold text-2xl ml-30 mb-5'>My Journey</p>
      <p className='text-gray-300 mt-8'>I’m a passionate full-stack developer focused on building modern, scalable, and user-friendly web applications. I enjoy solving real-world problems through clean code, efficient design, and strong problem-solving skills in Data Structures & Algorithms.</p>
      <p className='text-gray-300 mt-8'>My journey started with learning the fundamentals of web development and gradually evolved into creating dynamic full-stack applications using modern technologies. I’m constantly improving my skills in frontend and backend development while exploring better ways to build fast, responsive, and impactful digital experiences.</p>
      <p className='text-gray-300 mt-8'>Beyond coding, I enjoy learning new technologies, working on personal projects, practicing DSA, and turning ideas into functional products that create real value.</p>
      <div className='flex flex-wrap gap-x-10 gap-y-2'>
        <Card1 icon="fa-solid fa-lightbulb" tittle="Innovative" desc="I enjoy solving complex problems and building modern web applications with clean and scalable solutions."/>
        <Card1 icon=" fa-solid fa-paintbrush" tittle="Modern Development" desc="Building scalable full-stack applications using React, Node.js, Express, and MongoDB."/>
        <Card1 icon= "fa-solid fa-angles-right" tittle="Clean Code" desc="I write maintainable, efficient code following best practices and modern patterns." />
      </div>
    </div>
    </div>
    </div>
   
 
    
  )
}

export default Aboutme