import React from 'react'
import Hero from '../Components/Home/Hero'
import About from '../Components/Home/About'
import HeroFooter from '../Components/Home/HeroFooter'
import Banner from '../Components/Home/Banner'
import Project from '../Components/Home/Project'
import Teams from '../Components/Home/Teams'
import Testimonials from '../Components/Home/Testimonials'
import Video from '../Components/Home/Video'
import Contact from '../Components/Home/Contact'
import Blogs from '../Components/Home/Blogs'
import Clients from '../Components/Home/Clients'

const Home = () => {
  return (
    <>
    <div>
        <Hero />
        <HeroFooter />
        <About />
        <Banner />
        <Project />
        <Teams />
        <Testimonials />
        <Video />
        <Contact />
        <Blogs />
        <Clients />
    </div>

    </>
  )
}

export default Home
