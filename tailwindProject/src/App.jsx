import React from 'react'
import Navbar from './component/navbar.jsx'
import Hero from './component/hero.jsx'
import Section2 from './component/section2.jsx'
import Section3 from './component/section3.jsx'
import Section4 from './component/section4.jsx'
import Section5 from './component/section5.jsx'
import Section6 from './component/section6.jsx'
import Section7 from './component/section7.jsx'
import Section8 from './component/section8.jsx'
import Section9 from './component/section9.jsx'
import Section10 from './component/section10.jsx'

const App = () => {
  return (
    <div className="relative min-h-screen w-[1440px] mx-auto">
      <Navbar/>
      <Hero/>
      <Section2/>
      <Section3/>
      <Section4/>
      <Section5/>
      <Section6/>
      <Section7/>
      <Section8/>
      <Section9/>
      <Section10/>
    </div>
  )
}

export default App
