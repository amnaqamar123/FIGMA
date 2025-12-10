import React from "react";
import backgroundimg from "../images/b7089961164dd3d96eb61bd7b4822bb8e0953967.png";
import Navbar from "../Home/Navbar";
import { FaHome } from "react-icons/fa";
import Blogs from "./Blogs";

const Blogmainpage = () => {
    return (
        <>
            <div className="relative w-full min-h-screen overflow-hidden">
                {/* Background */}
                <img
                    src={backgroundimg}
                    alt="background"
                    className="absolute inset-0 w-full h-full object-cover -z-10"
                />

                {/* Navbar */}
                <Navbar />

                {/* Blog Heading Section */}
                <div className="flex flex-col items-center justify-center h-[60vh] text-white text-center px-4 mt-32">
                    <h1 className="text-4xl sm:text-5xl font-bold uppercase mb-4">
                        Blog
                    </h1>

                    {/* Breadcrumb */}
                    <div className="flex items-center space-x-2 text-sm sm:text-base">
                        <FaHome className="text-white" />
                        <p className="text-white">
                            Home / <span className="text-white">Blog</span>
                        </p>
                    </div>
                </div>

            </div>
            <Blogs />
        </>

    );
};

export default Blogmainpage;

