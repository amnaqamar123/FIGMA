import React from "react";
import backgroundimg from "../images/b7089961164dd3d96eb61bd7b4822bb8e0953967.png";
import { FaApple, FaGooglePlay } from "react-icons/fa";
import mobile from "../images/c14d77e3a731f607bcb9c1144bd35527e6a3d633.png";
import Navbar from "./Navbar";

const Home = () => {

    return (
        <div className="relative w-full min-h-screen overflow-hidden">
            {/* Background */}
            <img
                src={backgroundimg}
                alt="background"
                className="absolute inset-0 w-full h-full object-cover -z-10"
            />
            <Navbar />


            {/* HERO SECTION */}
            <section className="flex flex-col md:flex-row items-center justify-center md:justify-between gap-10 sm:gap-14 md:gap-16 lg:gap-20 px-4 sm:px-8 md:px-14 lg:px-24 mt-[150px] sm:mt-[180px] md:mt-[220px] mb-20">
                {/* Left Box */}
                <div className="relative w-full max-w-[480px] sm:max-w-[500px] md:max-w-[520px]">
                    {/* Outer Border */}
                    <div className="border-[10px] sm:border-[12px] md:border-[14px] border-[#7972FF] h-[360px] sm:h-[420px] md:h-[460px]" />

                    {/* Inner White Box */}
                    <div className="absolute top-5 sm:top-8 right-5 sm:right-8 bg-white shadow-lg p-4 sm:p-6 md:p-8 w-full h-[320px] sm:h-[380px] md:h-[400px]">
                        <h1 className="font-bold text-xl sm:text-3xl md:text-2xl lg:text-4xl text-[#5956E9] uppercase font-['Josefin_Sans'] leading-snug">
                            A Great App Makes Your Life Better
                        </h1>

                        <p className="text-[#6C6C72] text-sm sm:text-base mt-4 leading-relaxed">
                            Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint.
                            Velit officia consequat duis enim velit mollit. Exercitation veniam
                            consequat sunt nostrud amet.
                        </p>

                        <h2 className="text-base sm:text-lg font-semibold text-black uppercase mt-6">
                            Download App Now
                        </h2>

                        {/* Download Buttons */}
                        <div className="flex flex-wrap items-center gap-3 mt-4">
                            <button className="flex items-center gap-2 sm:gap-3 px-3 sm:px-4 py-2 rounded-lg bg-black text-white w-fit">
                                <FaGooglePlay className="text-lg sm:text-xl" />
                                <div className="leading-tight">
                                    <span className="uppercase text-[9px] sm:text-[10px] block">Get it on</span>
                                    <span className="text-xs sm:text-sm font-semibold">Google Play</span>
                                </div>
                            </button>

                            <button className="flex items-center gap-2 sm:gap-3 px-3 sm:px-4 py-2 rounded-lg bg-black text-white w-fit">
                                <FaApple className="text-lg sm:text-xl" />
                                <div className="leading-tight">
                                    <span className="text-[9px] sm:text-[10px] block">Download on the</span>
                                    <span className="text-xs sm:text-sm font-semibold">App Store</span>
                                </div>
                            </button>
                        </div>
                    </div>
                </div>

                {/* Right Image */}
                <div className="w-[260px] sm:w-[320px] md:w-[380px] lg:w-[420px] flex justify-center md:justify-end">
                    <img
                        src={mobile}
                        alt="mobile mockup"
                        className="w-full h-auto object-contain drop-shadow-2xl scale-110 sm:scale-115 md:scale-120 lg:scale-125 transition-transform duration-300"
                    />
                </div>
            </section>

        </div>
    );
};

export default Home;


