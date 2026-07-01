// import React from 'react'

import { RiArrowRightSLine } from "react-icons/ri"
import { Link } from "react-router-dom"

const CategoryHeader = () => {
  return (
    <div className="mt-10 sm:mt-20 flex flex-col gap-5">
        <div>
            <h1 className="font-poppins text-[2rem] sm:text-[3rem] font-bold">
            Search by Category
            </h1>
        </div>

        <div className="sm:grid sm:grid-cols-2 font-poppins">
            
            {/* Left Content */}
            <div>
                <p className="text-[1rem] text-gray-600">
                    Search your career opportunity with our categories
                </p>

                {/* Mobile Link */}
                <div className="flex sm:hidden mt-4 text-[1.1rem] text-blue-500 items-center gap-2 hover:text-[#002745]">
                    <Link className="transition-all duration-300 hover:translate-x-1">
                        All Categories
                    </Link>
                    <RiArrowRightSLine />
                </div>
            </div>

            {/* Desktop Link */}
            <div className="hidden sm:flex justify-end text-[1.1rem] text-blue-500 items-center gap-2 hover:text-[#002745]">
                <Link className="transition-all duration-300 hover:-translate-x-1">
                    All Categories
                </Link>
                <RiArrowRightSLine />
            </div>

        </div>
    </div>
  )
}

export default CategoryHeader