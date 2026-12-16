import React from 'react'

const Journey = () => {
  const timelineData = [
    {
      year: "2024 • Jan",
      title: "Started Java Development",
      desc: "Learned Java fundamentals, OOP concepts, and core programming basics.",
      color: "cyan-400",
      borderColor: "cyan-500",
      shadowColor: "cyan-400",
    },
    {
      year: "2024 • April",
      title: "Started DSA & Problem Solving",
      desc: "Practicing Data Structures and Algorithms to improve coding and logical thinking skills.",
      color: "violet-400",
      borderColor: "violet-500",
      shadowColor: "violet-400",
    },
    {
      year: "2025 • March",
      title: "Joined Suntek",
      desc: "Improved problem-solving skills and coding confidence through continuous practice and learning.",
      color: "orange-400",
      borderColor: "orange-500",
      shadowColor: "orange-400",
    },
    {
      year: "2026 • March",
      title: "Started Development at SD Hub",
      desc: "Worked on frontend and full stack projects using React, Tailwind CSS, and modern web technologies.",
      color: "blue-400",
      borderColor: "blue-500",
      shadowColor: "blue-400",
    },
    {
      year: "2026",
      title: "Preparing for Software Development Roles",
      desc: "Focused on DSA, impactful projects, and full stack development for software engineering opportunities.",
      color: "green-400",
      borderColor: "green-500",
      shadowColor: "green-400",
    },
  ]

  return (
    <section id="journey" className="bg-gradient-to-b from-black via-slate-900 to-black text-white py-20">
      <div className="container-fluid">
        <div className="flex flex-col items-center text-center mb-12">
          <div className="flex gap-4 items-center justify-center mb-6 flex-wrap">
            <div className="h-1 w-16 md:w-20 bg-gradient-to-r from-cyan-400 to-violet-500 rounded-full" />
            <h1 className="text-fluid-4xl md:text-6xl font-black tracking-wide bg-gradient-to-r from-cyan-400 via-violet-500 to-pink-500 bg-clip-text text-transparent">
              My Journey
            </h1>
            <div className="h-1 w-16 md:w-20 bg-gradient-to-r from-violet-500 to-pink-500 rounded-full" />
          </div>
        </div>

        <div className="relative max-w-4xl mx-auto">
          {/* Vertical line - hidden on mobile, shown on desktop */}
          <div className="hidden lg:absolute lg:left-1/2 lg:top-0 lg:h-full lg:w-1 lg:bg-gradient-to-b lg:from-cyan-400 lg:via-violet-500 lg:to-pink-500 lg:rounded-full lg:transform lg:-translate-x-1/2 lg:shadow-lg lg:shadow-violet-500/50" />

          <div className="space-y-10">
            {timelineData.map((item, index) => (
              <div
                key={index}
                className={`relative ${index % 2 === 0 ? 'lg:flex lg:justify-start' : 'lg:flex lg:justify-end'}`}
              >
                {/* Mobile: simple stacked cards with left border */}
                <div className="w-full lg:w-[42%] relative">
                  {/* Mobile timeline indicator */}
                  <div className="lg:hidden absolute left-0 top-4 bottom-0 w-1 bg-gradient-to-b from-cyan-400 via-violet-500 to-pink-500 rounded-r-full" />

                  <div className={`lg:pr-8 lg:text-right ${index % 2 === 1 ? 'lg:pl-8 lg:text-left lg:ml-auto' : ''} relative`}>
                    {/* Dot on the line - desktop only */}
                    <div className={`hidden lg:absolute lg:top-4 lg:w-6 lg:h-6 lg:rounded-full lg:border-4 lg:border-slate-900 lg:shadow-lg ${
                      index % 2 === 0
                        ? `lg:right-[-17px] bg-${item.color}`
                        : `lg:left-[-17px] bg-${item.color}`
                    } lg:shadow-${item.shadowColor}`} />

                    <div className={`bg-gray-900/90 border border-${item.borderColor} rounded-3xl p-5 md:p-6 shadow-xl hover:scale-[1.02] hover:shadow-lg transition-all duration-500 ${index % 2 === 1 ? 'lg:ml-auto' : ''} relative`}>
                      <h2 className={`text-${item.color} font-bold text-fluid-sm md:text-lg`}>
                        {item.year}
                      </h2>

                      <h1 className="text-fluid-xl md:text-2xl font-extrabold mt-2">
                        {item.title}
                      </h1>

                      <p className="text-gray-400 text-fluid-sm md:text-sm mt-4 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Journey