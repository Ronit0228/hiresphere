// import React from 'react'

import { RiArrowRightSLine } from "react-icons/ri";
import { Link } from "react-router-dom"

const CompanySection = () => {
    const company = [
        {
            name: "CoderBotics", 
            desc: "CoderBotics, Inc. is an American multinational corporation that is engaged in the design, development, manufacturing, and worldwide marketing and sales of footwear, apparel, equipment, accessories, and services. The company is...",
            jobs: 1
        },
        {
            name: "Syspresoft", 
            desc: "Syspresoft, Inc. is an American multinational corporation that is engaged in the design, development, manufacturing, and worldwide marketing and sales of footwear, apparel, equipment, accessories, and services. The company is..",
            jobs: 1
        },
        {
            name: "Illuminate Studio", 
            desc: "Illuminate Studio, Inc. is an American multinational corporation that is engaged in the design, development, manufacturing, and worldwide marketing and sales of footwear, apparel, equipment, accessories, and services. The company...",
            jobs: 1
        },
        {
            name: "Artistre Studio", 
            desc: "Artistre Studio, Inc. is an American multinational corporation that is engaged in the design, development, manufacturing, and worldwide marketing and sales of footwear, apparel, equipment, accessories, and services. The company...",
            jobs: 1
        },

    ];

    return (
        <div className="px-5 sm:px-10 lg:px-15 py-5 bg-white">
            <div className="mt-10 sm:mt-20 flex flex-col gap-8">

                <div>
                    <h1 className="font-poppins text-[2rem] sm:text-[3rem] font-bold">
                        Find Best Companies
                    </h1>

                    <p className="text-sm sm:text-base text-gray-600 mt-2">
                        Work for the best companies in the world
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {
                    company.map((company, key) => (
                        <div
                            key={key}
                            className="
                            h-62.5
                            sm:h-70
                            lg:h-80
                            rounded-[30px]
                            p-5
                            sm:p-6
                            bg-white
                            border
                            border-gray-200
                            shadow-sm
                            hover:shadow-lg
                            transition-all
                            duration-300
                            font-poppins
                            flex
                            flex-col
                        "
                        >
                            <Link className="text-lg font-semibold hover:text-blue-500 transition-colors duration-300 line-clamp-2">
                                {company.name}
                            </Link>

                            <p className="text-sm text-gray-600 mt-4 line-clamp-4">
                                {company.desc}
                            </p>

                            <div className="mt-auto">
                                <p className="flex items-center text-sm sm:text-base font-medium gap-2 hover:text-blue-500 transition-colors duration-300 cursor-pointer">
                                {company.jobs} jobs
                                </p>
                            </div>
                        </div>
                    ))
                }
                </div>      
            </div>

            <div className="mt-15">
                <button className="bg-[#0969c3] text-white text-[1.2rem] font-poppins flex items-center font-semibold px-5 py-2 gap-3 rounded-4xl cursor-pointer hover:bg-[#002745] hover:translate-x-2 transition-all duration-300">All Companies <RiArrowRightSLine /> </button>
            </div>
        </div>
        
    )
}

export default CompanySection