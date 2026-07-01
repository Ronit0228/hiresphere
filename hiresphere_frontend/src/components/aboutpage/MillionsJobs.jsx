// import React from 'react'

import { motion } from "framer-motion";
import { RiArrowRightSLine } from "react-icons/ri";
import useAuthStore from "../../store/authStore";
import { useNavigate } from "react-router-dom";

const MillionsJobs = () => {
    const cards = [
        {
            nums: 130,
            catg: "in Software Development"
        },
        {
            nums: 480,
            catg: "in AI Building"
        },
        {
            nums: 230,
            catg: "in Clound Computing"
        }
    ];

    const {token} = useAuthStore();
    const navigate = useNavigate();

    const handleRedirect = () => {
        token ? navigate("/jobs") : navigate("/signup");
    }

    return (
        <div className="px-5 sm:px-10 lg:px-20 py-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16">          
                <div
                    className="
                        h-87.5 w-full
                        sm:h-100 sm:w-80
                        lg:h-120 lg:w-90
                        bg-cover bg-position-[center_top]
                        rounded-4xl relative
                    "
                    style={{
                        backgroundImage:
                            "url('https://pixelprime.co/themes/jobster-wp/demo-1/wp-content/uploads/2022/06/info-section-image.jpg')",
                    }}
                >
                    <div className="hidden lg:visible absolute lg:flex flex-col gap-4 right-2 top-5 sm:left-60 sm:top-20 lg:left-70 lg:top-40">
                        {
                            cards.map((data, key) => (
                                <motion.div 
                                    initial={{opacity: 0, scale: 0}}
                                    animate={{opacity: 1, scale: 1}}
                                    transition={{
                                        duration: 1,
                                        delay: 0.1,
                                        ease: "easeOut"
                                    }}
                                    key={key} 
                                    className="sm:w-40 lg:w-50 bg-white rounded-2xl font-poppins px-7 py-5 shadow-2xl">
                                        <div className="font-semibold sm:text-[0.8rem] lg:text-[0.9rem] text-black">
                                            <span className="sm:text-[1.2rem] lg:text-[1.4rem]">{data.nums}</span> job offers
                                        </div>
                                        <p className="text-[0.6rem] text-gray-600">
                                        {data.catg} 
                                        </p>
                                </motion.div>
                            ))
                        }
                    </div>
                </div>

                <div>
                    <div className="flex flex-col gap-5">
                        <h1 className="font-bold text-3xl sm:text-4xl lg:text-5xl">
                            Millions of jobs. Find the one that suits you.
                        </h1>
                        <h3 className="text-gray-700 text-sm sm:text-base">
                            Search all the open positions on the web. Get your own personalized salary estimate. Read reviews on over 600,000 companies worldwide.
                        </h3>
                    </div>
                    <div className="mt-8 sm:mt-12 lg:mt-15 flex flex-col gap-3">
                        {["Bring to the table win-win survival", "Capitalize on low hanging fruit to identify", "But I must explain to you how all this"].map((item) => (
                            <p className="font-poppins text-sm font-medium">
                                {item}
                            </p>
                        ))}
                    </div>
                    <div className="mt-10 sm:mt-14 lg:mt-20">
                        <button
                            onClick={handleRedirect}
                            className="
                                flex items-center gap-1
                                px-5 py-2
                                text-[#002745]
                                border-2 border-[#002745]
                                rounded-full
                                font-poppins font-bold
                                hover:bg-[#002745]
                                hover:text-white
                                transition-all duration-300
                            "
                        >
                            {token ? "Explore jobs" : "Get started now"} <RiArrowRightSLine />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default MillionsJobs

