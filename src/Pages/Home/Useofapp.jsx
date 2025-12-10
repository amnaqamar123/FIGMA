import React from "react";
import backgroundimg from "../images/b7089961164dd3d96eb61bd7b4822bb8e0953967.png";
import image from "../images/c65b0e9f7896d9c2c41b100445a28ae26a0a5840 (1).jpg";
import { FaPlay } from "react-icons/fa";

const Useofapp = () => {
    return (
        <section className="relative w-full overflow-hidden">
            {/* Background gradient and wave */}
            <div className="absolute inset-0">
                <div className="relative w-full h-[400px] sm:h-[440px] md:h-[480px] overflow-hidden">
                    <img
                        src={backgroundimg}
                        alt="wave background"
                        className="absolute inset-0 w-full h-full object-cover opacity-90"
                    />
                    {/* Soft purple overlay */}
                    <div className="absolute inset-0 bg-[#5C4EF1]/80"></div>
                </div>
            </div>

            {/* Content */}
            <div className="relative z-10 flex flex-col items-center justify-center text-center pt-16 sm:pt-20 md:pt-24 pb-16 sm:pb-24 px-4 sm:px-6 md:px-10">
                <h2 className="text-xl sm:text-3xl md:text-4xl font-bold uppercase text-white leading-tight">
                    How To Use The App Perfectly
                </h2>

                <p className="text-gray-100 mt-4 max-w-2xl text-sm sm:text-base md:text-lg leading-relaxed">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Viverra nunc ante
                    velit vitae. Est tellus vitae, nullam lobortis enim. Faucibus amet etiam
                    tincidunt rhoncus, ullamcorper velit. Ullamcorper risus tempor, ac nunc libero
                    urna, feugiat.
                </p>

                {/* App Preview Image */}
                <div className="relative mt-10 w-[90%] sm:w-[85%] md:max-w-[770px] h-[220px] sm:h-[280px] md:h-[319px] rounded-lg overflow-hidden shadow-2xl">
                    <img
                        src={image}
                        alt="App Preview"
                        className="w-full h-full object-cover"
                    />

                    {/* Semi-transparent overlay */}
                    <div className="absolute inset-0 bg-[#5851EA66] flex items-center justify-center">
                        {/* Play Button */}
                        <button className="bg-white text-[#5C4EF1] rounded-full p-4 sm:p-5 shadow-lg hover:scale-110 transition-transform duration-300 cursor-pointer">
                            <FaPlay size={18} className="sm:text-[20px] ml-1" />
                        </button>
                    </div>
                </div>
            </div>

            {/* Bottom white fade effect */}
            <div className="absolute bottom-0 left-0 w-full h-16 sm:h-20 md:h-24 bg-gradient-to-t from-white to-transparent"></div>
        </section>
    );
};

export default Useofapp;

