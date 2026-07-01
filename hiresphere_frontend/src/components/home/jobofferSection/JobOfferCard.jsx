// import React from 'react'

import { AiFillProduct } from "react-icons/ai";
import { BsGraphUpArrow } from "react-icons/bs";
import { FaChartPie, FaRegCalendar, FaTerminal } from "react-icons/fa";
import { GiWorld } from "react-icons/gi";
import { IoIosChatbubbles } from "react-icons/io";
import { RiArrowRightSLine } from "react-icons/ri";
import { Link, useNavigate } from "react-router-dom";

const JobOfferCard = () => {
    const navigate = useNavigate();
    const cardData = [
        { 
            logo: <FaTerminal />, 
            cat: "Software Engineer", 
            title: "Fullstack Web Developer", 
            location: "India, Banglore", 
            type: "Internship", 
            post: "May 8, 2026",
            company : "Gramware"
            
        },
        { 
            logo: <FaTerminal />, 
            cat: "Software Engineer", 
            title: "Java Script Developer", 
            location: "India, Banglore", 
            type: "Full Time", 
            post: "June 1, 2026",
            company : "Accenture"
            
        },
        { 
            logo: <FaTerminal />, 
            cat: "Software Engineer", 
            title: "Java Developer", 
            location: "India, Banglore", 
            type: "Full Time", 
            post: "June 8, 2026",
            company : "Netflix"
            
        },
        { 
            logo: <FaRegCalendar />, 
            cat: "Project Management",
            title: "Software Engineering Team Leader",
            location: "India, Mumbai",
            type: "Full Time", 
            post: "June 4, 2026",
            company : "Google" 
        },
        { 
            logo: <IoIosChatbubbles />, 
            cat: "Customer Service",
            title: "Technical Support Engineer",
            location: "India, Mumbai",
            type: "Full Time", 
            post: "June 10, 2026",
            company : "Delottie" 
        },
        { 
            logo: <FaChartPie />, 
            cat: "Business Development",
            title: "Technical Writer",
            location: "India, Pune",
            type: "Full Time", 
            post: "June 10, 2026",
            company : "EvoFox" 
        },
        { 
            logo: <BsGraphUpArrow />, 
            cat: "Finance",
            title: "Financial Analyst",
            location: "India, Delhi",
            type: "Full Time", 
            post: "June 11, 2026",
            company : "Motorola" 
        },
        { 
            logo: <AiFillProduct />, 
            cat: "Project Management", 
            title: "Product Development", 
            location: "India, Delhi",
            type: "Full Time", 
            post: "June 11, 2026",
            company : "Apple" 
        },
    ];

    return (
        <div className="mt-20 w-full">
            <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-4 gap-5">
                {
                    cardData.map((data, key) => (
                        <div
                            key={key}
                            className="
                                h-70
                                lg:h-80
                                rounded-[30px]
                                p-5
                                sm:p-6
                                bg-white/80
                                font-poppins
                                flex
                                flex-col
                            "
                        >
                            {/* Category */}
                            <div className="flex gap-2 items-center text-gray-700 hover:text-blue-500 transition-all duration-300">
                                <Link className="bg-[#EAF2FA] p-2 sm:p-3 rounded-xl text-sm">
                                {data.logo}
                                </Link>

                                <Link className="text-xs sm:text-sm">
                                {data.cat}
                                </Link>
                            </div>

                            {/* Job Title */}
                            <div className="mt-4 sm:mt-6">
                                <Link className="text-base sm:text-lg font-semibold hover:text-blue-500 transition-all duration-300 line-clamp-2">
                                    {data.title}
                                </Link>
                            </div>

                            {/* Location */}
                            <div className="flex items-center justify-between mt-4">
                                <div className="flex items-center text-xs sm:text-sm font-medium gap-2 hover:text-blue-500 transition-all duration-300">
                                    <GiWorld />
                                    <Link>{data.location}</Link>
                                </div>

                                <p className="text-xs sm:text-sm text-gray-700">
                                    {data.type}
                                </p>
                            </div>

                            {/* Push Footer to Bottom */}
                            <div className="mt-auto">
                                <p className="text-xs sm:text-sm text-gray-500">
                                {data.post} by
                                </p>

                                <Link className="text-sm sm:text-base font-medium hover:text-blue-500 transition-all duration-300">
                                {data.company}
                                </Link>
                            </div>
                        </div>
                    ))
                }
            </div>

            <div className="mt-15">
                <button onClick={() => navigate("/jobs")} className="bg-[#0969c3] text-white text-[1.2rem] font-poppins flex items-center font-semibold px-5 py-2 rounded-4xl gap-3 cursor-pointer hover:bg-[#002745] hover:translate-x-2 transition-all duration-300">All Job Offers <RiArrowRightSLine /> </button>
            </div>
        </div>
    )
}

export default JobOfferCard