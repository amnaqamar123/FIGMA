import React, { useState } from "react";
import EmailIcon from "@mui/icons-material/Email";
import CallIcon from "@mui/icons-material/Call";
import FacebookIcon from "@mui/icons-material/Facebook";
import InstagramIcon from "@mui/icons-material/Instagram";
import TwitterIcon from "@mui/icons-material/Twitter";
import YouTubeIcon from "@mui/icons-material/YouTube";
import logo from "../images/920de045e7cd76ae6919224d6f9837cb0536846d.png";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import { NavLink } from "react-router-dom";

const Navbar = () => {
    const [sidebarOpen, setSidebarOpen] = useState(false);

    return (
        <>
            {/* Top Contact + Navbar */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[96%] sm:w-[92%] md:w-[90%] mt-4 rounded-md backdrop-blur-md shadow-lg">
                {/* Top Bar */}
                <div className="flex flex-wrap justify-between items-center px-3 sm:px-6 py-2 text-white text-xs sm:text-sm">
                    <div className="flex flex-wrap items-center gap-3 sm:gap-5">
                        <div className="flex items-center gap-1 text-white hover:text-yellow-400 transition-colors duration-300 cursor-pointer">
                            <EmailIcon fontSize="small" />
                            <span>Info@youremail.com</span>
                        </div>
                        <div className="flex items-center gap-1 text-white hover:text-yellow-400 transition-colors duration-300 cursor-pointer">
                            <CallIcon fontSize="small" />
                            <span>(480) 555-0103</span>
                        </div>
                    </div>


                    <div className="hidden sm:flex items-center gap-3">
                        <FacebookIcon
                            fontSize="small"
                            className="text-white hover:text-blue-400 transition-colors duration-300 cursor-pointer"
                        />
                        <InstagramIcon
                            fontSize="small"
                            className="text-white hover:text-blue-400 transition-colors duration-300 cursor-pointer"
                        />
                        <TwitterIcon
                            fontSize="small"
                            className="text-white hover:text-blue-400 transition-colors duration-300 cursor-pointer"
                        />
                        <YouTubeIcon
                            fontSize="small"
                            className="text-white hover:text-blue-400 transition-colors duration-300 cursor-pointer"
                        />
                    </div>

                </div>

                {/* Navbar */}
                <nav className="relative bg-white dark:bg-gray-900 shadow-md py-2">
                    <div className="max-w-screen-xl mx-auto flex items-center justify-between px-4 md:px-8">
                        {/* Mobile Menu */}
                        <div className="lg:hidden">
                            <MenuIcon
                                onClick={() => setSidebarOpen(true)}
                                className="text-gray-900 dark:text-white cursor-pointer"
                                fontSize="large"
                            />
                        </div>

                        {/* Left Links */}
                        <ul className="hidden lg:flex space-x-6 xl:space-x-10 font-medium">
                            <li>
                                <NavLink
                                    to="/"
                                    end
                                    className={({ isActive }) =>
                                        `hover:text-blue-700 transition duration-200 relative 
                    after:content-[''] after:absolute after:left-0 after:bottom-[-4px] 
                    after:w-full after:h-[2px] after:bg-blue-700 after:scale-x-0 
                    hover:after:scale-x-100 after:transition-transform after:duration-300 
                    ${isActive ? "text-blue-700 after:scale-x-100" : "text-gray-800"}`
                                    }
                                >
                                    HOME
                                </NavLink>
                            </li>

                            <li className="text-gray-800 cursor-default">ABOUT</li>

                            <li className="text-gray-800 cursor-default">FEATURES</li>
                        </ul>

                        {/* Logo */}
                        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-white rounded-md h-14 w-28 sm:h-16 sm:w-36 md:h-18 md:w-40 flex items-center justify-center shadow-md border border-gray-200">
                            <img
                                src={logo}
                                alt="logo"
                                className="h-6 sm:h-8 md:h-10 lg:h-12 object-contain"
                            />
                        </div>

                        {/* Right Links */}
                        <div className="hidden lg:flex items-center space-x-6 font-semibold">
                            <span className="text-gray-800 cursor-default">SCREENSHOT</span>

                            <NavLink
                                to="/blog"
                                className={({ isActive }) =>
                                    `hover:text-blue-700 transition duration-200 relative 
                  after:content-[''] after:absolute after:left-0 after:bottom-[-4px] 
                  after:w-full after:h-[2px] after:bg-blue-700 after:scale-x-0 
                  hover:after:scale-x-100 after:transition-transform after:duration-300 
                  ${isActive ? "text-blue-700 after:scale-x-100" : "text-gray-800"}`
                                }
                            >
                                BLOG
                            </NavLink>

                            <button className="text-white cursor-pointer bg-blue-700 hover:bg-blue-800 rounded-lg px-4 py-2">
                                DOWNLOAD
                            </button>
                            <NavLink to='/signin'>
                                <button className="text-white cursor-pointer bg-blue-700 hover:bg-blue-800 rounded-lg px-4 py-2">
                                    SIGNIN
                                </button>
                            </NavLink>
                        </div>

                        {/* Mobile Download */}
                        <button
                            className="lg:hidden bg-blue-700 text-white rounded-md 
              text-[10px] sm:text-xs px-1.5 sm:px-2 py-1.5 sm:py-2"
                        >
                            DOWNLOAD
                        </button>
                    </div>
                </nav>
            </div>

            {/* Sidebar */}
            <div
                className={`fixed inset-0 z-50 flex justify-end transition-all duration-300 ${sidebarOpen
                    ? "bg-black/60 backdrop-blur-sm"
                    : "pointer-events-none opacity-0"
                    }`}
            >
                <div
                    className={`bg-white w-64 sm:w-72 h-full p-6 relative transform transition-transform duration-300 ${sidebarOpen ? "translate-x-0" : "translate-x-full"
                        }`}
                >
                    <button
                        className="absolute top-4 right-4"
                        onClick={() => setSidebarOpen(false)}
                    >
                        <CloseIcon className="text-gray-800" />
                    </button>

                    <ul className="flex flex-col mt-16 space-y-6 text-gray-800 font-medium">
                        <NavLink to="/" end>HOME</NavLink>
                        <NavLink to="/about">ABOUT</NavLink>
                        <NavLink to="/features">FEATURES</NavLink>
                        <NavLink to="/screenshot">SCREENSHOT</NavLink>
                        <NavLink to="/blog">BLOG</NavLink>
                    </ul>
                </div>
            </div>
        </>
    );
};

export default Navbar;
