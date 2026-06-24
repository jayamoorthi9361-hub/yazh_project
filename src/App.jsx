import { useState, useEffect } from 'react'
import './index.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Timeline from './components/Timeline'
import Gallery from './components/Gallery'
import Reasons from './components/Reasons'
import LoveLetter from './components/LoveLetter'
import FutureDreams from './components/FutureDreams'
import Surprise from './components/Surprise'
import Footer from './components/Footer'

function App() {
  useEffect(() => {
    // Create floating hearts
    const createFloatingHearts = () => {
      const heart = document.createElement('div')
      heart.className = 'floating-heart'
      heart.innerHTML = '❤️'
      heart.style.left = Math.random() * 100 + '%'
      heart.style.animationDuration = (Math.random() * 3 + 4) + 's'
      document.body.appendChild(heart)
      setTimeout(() => heart.remove(), 7000)
    }

    const interval = setInterval(createFloatingHearts, 500)
    return () => clearInterval(interval)
  }, [])

  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Timeline />
      <Gallery />
      <Reasons />
      <LoveLetter />
      <FutureDreams />
      <Surprise />
      <Footer />
    </>
  )
}

export default App
