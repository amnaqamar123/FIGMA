import React from "react";
import {
    FaFacebookF,
    FaInstagram,
    FaTwitter,
    FaYoutube,
} from "react-icons/fa";
import ContactBox from "./ContactBox";

const Footer = () => {
    return (
        <footer className="bg-[#0B0A1F] text-white pt-32 relative mt-20">
            {/* Contact Box */}
            <ContactBox />

            {/* Footer Content */}
            <div className="max-w-6xl mx-auto px-6 md:px-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10 pb-12 border-b border-gray-700">
                {/* Logo Section */}
                <div>
                    <h3 className="text-xl font-bold mb-4">LOGO</h3>
                    <p className="text-gray-400 text-sm leading-relaxed mb-6">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Viverra
                        nunc ante velit vitae. Est tellus vitae, nullam lobortis enim.
                    </p>
                    <div className="flex space-x-4 text-gray-300 text-lg">
                        <FaFacebookF className="hover:text-[#5851EA] cursor-pointer" />
                        <FaInstagram className="hover:text-[#5851EA] cursor-pointer" />
                        <FaTwitter className="hover:text-[#5851EA] cursor-pointer" />
                        <FaYoutube className="hover:text-[#5851EA] cursor-pointer" />
                    </div>
                </div>

                {/* Quick Links */}
                <div>
                    <h3 className="text-xl font-bold mb-4">QUICK LINK</h3>
                    <ul className="space-y-2 text-gray-400 text-sm">
                        <li className="hover:text-[#5851EA] cursor-pointer">About</li>
                        <li className="hover:text-[#5851EA] cursor-pointer">Features</li>
                        <li className="hover:text-[#5851EA] cursor-pointer">Screenshot</li>
                        <li className="hover:text-[#5851EA] cursor-pointer">Blog</li>
                    </ul>
                </div>

                {/* Newsletter */}
                <div>
                    <h3 className="text-xl font-bold mb-4">NEWS LETTER</h3>
                    <p className="text-gray-400 text-sm mb-4">
                        Subscribe our newsletter to get our latest update & news
                    </p>
                    <div className="flex bg-white rounded-md overflow-hidden">
                        <input
                            type="email"
                            placeholder="Your email address"
                            className="flex-1 px-4 py-2 text-gray-700 focus:outline-none"
                        />
                        <button className="bg-[#5851EA] px-4 flex items-center justify-center hover:bg-[#4b43d4]">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="h-5 w-5 text-white"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M14 5l7 7-7 7M21 12H3"
                                />
                            </svg>
                        </button>
                    </div>
                </div>
            </div>

            {/* Copyright */}
            <div className="text-center text-gray-500 text-sm py-6">
                © Copyright 2021.{" "}
                <span className="text-white">Ojijomedia.</span> All Right Reserved.
            </div>
        </footer>
    );
};

export default Footer;
