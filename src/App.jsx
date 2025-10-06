import { useState } from 'react'
import './App.css'
import Header from './components/header'
import Section from './components/section'
import Section2 from './components/section2'
import Section3 from './components/section3'
import Section4 from './components/section4'
import Section5 from './components/section5'
import Section6 from './components/section6'
import Footer from './components/footer'
function App() {

  return (
    <>
      <div className='max-w max-h bg-[#181818]'>
        <Header />
        <Section />
        <Section2 />
        <Section3 />
        <Section4 />
        <Section5 />
        <Section6 />
        <Footer />
      </div>
    </>
  )
}

export default App
