import React from "react";
import backgroundimg from "../images/b7089961164dd3d96eb61bd7b4822bb8e0953967.png";
import ChatIcon from "@mui/icons-material/Chat";
import img1 from "../images/dbf52aa45dcee540a0b5437acaaf9bd18e1f6195.png";
import { FaWindowMaximize, FaMobileAlt, FaPaintBrush, FaEye, FaUser } from "react-icons/fa";

const Features = () => {
    return (
        <div className="relative w-full min-h-screen flex items-center justify-center text-white overflow-hidden">
            {/* Background */}
            <img
                src={backgroundimg}
                alt="bgimg"
                className="absolute inset-0 w-full h-full object-cover -z-10"
            />
            <div className="absolute inset-0  -z-10" />

            {/* Content */}
            <div className="relative z-10 w-full flex flex-col items-center justify-center px-4 py-16 text-center">
                {/* Title */}
                <h1 className="font-bold uppercase text-2xl sm:text-3xl md:text-4xl leading-snug">
                    App Features
                </h1>
                <p className="text-xs sm:text-sm md:text-base mt-3 sm:mt-5 leading-relaxed max-w-3xl text-gray-200">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Viverra nunc ante velit vitae.
                    Est tellus vitae, nullam lobortis enim. Faucibus amet etiam tincidunt rhoncus,
                    ullamcorper velit. Ullamcorper risus tempor, ac nunc libero urna, feugiat.
                </p>

                {/* Chat Feature */}
                <div className="mt-10">
                    <ChatIcon className="text-white text-6xl mb-3" />
                    <h2 className="font-semibold uppercase text-lg sm:text-xl md:text-2xl leading-snug">
                        Full Free Chat
                    </h2>
                    <p className="text-xs sm:text-sm md:text-base mt-2 leading-relaxed text-gray-200">
                        Faucibus amet etiam tincidunt rhoncus, ullamcorper velit.
                    </p>
                </div>

                {/* 4-Feature Section */}
                <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-16 items-center justify-center w-full max-w-6xl">
                    {/* Left Column */}
                    <div className="flex flex-col justify-between h-full max-h-[520px] gap-20 md:gap-40">
                        {/* Top Left Feature */}
                        <div className="text-center md:text-right">
                            <FaWindowMaximize className="text-white text-4xl mb-3 mx-auto md:ml-auto" />
                            <h2 className="font-semibold uppercase text-lg sm:text-xl md:text-2xl leading-snug">
                                Unlimited Features
                            </h2>
                            <p className="text-xs sm:text-sm md:text-base mt-2 text-gray-200">
                                Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                            </p>
                        </div>

                        {/* Bottom Left Feature */}
                        <div className="text-center md:text-right">
                            <FaPaintBrush className="text-white text-4xl mb-3 mx-auto md:ml-auto" />
                            <h2 className="font-semibold uppercase text-lg sm:text-xl md:text-2xl leading-snug">
                                Awesome UI Design
                            </h2>
                            <p className="text-xs sm:text-sm md:text-base mt-2 text-gray-200">
                                Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                            </p>
                        </div>
                    </div>

                    {/* Center Image */}
                    <div className="flex justify-center items-center order-first md:order-none">
                        <img
                            src={img1}
                            alt="app-screen"
                            className="w-[220px] rounded-4xl sm:w-[280px] md:w-[360px] object-contain drop-shadow-2xl"
                        />
                    </div>

                    {/* Right Column */}
                    <div className="flex flex-col justify-between h-full max-h-[520px] gap-20 md:gap-40">
                        {/* Top Right Feature */}
                        <div className="text-center md:text-left">
                            <FaMobileAlt className="text-white text-4xl mb-3 mx-auto md:mr-auto " />
                            <h2 className="font-semibold uppercase text-lg sm:text-xl md:text-2xl leading-snug">
                                iOS & Android Version
                            </h2>
                            <p className="text-xs sm:text-sm md:text-base mt-2 text-gray-200">
                                Faucibus amet etiam tincidunt rhoncus, ullamcorper velit.
                            </p>
                        </div>

                        {/* Bottom Right Feature */}
                        <div className="text-center md:text-left">
                            <FaEye className="text-white text-4xl mb-3 mx-auto md:mr-auto" />
                            <h2 className="font-semibold uppercase text-lg sm:text-xl md:text-2xl leading-snug">
                                Retina Ready Graphics
                            </h2>
                            <p className="text-xs sm:text-sm md:text-base mt-2 text-gray-200">
                                Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                            </p>
                        </div>
                    </div>
                </div>
                <div className="mt-10 flex flex-col justify-center items-center">
                    <FaUser className="text-white text-3xl mb-3 " />
                    <h2 className="font-semibold uppercase text-lg sm:text-xl md:text-2xl leading-snug">
                        24/7 support by real people
                    </h2>
                    <p className="text-xs sm:text-sm md:text-base mt-2 text-gray-200">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Features;


