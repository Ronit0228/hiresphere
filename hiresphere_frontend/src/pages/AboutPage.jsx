// import React from 'react'

import AboutDescription from "../components/aboutpage/AboutDescription"
import AboutHero from "../components/aboutpage/AboutHero"
import AboutMore from "../components/aboutpage/AboutMore"
import MillionsJobs from "../components/aboutpage/MillionsJobs"
import Reviews from "../components/aboutpage/Reviews"
import UpToDateSection from "../components/home/UpToDateSection"
import useAuthStore from "../store/authStore"

const AboutPage = () => {

  const { token } = useAuthStore(); 
  return (
    <div >
        <AboutHero />
        <AboutDescription />
        <AboutMore />
        <MillionsJobs />
        <Reviews />
        {token ? "" : <UpToDateSection />}
        
    </div>
  )
}

export default AboutPage