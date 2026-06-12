import React from 'react'
import { Routes, Route } from 'react-router-dom'

import Header from './components/Header'
import Intro from './components/Intro'
import Aboutme from './components/Aboutme'
import Myskills from './components/Myskills'
import Projects from './components/Projects'
import Journey from './components/Journey'
import Footer from './components/Footer'
import Frontend from './components/Frontend'
import AI from "./components/AI";

function Home() {
  return (
    <>
      <Header />

      <section id="home">
        <Intro />
      </section>

      <section id="about">
        <Aboutme />
      </section>

      <section id="skills">
        <Myskills />
      </section>

      <section id="projects">
        <Projects />
      </section>

      <section id="journey">
        <Journey />
      </section>

      <section id="contact">
        <Footer />
      </section>
    </>
  )
}

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/frontend" element={<Frontend />} />
    <Route path="/ai" element={<AI />} />
    </Routes>
  )
}

export default App