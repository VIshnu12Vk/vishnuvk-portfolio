import { useState } from 'react'
import Certification from './pages/Certification'
import Contacts from './pages/Contacts'
import Portfolio from './pages/Portfolio'
import Projects from './pages/Projects'
import Skills from './pages/Skills'
function App() {

  return (
    <div className="fullpage">
      <Portfolio/>
      <Skills/>
      <Projects/>
      <Certification/>
      <Contacts/>
    </div>
  )
}

export default App
