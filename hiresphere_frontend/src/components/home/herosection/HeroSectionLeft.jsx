// import React from 'react'

import { BiSearchAlt } from "react-icons/bi"
import { GiWorld } from "react-icons/gi"
import { Link } from "react-router-dom";

const HeroSectionLeft = () => {

    const popularSearches = ["designer", "web developer", "Java Developer", "Team leader", "Fullstack", "Web", "Financial Analyst", "Software", "Senior", "Techn"];

    return (
        <div className="flex flex-col gap-5 sm:gap-10">
            <div>
                <h1 className="font-poppins text-3xl sm:text-5xl xl:text-6xl font-bold ">Find the perfect <br /> job for you</h1>
            </div>

            <div>
                <p className="font-poppins text-sm sm:text-[1rem] xl:text-[1.1rem] text-black/90">Search your career opportunity through 12,800 jobs</p>
            </div>

            <div className="mt-5">
                <form className="bg-white px-5 sm:px-8 md:px-10 py-4 rounded-3xl md:rounded-full shadow-md
                 grid grid-cols-1 md:grid-cols-[1fr_auto_1fr_auto] gap-4 md:gap-0 items-center">

                    {/* Job Title */}
                    <input
                        type="text"
                        placeholder="Job Title or Keyword"
                        className="outline-none border-none focus:outline-none font-poppins w-full"
                    />

                    {/* Divider - desktop only */}
                    <div className="hidden md:block self-stretch w-px bg-gray-300 mx-4"></div>

                    {/* Location */}
                    <div className="flex gap-2 items-center">
                        <GiWorld className="text-gray-500" />
                        <input
                            type="text"
                            placeholder="Location"
                            className="outline-none border-none focus:outline-none font-poppins w-full"
                        />
                    </div>

                    {/* Search Button */}
                    <button
                        type="submit"
                        className="w-full md:w-10 h-10 md:h-10
                                flex items-center justify-center
                                text-white bg-blue-600 rounded-full
                                cursor-pointer transition-colors duration-300
                                hover:bg-[#002745]"
                    >
                        <BiSearchAlt className="text-xl" />
                    </button>

                </form>
            </div>

            <div className="flex flex-col gap-2 mt-10">
                <h1 className="font-poppins text-[1.1rem] font-semibold">Popular Searches</h1>
                <div className=" flex flex-wrap gap-3">
                    {popularSearches.map((search, index) => (
                        <Link className="bg-[#dae9f6] rounded-2xl px-3 py-1 text-[#26a5e5] text-[0.8rem] font-poppins" key={index} href="">{search}</Link>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default HeroSectionLeft