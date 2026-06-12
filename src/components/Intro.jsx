import React from 'react'
import { useNavigate } from "react-router-dom";
import page1 from "../assets/page1.jpg";

const Intro = () => {
  const navigate = useNavigate();

  const handleContact = () => {
    document.getElementById("contact").scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <div className='bg-slate-900 pb-40 flex'>
      <div className='w-1/2 pt-36 pl-8'>
        <div className='flex gap-4'>
          <p className='text-white text-6xl font-bold'>Hi, I'm</p>
          <p className='text-6xl font-bold text-violet-600'>
            SYED KASHIF
          </p>
        </div>

        <div className='flex'>
          <p className='text-white text-3xl font-semibold pt-6'>
            Full Stack Developer
          </p>
          <p className='text-4xl font-bold text-violet-600 pt-4 pl-2'>
            |
          </p>
        </div>

        <div className='text-white font-medium text-xl pt-8'>
          <p>
            I create stunning web experiences with modern technologies and
            innovative design.
          </p>
        </div>

        <div className='flex gap-8 pt-6'>
          <button
            className='bg-violet-700 text-white h-10 w-36 text-lg rounded-xl mb-4 hover:bg-violet-800'
            onClick={() => navigate("/frontend")}
          >
            View Work
          </button>

          <button
            className='border-2 border-violet-700 text-white text-lg h-10 w-36 rounded-xl hover:bg-slate-600'
            onClick={handleContact}
          >
            Contact Me
          </button>
        </div>
      </div>

      <div>
        <img
          src={page1}
          alt="Profile"
          className="rounded-full h-66 w-64 mt-28 ml-36 bg-pink-400 float-animation"
        />
      </div>
    </div>
  );
};

export default Intro;