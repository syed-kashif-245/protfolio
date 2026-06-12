import React from 'react'

const Card1 = ({ icon, tittle, desc }) => {
  return (
    <div className='text-white bg-olive-800 w-[270px] mt-4 rounded-2xl pb-10'>
      <div className='w-6 flex justify-center pl-30 text-purple-400 pt-5 '>
      <i className={icon }></i>
</div>
<div className='text-white text-lg flex justify-evenly pt-4 text-xl font-semibold'>
      <p>{tittle}</p>
</div>
<div className='pl-4 pr-4 text-justify pt-4 text-gray-300 text-medium'>
      <p>{desc}</p>
</div>
    </div>
  )
}

export default Card1