import React from "react";
import { FaEnvelope, FaPhone } from "react-icons/fa";

const ContactBox = () => {
    return (
        <div className="absolute -top-20 left-1/2 transform -translate-x-1/2 w-[90%] md:w-[70%] bg-white rounded-2xl shadow-lg flex flex-col md:flex-row justify-between items-center py-8 px-8 md:px-16">
            {/* Email */}
            <div className="flex items-center space-x-4 mb-6 md:mb-0">
                <div className="bg-[#5851EA] p-4 rounded-full text-white text-xl">
                    <FaEnvelope />
                </div>
                <div className="text-gray-800 font-medium text-lg">info@youremail.com</div>
            </div>

            {/* Divider */}
            <div className="hidden md:block w-[1px] h-12 bg-gray-300 mx-8"></div>

            {/* Phone */}
            <div className="flex items-center space-x-4">
                <div className="bg-[#5851EA] p-4 rounded-full text-white text-xl">
                    <FaPhone />
                </div>
                <div className="text-gray-800 font-medium text-lg">+880 321 655 9985</div>
            </div>
        </div>
    );
};

export default ContactBox;
