import React from 'react'
import Navbar from './components/NavBar'

import Footer from './components/Footer'
import Home from './components/Home'
import PickCart from './components/PickCart'
import About from './components/About'
import Faq from './components/Faq'
import Banner from './components/Banner'
import Testimonials from './components/Testimonials'


const App = () => {
  return (
    <>
    <Navbar/>
    <Home/>
    <PickCart/>
    <Testimonials/>
    <About/>
    <Banner/>
    <Faq/>
    <Footer/>
    </>
  )
}

export default App