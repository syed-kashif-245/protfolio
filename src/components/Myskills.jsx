import React from 'react'
import Card2 from './Card2'

const Myskills = () => {
  return (
    <div className='bg-olive-900 pt-48 pb-10'>
        <div className='flex flex-col items-center'>
            <div className='text-white text-3xl font-bold flex gap-x-5'>
        <p className=''>My </p><p className='text-violet-400'>Skills</p></div>
        <p className="text-gray-400 text-lg ">Technologies I work with to bring ideas to life</p>
</div>
<div className=' mt-10 flex flex-wrap gap-x-8 justify-evenly gap-y-8 pb-10'>
    <Card2 icon="fa-brands fa-react" tittle="Frontend Development" desc="Building responsive and interactive user interfaces with modern frameworks."  s1="React" s2="tailwind.css" s3="css" s4="javascript" />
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

  s1="Java programming"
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
  )
}

export default Myskills