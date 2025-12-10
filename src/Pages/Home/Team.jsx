
import React from "react";
import { FaFacebookF, FaInstagram, FaTwitter, FaYoutube } from "react-icons/fa";
import member1 from "../images/4e56fb5b4821476c0aaff8658e46a1cefc1c3ca1.jpg";
import member2 from "../images/54ac83e991dffd398a04e9664ba49fb9842a90f7.jpg";
import member3 from "../images/36d007e3c3ec2f18f4f27e458b539020e4553bdf.jpg";

const team = [
    {
        name: "CARLA PRESS",
        role: "APP DEVELOPER",
        img: member1,
    },
    {
        name: "CRAIG GOUSE",
        role: "UI/UX DESIGNER",
        img: member2,
    },
    {
        name: "JOCELYN SEPTIMUS",
        role: "WEBSITE DEVELOPER",
        img: member3,
    },
];

export default function TeamSection() {
    return (
        <section className="py-20 bg-white text-center">
            <div className="max-w-6xl mx-auto px-6">
                {/* Heading */}
                <h2 className="text-4xl font-bold tracking-wide text-gray-900">
                    OUR CREATIVE TEAM
                </h2>
                <p className="text-gray-500 text-sm max-w-2xl mx-auto mt-3 leading-relaxed">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Viverra nunc
                    ante velit vitae. Est tellus vitae, nullam lobortis enim. Faucibus
                    amet etiam tincidunt rhoncus, ullamcorper velit. Ullamcorper risus
                    tempor, ac nunc libero urna, feugiat.
                </p>

                {/* Team Grid */}
                <div className="grid md:grid-cols-3 gap-10 mt-16">
                    {team.map((member, i) => (
                        <div
                            key={i}
                            className="group bg-white rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-100 p-8"
                        >
                            {/* Profile image + rotating border */}
                            <div className="relative flex justify-center items-center mb-6 mx-auto w-36 h-36">
                                {/* Image */}
                                <div className="w-32 h-32 rounded-full overflow-hidden">
                                    <img
                                        src={member.img}
                                        alt={member.name}
                                        className="w-full h-full object-cover rounded-full"
                                    />
                                </div>

                                {/* SVG Border */}
                                <svg
                                    className="absolute w-36 h-36 transition-transform duration-4000 ease-linear group-hover:rotate-360"
                                    viewBox="0 0 120 120"
                                    xmlns="http://www.w3.org/2000/svg"
                                >
                                    <circle
                                        cx="60"
                                        cy="60"
                                        r="56"
                                        fill="none"
                                        stroke="#2563EB"
                                        strokeWidth="2"
                                        strokeDasharray="70 10" 
                                        strokeLinecap="round"
                                        transform="rotate(-45 60 60)"
                                    />
                                </svg>
                            </div>

                            {/* Info */}
                            <h3 className="text-xl font-bold text-gray-900 tracking-wide">
                                {member.name}
                            </h3>
                            <p className="text-gray-500 text-sm tracking-widest mt-1 mb-4">
                                {member.role}
                            </p>
                            <p className="text-gray-400 text-sm leading-relaxed mb-6">
                                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Viverra
                                nunc ante velit vitae. Est tellus vitae.
                            </p>

                            {/* Social icons */}
                            <div className="flex justify-center space-x-5 text-gray-600 text-lg">
                                <FaFacebookF className="hover:text-blue-400 cursor-pointer transition-colors" />
                                <FaInstagram className="hover:text-blue-400 cursor-pointer transition-colors" />
                                <FaTwitter className="hover:text-blue-400 cursor-pointer transition-colors" />
                                <FaYoutube className="hover:text-blue-400 cursor-pointer transition-colors" />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}