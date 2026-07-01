import { Bookmark, BookType, FileUser, FolderGit2, LogOut, User } from "lucide-react";
import { NavLink, useNavigate } from "react-router-dom";
import api from "../../api/api";
import toast from "react-hot-toast";
import useAuthStore from "../../store/authStore";

const CandidateDashboardSidebar = () => {

    const navigate = useNavigate();
    const { logout } = useAuthStore();

    const links = [
        {   
            icon: <User size={16} strokeWidth={2}/>,
            name: "Profile",
            path: "/candidate/dashboard/profile",
        },
        {  
            icon: <FileUser size={16} strokeWidth={2}/>,
            name: "Applications",
            path: "/candidate/dashboard/applications",
        },
        {   
            icon: <Bookmark size={16} strokeWidth={2} />,
            name: "Saved Jobs",
            path: "/candidate/dashboard/savedjobs",
        },
        {   
            icon: <FolderGit2 size={16} strokeWidth={2} />,
            name: "Projects",
            path: "/candidate/dashboard/projects",
        },
        {   
            icon: <BookType size={16} strokeWidth={2} />,
            name: "Blogs",
            path: "/candidate/dashboard/blogs",
        },
    ];

    return (
        <div className="">
            <div className="bg-[#e6f0f9] p-5 flex sm:flex-col items-center sm:items-stretch gap-5 sm:gap-10 font-poppins rounded-2xl">

                <div className="flex gap-2 sm:flex-col justify-center w-full">
                    {links.map((link) => (
                        <NavLink
                            key={link.path}
                            to={link.path}
                            end={link.path === "/candidate/dashboard"}
                            className={({ isActive }) =>
                                `w-12 h-12 sm:w-auto sm:h-auto
                                flex items-center justify-center sm:justify-start
                                gap-2 p-3 rounded-full transition font-medium text-[0.8rem]
                                ${
                                isActive
                                    ? "bg-blue-300 text-white"
                                    : "hover:bg-gray-100"
                                }`
                            }
                        >
                            {link.icon}
                            <span className="hidden sm:block">{link.name}</span>
                        </NavLink>
                    ))}
                </div>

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
                    className="hidden sm:w-auto sm:h-auto sm:flex items-center justify-center gap-2 bg-red-400 text-white px-4 py-2 rounded-full cursor-pointer hover:bg-red-500 font-semibold">
                        <span className="hidden sm:block">Logout</span>
                        <LogOut size={16} />
                </button>

            </div>
        </div>
    );
};

export default CandidateDashboardSidebar;