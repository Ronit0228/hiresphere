// import React from 'react'

import { RiArrowRightSLine } from "react-icons/ri";
import useAuthStore from "../../store/authStore";
import { useNavigate } from "react-router-dom";

const AboutMore = () => {
    const {token} = useAuthStore();
    const navigate = useNavigate();

    const data = [
        {
            image: "https://pixelprime.co/themes/jobster-wp/demo-1/wp-content/uploads/2022/06/service-1-icon.png",
            title: "I am Candidate",
            desc: "You don’t want just any job, you want the right fit. Find it here.",
            path: "/jobs"
        },
        {
            image: "https://pixelprime.co/themes/jobster-wp/demo-1/wp-content/uploads/2022/06/service-3-icon.png",
            title: "I am Recuiter",
            desc: "You don’t want just any candidate, you want the right fit.",
            path: "/candidate"
        }
    ];

    return (
        <div>
            <div
                className="items-center justify-center text-center font-poppins bg-white/70 py-20 sm:py-30 px-10 sm:px-30 flex flex-col gap-20"
            >
                <div className="flex flex-col gap-3">
                    <h1 className="font-bold text-5xl">We want to know more about you</h1>
                    <h3 className="text-gray-700">Select your profile</h3>
                </div>
                
                <div className="flex justify-center">
                    <div className="flex flex-col items-center gap-10 sm:grid sm:grid-cols-2 sm:gap-12 lg:gap-30">
                        {data.map((item, key) => (
                            <div
                                key={key}
                                className="flex flex-col items-center text-center sm:items-start sm:text-left gap-5 max-w-xs"
                            >
                                <div className="h-60 w-60 rounded-2xl bg-[#fff0d9] overflow-hidden">
                                    <img
                                        className="hover:scale-80 transition-all duration-300"
                                        src={item.image}
                                        alt={item.title}
                                    />
                                </div>

                                <h1 className="text-xl font-medium">
                                    {item.title}
                                </h1>

                                <p className="text-gray-700 text-[0.9rem]">
                                    {item.desc}
                                </p>

                                <button
                                    onClick={() => navigate(token ? item.path : "/login")}
                                    className="flex items-center gap-2 text-blue-600 cursor-pointer hover:text-blue-800 hover:scale-105">
                                    Explore <RiArrowRightSLine />
                                </button>
                            </div>
                        ))}
                    </div>
                </div>      
            </div>
        </div>
    )
}

export default AboutMore