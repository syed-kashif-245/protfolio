import React from 'react'

const Card1 = ({ icon, tittle, desc }) => {
  return (
    <div className="text-white bg-olive-800 w-full sm:max-w-[270px] flex-1 mt-4 rounded-2xl pb-6 px-4">
      <div className="w-6 flex justify-center text-[oklch(55.8%_0.288_302.321)] pt-5">
        <i className={icon} />
      </div>
      <div className="text-white flex justify-center pt-4 text-fluid-lg font-semibold">
        <p>{tittle}</p>
      </div>
      <div className="px-4 pt-4 text-center text-gray-300 text-fluid-sm leading-relaxed">
        <p>{desc}</p>
      </div>
    </div>
  )
}

export default Card1