import React, { useEffect, useState } from 'react'

const Use = () => {
    const [count,setcount]=useState(0);
    useEffect(()=>{
        alert("heyy")
    },[count])
  return (
    <button className="bg-blue" onClick={()=>{
        setcount(count+1);
    }}>click me {count}</button>
  )
}

export default Use