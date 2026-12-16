import React from 'react'
import Card1 from './Card1'

const Aboutme = () => {
  return (
    <section id="about" className="bg-olive-900 py-20">
      <div className="container-fluid">
        <div className="flex flex-col items-center mb-12">
          <div className="flex flex-col md:flex-row gap-2 items-center justify-center mb-6">
            <p className="font-bold text-fluid-3xl text-violet-500">About </p>
            <p className="text-white font-bold text-fluid-3xl">Me</p>
          </div>
          <p className="text-gray-300 text-fluid-base text-center max-w-2xl">
            Get to know more about my background and passion
          </p>
        </div>

        <div className="flex flex-col md:flex-row gap-8 md:gap-12">
          {/* Left side - placeholder for image or illustration */}
          <div className="w-full md:w-1/2 flex justify-center hidden md:block">
            <div className="w-full max-w-md aspect-square rounded-2xl bg-gradient-to-br from-violet-600/20 to-cyan-500/20 border border-violet-500/30 flex items-center justify-center">
              <svg
                className="w-1/2 h-1/2 text-violet-400/50"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
                />
              </svg>
            </div>
          </div>

          {/* Right side - content */}
          <div className="w-full md:w-1/2">
            <p className="text-white font-semibold text-fluid-2xl mb-6 text-center md:text-left">
              My Journey
            </p>
            <div className="space-y-6 text-gray-300 text-fluid-base leading-relaxed">
              <p>
                I'm a passionate full-stack developer focused on building modern, scalable, and user-friendly web applications. I enjoy solving real-world problems through clean code, efficient design, and strong problem-solving skills in Data Structures &amp; Algorithms.
              </p>
              <p>
                My journey started with learning the fundamentals of web development and gradually evolved into creating dynamic full-stack applications using modern technologies. I'm constantly improving my skills in frontend and backend development while exploring better ways to build fast, responsive, and impactful digital experiences.
              </p>
              <p>
                Beyond coding, I enjoy learning new technologies, working on personal projects, practicing DSA, and turning ideas into functional products that create real value.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 mt-10">
              <Card1
                icon="fa-solid fa-lightbulb"
                tittle="Innovative"
                desc="I enjoy solving complex problems and building modern web applications with clean and scalable solutions."
              />
              <Card1
                icon="fa-solid fa-paintbrush"
                tittle="Modern Development"
                desc="Building scalable full-stack applications using React, Node.js, Express, and MongoDB."
              />
              <Card1
                icon="fa-solid fa-angles-right"
                tittle="Clean Code"
                desc="I write maintainable, efficient code following best practices and modern patterns."
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Aboutme