import React from 'react'
import Card2 from './Card2'

const Myskills = () => {
  return (
    <section id="skills" className="bg-olive-900 py-20">
      <div className="container-fluid">
        <div className="flex flex-col items-center text-center mb-12">
          <div className="flex gap-2 items-center justify-center mb-4">
            <p className="text-white font-bold text-fluid-3xl">My </p>
            <p className="text-[oklch(55.8%_0.288_302.321)] font-bold text-fluid-3xl">Skills</p>
          </div>
          <p className="text-gray-400 text-fluid-base max-w-2xl">
            Technologies I work with to bring ideas to life
          </p>
        </div>

        <div className="flex flex-col md:flex-row flex-wrap gap-6 md:gap-8 justify-center">
          <Card2
            icon="fa-brands fa-react"
            tittle="Frontend Development"
            desc="Building responsive and interactive user interfaces with modern frameworks."
            s1="React"
            s2="Tailwind CSS"
            s3="CSS"
            s4="JavaScript"
          />
          <Card2
            icon="fa-solid fa-server"
            tittle="Backend Development"
            desc="Building scalable server-side applications and RESTful APIs."
            s1="Node.js"
            s2="Express.js"
            s3="MongoDB"
            s4="JWT Auth"
          />
          <Card2
            icon="fa-solid fa-database"
            tittle="Database Management"
            desc="Designing and optimizing databases for performance and scalability."
            s1="MongoDB"
            s2="PostgreSQL"
            s3="MySQL"
            s4="Firebase"
          />
          <Card2
            icon="fa-solid fa-screwdriver-wrench"
            tittle="Tools & Technologies"
            desc="Using modern development tools and technologies to build, and deploy efficient web applications smoothly."
            s1="Git"
            s2="GitHub"
            s3="VS Code"
            s4="Postman"
          />
          <Card2
            icon="fa-solid fa-code"
            tittle="Problem Solving"
            desc="Solving programming challenges and building efficient algorithms."
            s1="Java"
            s2="DSA"
            s3="OOP"
            s4="Algorithms"
          />
          <Card2
            icon="fa-solid fa-rocket"
            tittle="Deployment"
            desc="Deploying and hosting modern web applications on cloud platforms."
            s1="Vercel"
            s2="Netlify"
            s3="Render"
            s4="GitHub Pages"
          />
        </div>
      </div>
    </section>
  )
}

export default Myskills