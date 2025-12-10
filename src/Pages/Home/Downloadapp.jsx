import React from 'react'
import mobileimg from '../images/c1e0d8bad68a1eae874b44857a021f9e647a7def.png'
import { FaApple, FaGooglePlay } from "react-icons/fa";
import DownloadIcon from '@mui/icons-material/Download';
import ThumbUpAltIcon from '@mui/icons-material/ThumbUpAlt';
import GradeIcon from '@mui/icons-material/Grade';

const DownloadApp = () => {
    return (
        <div className="py-16 w-full flex items-center justify-center bg-white">
            <div className="w-[90%] max-w-[1166px] flex flex-col lg:flex-row items-center justify-between gap-10">

                {/* LEFT SECTION */}
                <div className="w-full lg:w-[570px] flex flex-col items-start text-center lg:text-left">
                    <h2 className="text-2xl sm:text-3xl font-bold text-black uppercase">
                        Download App Now
                    </h2>

                    <p className="text-gray-500 mt-6 text-sm sm:text-base leading-relaxed">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Viverra nunc
                        ante velit vitae. Est tellus vitae, nullam lobortis enim. Faucibus
                        amet etiam tincidunt rhoncus, ullamcorper velit. Ullamcorper risus
                        tempor, ac nunc libero urna, feugiat.
                    </p>

                    {/* Download Buttons */}
                    <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 mt-8">
                        <button className="flex items-center gap-2 sm:gap-3 px-3 sm:px-4 py-2 rounded-lg bg-black text-white hover:opacity-90 transition">
                            <FaGooglePlay className="text-lg sm:text-xl" />
                            <div className="leading-tight text-left">
                                <span className="uppercase text-[9px] sm:text-[10px] block">Get it on</span>
                                <span className="text-xs sm:text-sm font-semibold">Google Play</span>
                            </div>
                        </button>

                        <button className="flex items-center gap-2 sm:gap-3 px-3 sm:px-4 py-2 rounded-lg bg-black text-white hover:opacity-90 transition">
                            <FaApple className="text-lg sm:text-xl" />
                            <div className="leading-tight text-left">
                                <span className="text-[9px] sm:text-[10px] block">Download on the</span>
                                <span className="text-xs sm:text-sm font-semibold">App Store</span>
                            </div>
                        </button>
                    </div>

                    {/* Stats Section */}
                    <div className="w-full mt-10 flex flex-wrap justify-center lg:justify-between gap-4">
                        {[
                            { icon: <DownloadIcon />, value: '59,865', label: 'DOWNLOAD' },
                            { icon: <ThumbUpAltIcon />, value: '29,852', label: 'LIKE' },
                            { icon: <GradeIcon />, value: '1,500', label: '5 STAR RATING' },
                        ].map((item, i) => (
                            <div
                                key={i}
                                className="h-[160px] w-[160px] sm:w-[170px] rounded-xl bg-[#5851EA] flex flex-col items-center justify-center gap-3 shadow-md hover:scale-105 transition-transform"
                            >
                                <div className="text-white">{item.icon}</div>
                                <div className="text-white font-bold text-lg">{item.value}</div>
                                <div className="text-white text-sm">{item.label}</div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* RIGHT SECTION */}
                <div className="w-full lg:w-[516px] flex justify-center">
                    <img
                        className="h-auto max-h-[500px] w-full object-contain"
                        src={mobileimg}
                        alt="mobile app"
                    />
                </div>

            </div>
        </div>
    )
}

export default DownloadApp
