// import React from 'react'

const AboutHero = () => {
  return (
    <div>
        <div
            className="w-full h-60 sm:h-80 lg:h-110 bg-cover bg-position-[center_top] sm:bg-center relative"
            style={{
                backgroundImage:
                "url('https://pixelprime.co/themes/jobster-wp/demo-1/wp-content/uploads/2022/06/company-hero-3-1920x1280.jpg')",
            }}
            >
            <div className="absolute inset-0 bg-black/50"></div>

            <div className="relative z-10 flex items-center justify-center h-full px-4">
                <h1 className="text-white text-2xl sm:text-5xl lg:text-6xl font-bold text-center max-w-4xl">
                We help companies and candidates find the right fit
                </h1>
            </div>
        </div>
    </div>
  )
}

export default AboutHero
