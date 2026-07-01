// import React from 'react'
import { motion } from "framer-motion";

const HeroSectionRight = () => {

  const jobBox = [
    {
      num: "319+",
      offer: "job offers",
      desc: "in Business Development"
    },
    {
      num: "550+",
      offer: "job offers",
      desc: "in Java Development"
    },
    {
      num: "220+",
      offer: "job offers",
      desc: "in Mern Development"
    },
  ]

  return (
    <div className="hidden xl:flex justify-center px-20 relative">
        <div className="relative w-85 h-115 ">
          {/* Main Image Card */}
          <motion.div 
            initial={{ opacity: 0.9}}
            animate={{ opacity: 1 }}
            transition={{
                duration: 0.8,
                ease: "easeOut"
            }}
            className="relative w-full h-full rounded-4xl overflow-hidden shadow-xl z-30"
          >
            <img
                className="w-full h-full object-cover"
                src="https://pixelprime.co/themes/jobster-wp/demo-1/wp-content/uploads/2022/06/hero-bg-1.jpg"
                alt="img"
            />
          </motion.div>

          {/* Back Card 1 */}
          <motion.div 
            initial={{ opacity: 0, rotate: 0 }}
            animate={{ opacity: 1, rotate: 6 }}
            transition={{
                duration: 1,
                delay: 0.3,
                ease: "easeOut"
            }}
            className="absolute inset-0 bg-[#0969c3] rounded-4xl origin-bottom-left z-20"
          />

          {/* Back Card 2 */}
          <motion.div
              initial={{ rotate: 0 }}
              animate={{ rotate: 12 }}
              transition={{
                  duration: 1.2,
                  delay: 0.5,
                  ease: "easeOut"
              }}
              className="absolute inset-0 bg-[#65a2db] rounded-4xl origin-bottom-left z-10"
          />
        </div>

        <motion.div
          initial={{
              opacity: 0,
              y: 80
          }}
          animate={{
              opacity: 1,
              y: 0
          }}
          transition={{
              duration: 0.8,
              delay: 1
          }} 
          className="bg-white px-10 py-4 rounded-4xl flex flex-col gap-5 absolute top-50 left-90 z-40"
        >
          {jobBox.map((jobsData, index) => (
            <div key={index} className="font-poppins">
              <div className="flex gap-5 place-items-baseline">
                <h1 className="text-[1.5rem] font-semibold"> {jobsData.num} </h1>
                <h2 className="text-[1rem] font-semibold"> {jobsData.offer} </h2>
              </div>
              <p className="text-[0.8rem] text-gray-400">{jobsData.desc}</p>
            </div>
          ))}
        </motion.div>
    </div>
  )
}

export default HeroSectionRight 