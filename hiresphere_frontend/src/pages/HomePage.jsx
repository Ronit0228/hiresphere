// import React from 'react'

import CategorySection from "../components/home/categorySection/CategorySection"
import CompanySection from "../components/home/CompanySection"
import HeroSection from "../components/home/herosection/HeroSection"
import JobOffer from "../components/home/jobofferSection/JobOffer"
import UpToDateSection from "../components/home/UpToDateSection"
// import Navbar from "../components/Navbar"

const HomePage = () => {

    return (
        <div className="bg-[#e6f0f9]">
            <HeroSection />
            <CategorySection />
            <JobOffer />
            <CompanySection />
            <UpToDateSection />
        </div>
    )
}

export default HomePage