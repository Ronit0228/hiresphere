// import React from 'react'

import HeroSectionLeft from "./HeroSectionLeft"
import HeroSectionRight from "./HeroSectionRight"

const HeroSection = () => {
  return (
    <div className="px-5 sm:px-15 py-5">
        <div className="xl:grid xl:grid-cols-2 gap-10 mt-10 sm:mt-20">
            <HeroSectionLeft />
            <HeroSectionRight />
        </div>
    </div>
  )
}

export default HeroSection