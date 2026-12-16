import React from 'react'

const Card2 = ({ icon, tittle, desc, s1, s2, s3, s4 }) => {
  return (
    <div className="w-full md:w-[350px] flex-1 min-w-[280px] bg-olive-800 p-6 rounded-2xl">
      <div className="flex gap-4 mb-4">
        <i className={`${icon} text-4xl text-[oklch(55.8%_0.288_302.321)]`} />
        <p className="text-fluid-xl font-semibold text-white self-center">{tittle}</p>
      </div>
      <p className="text-gray-400 text-fluid-sm mb-6 leading-relaxed">{desc}</p>
      <div className="flex flex-wrap gap-2">
        <span className="bg-[oklch(55.8%_0.288_302.321)]/30 text-white text-fluid-xs px-3 py-1.5 rounded-full">{s1}</span>
        <span className="bg-[oklch(55.8%_0.288_302.321)]/30 text-white text-fluid-xs px-3 py-1.5 rounded-full">{s2}</span>
        <span className="bg-[oklch(55.8%_0.288_302.321)]/30 text-white text-fluid-xs px-3 py-1.5 rounded-full">{s3}</span>
        <span className="bg-[oklch(55.8%_0.288_302.321)]/30 text-white text-fluid-xs px-3 py-1.5 rounded-full">{s4}</span>
      </div>
    </div>
  )
}

export default Card2