import React from 'react'
const Card2 = ({ icon, tittle, desc, s1, s2, s3, s4 }) => {
  return (
     <div className="w-[350px] h-[300px] bg-olive-800 pl-10 pr-10 rounded-4xl">
            <div className='flex gap-x-4 pt-6'>
        <i className={`${icon} text-5xl text-violet-600 `} ></i>
        <p className='text-2xl font-semibold text-white'>{tittle}</p></div>
        <p className='text-medium text-gray-500 pt-4'>{desc}</p>
        <div className='flex flex-wrap text-white gap-x-2 gap-y-2 pt-4'>
            <p className='bg-violet-700 rounded-3xl p-2'>{s1}</p>
            <p className='bg-violet-700 rounded-3xl p-2'>{s2}</p>
            <p className='bg-violet-700 rounded-3xl p-2'>{s3}</p>
            <p className='bg-violet-700 rounded-3xl p-2'>{s4}</p>
        </div>
    </div>
  )
}

export default Card2