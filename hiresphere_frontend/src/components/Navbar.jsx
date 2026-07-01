// import React from 'react'

import { useEffect, useState } from "react";
import { HiMenuAlt4 } from "react-icons/hi";
import { Link, useNavigate } from "react-router-dom";
import useAuthStore from "../store/authStore";
import toast from "react-hot-toast";
import { LogOut } from "lucide-react";
import api from "../api/api";

const Navbar = () => {
    const navElements = [
        {
            label: "About",
            path: "/about"
        },
        {
            label: "Find Jobs",
            path: "/jobs" 
        },
        {
            label: "Companies",
            path: "/companies"
        },
        {
            label: "Candidates",
            path: "/candidates"
        },
        {
            label: "Projects",
            path: "/projects"
        },
        {
            label: "Blog",
            path: "/blogs"
        }
    ];

    const [scrolled, setScrolled] = useState(false);
    const [openSidebar, setOpenSidebar] = useState(false);
    const navigate = useNavigate();
    const { token, personalDetails, logout } = useAuthStore();
    
    useEffect(() => {

        const handleScroll = () => {
            setScrolled(window.scrollY > 0);
        }

        window.addEventListener("scroll", handleScroll);

        return () => removeEventListener("scroll" , handleScroll);
    }, []);

    const handleProfileButtonClick = () => {

        if(personalDetails.role === "JOBSEEKER") {
            navigate("/candidate/dashboard/profile");
        } else {
            navigate("/recruiter/dashboard/profile");
        }

        setOpenSidebar(false);

    }

    return (
        <div 
            className={`flex justify-between items-center px-5 sm:px-15 py-3 sticky top-0 z-50 transition-colors duration-300 ${
                scrolled ? "bg-white" : "bg-[#e6f0f9]"
            }`}
            >
            <div>
                <h1 onClick={() => navigate("/")} className="font-poppins text-[1.2rem] sm:text-[1.5rem] font-bold text-[#002745] cursor-pointer">HireSphere</h1>
            </div>
            <div className="hidden xl:block">
                <ul className="flex gap-5">
                    {navElements.map((item) => (
                        <li key={item.path}>
                            <Link
                                to={item.path}
                                className="font-poppins text-[0.8rem] font-medium transition-colors duration-300 hover:text-[#002745]"
                            >
                                {item.label}
                            </Link>
                        </li>
                    ))}
                </ul>
            </div>
            <div className="flex items-center gap-5">
                <div 
                    className="xl:hidden text-2xl cursor-pointer"
                     onClick={() => setOpenSidebar(true)}
                >
                    <HiMenuAlt4 />
                </div>
                <div className="hidden sm:block">
                    {
                        (token !== null) ? (
                            <button
                                onClick={handleProfileButtonClick} 
                                className="h-10 w-10 text-[#002745] border-2 border-[#002745] rounded-full items-center py-1 font-poppins font-bold cursor-pointer transition-all duration-300 hover:bg-[#002745] hover:text-white"
                            >
                                {personalDetails?.profileAvatar}
                            </button>
                        ) : (
                            <button
                                onClick={() => navigate("/login")} 
                                className="text-[#002745] border-2 border-[#002745] rounded-full items-center px-3 py-1 font-poppins font-bold cursor-pointer transition-all duration-300 hover:bg-[#002745] hover:text-white"
                            >
                                Sing in
                            </button>
                        )
                    }
                    
                </div>
            </div>

            {/* Overlay */}
            <div
                className={`fixed inset-0 bg-black/40 z-40 transition-opacity duration-300 ${
                    openSidebar ? "opacity-100 visible" : "opacity-0 invisible"
                }`}
                onClick={() => setOpenSidebar(false)}
            ></div>

            {/* Sidebar */}
            <div
                className={`fixed top-0 right-0 h-screen w-70 bg-white z-50 shadow-xl
                transition-transform duration-300 ${
                    openSidebar ? "translate-x-0" : "translate-x-full"
                }`}
            >
                <div className="p-5 flex flex-col h-full">
                    {/* Header */}
                    <div className="flex justify-between items-center">
                        <h2 className="font-poppins text-xl font-bold">
                            HireSphere
                        </h2>

                        <button
                            onClick={() => setOpenSidebar(false)}
                            className="text-2xl cursor-pointer"
                        >
                            ✕
                        </button>
                    </div>

                    {/* Links */}
                    <ul className="flex flex-col gap-6 mt-10">
                        {navElements.map((item) => (
                            <li 
                                onClick={() => setOpenSidebar(false)}
                                key={item.path}>
                                <Link
                                    to={item.path}
                                    className="font-poppins font-medium cursor-pointer hover:text-[#002745]"
                                >
                                    {item.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                    {token && (
                        <button 
                            onClick={ async () => {
                                try{
                                    await api.post("/api/auth/logout");
                                    logout();
                                    toast.success(
                                        "Logout Successfully",
                                    );
                                    navigate("/");
                                } catch(error) {
                                    console.log(error);
                                }
                            }}
                            className="mt-5 w-auto h-auto flex items-center justify-center gap-2 bg-red-400 text-white px-4 py-2 rounded-full cursor-pointer hover:bg-red-500 font-semibold">
                                <span className="">Logout</span>
                                <LogOut size={16} />
                        </button>
                    )}
                    {/* Mobile Signup */}
                    <div className="mt-auto sm:hidden">
                        {(token !== null) ? (
                            <button
                                onClick={ handleProfileButtonClick } 
                                className="h-10 w-10 text-[#002745] border-2 border-[#002745] rounded-full items-center py-1 font-poppins font-bold cursor-pointer transition-all duration-300 hover:bg-[#002745] hover:text-white"
                            >
                                {personalDetails?.profileAvatar}
                            </button>
                        ) : (
                            <button
                                onClick={() => {
                                    navigate("/login");
                                    setOpenSidebar(false); 
                                }}
                                className="w-full text-[#002745] border-2 border-[#002745] rounded-full py-2 font-poppins font-bold hover:bg-[#002745] hover:text-white transition-all duration-300">
                                Sign in
                            </button>
                        )}
                        
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Navbar