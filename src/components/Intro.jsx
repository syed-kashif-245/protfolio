import React from 'react'
import { useNavigate } from "react-router-dom";
import page1 from "../assets/page1.jpg";

const Intro = () => {
  const navigate = useNavigate();

  const handleContact = () => {
    document.getElementById("contact")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <section id="home" className="relative bg-slate-900 min-h-screen flex items-center">
      <div className="container-fluid w-full py-20">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12">
          {/* Left Content */}
          <div className="w-full md:w-1/2 flex flex-col items-center md:items-start text-center md:text-left">
            <div className="flex flex-col md:flex-row gap-2 items-center justify-center md:justify-start mb-6">
              <p className="text-white font-bold text-fluid-4xl">Hi, I'm</p>
              <p className="font-bold text-fluid-4xl text-[oklch(55.8%_0.288_302.321)]">
                SYED KASHIF
              </p>
            </div>

            <div className="flex flex-col md:flex-row items-center gap-2 mb-8">
              <p className="text-white font-semibold text-fluid-xl">
                Full Stack Developer
              </p>
              <p className="font-bold text-fluid-2xl text-[oklch(55.8%_0.288_302.321)]">
                |
              </p>
            </div>

            <div className="text-white font-medium text-fluid-base mb-10 max-w-xl">
              <p>
                I create stunning web experiences with modern technologies and
                innovative design.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto justify-center md:justify-start">
              <button
                className="touch-target bg-[oklch(55.8%_0.288_302.321)] text-white font-semibold rounded-xl hover:bg-[oklch(55.8%_0.288_302.321)]/90 transition-all duration-300 px-8 py-3 text-fluid-base"
                onClick={() => navigate("/frontend")}
              >
                View Work
              </button>

              <button
                className="touch-target border-2 border-[oklch(55.8%_0.288_302.321)] text-white font-semibold rounded-xl hover:bg-white/10 transition-all duration-300 px-8 py-3 text-fluid-base"
                onClick={handleContact}
              >
                Contact Me
              </button>
            </div>
          </div>

          {/* Right Image */}
          <div className="w-full md:w-1/2 flex justify-center md:justify-end relative">
            <div className="relative">
              <img
                src={page1}
                alt="Syed Kashif - Full Stack Developer"
                className="rounded-full max-w-[320px] w-full aspect-square md:max-w-[380px] object-cover float-animation border-4 border-[oklch(55.8%_0.288_302.321)]/30"
              />
              {/* Decorative elements */}
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-[oklch(55.8%_0.288_302.321)]/20 rounded-full blur-3xl hidden md:block" />
              <div className="absolute -bottom-4 -left-4 w-24 h-24 bg-cyan-500/20 rounded-full blur-3xl hidden md:block" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Intro;