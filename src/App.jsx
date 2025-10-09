import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
// import './App.css'
import Navbar from './components/Navbar/Navbar'
import ResponsiveMenu from './components/Navbar/ResponsiveMenu'
import Hero from './components/Hero/Hero'
import Menu from './components/Menu/Menu'
import { Banner } from './components/Banners/Banner'
import { Banner2 } from './components/Banners/Banner2'
import Banner3 from './components/Banners/Banner3'
import Footer from './components/Footers/Footer'

function App() {

  return (
    <>
      <main className='overflow-x-hidden'>
        <Navbar/>
        <Hero/>
        <Menu/>
        <Banner/>
        <Banner2/>
        <Banner3/>
        <Footer/>
      </main>
    </>
  )
}

export default App
