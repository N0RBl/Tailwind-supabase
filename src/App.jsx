import { useState } from 'react'
import './App.css'
import Header from './components/header'
import Section from './components/section'
import Section2 from './components/section2'
import Section3 from './components/section3'
import Section4 from './components/section4'
import Section5 from './components/section5'


function App() {

  return (
    <>
      <div className='w-[100%] h-[100%] bg-[#181818]'>
        <Header />
        <Section />
        <Section2 />
        <Section3 />
        <Section4 />
        <Section5 />
      </div>
    </>
  )
}

export default App
