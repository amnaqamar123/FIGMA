import React from 'react'
import img from '../images/91498b75051f3be64d72d95eb3d9b60de0b7e1c3.png'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const About = () => {
    const features = [
        {
            title: "CREATIVE DESIGN",
            description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Viverra nunc ante velit vitae. Est tellus vitae, nullam lobortis enum. Faucibus amet etiam tincidunt rhoncus, ullamcorper velit.",
        },
        {
            title: "EASY TO USE",
            description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Viverra nunc ante velit vitae. Est tellus vitae, nullam lobortis enum. Faucibus amet etiam tincidunt rhoncus, ullamcorper velit.",
        },
        {
            title: "BEST USER EXPERIENCE",
            description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Viverra nunc ante velit vitae. Est tellus vitae, nullam lobortis enum. Faucibus amet etiam tincidunt rhoncus, ullamcorper velit.",
        },
    ];

    return (
        <div className="min-h-screen w-full flex flex-col items-center overflow-hidden">
            {/* Header */}
            <div className="w-full max-w-3xl mx-auto py-12 sm:py-16 px-4 text-center">
                <h1 className="font-bold uppercase text-2xl sm:text-3xl md:text-4xl leading-snug">
                    About Our App
                </h1>

                <p className="text-[#6C6C72] text-xs sm:text-sm md:text-base mt-3 sm:mt-5 leading-relaxed px-2 sm:px-8">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Viverra nunc ante velit vitae.
                    Est tellus vitae, nullam lobortis enim. Faucibus amet etiam tincidunt rhoncus,
                    ullamcorper velit. Ullamcorper risus tempor, ac nunc libero urna, feugiat.
                </p>
            </div>

            {/* Content */}
            <div className="flex flex-col md:flex-row justify-between items-center w-[90%] pb-36 max-w-6xl gap-10">
                {/* Left Image */}
                <div className="w-full md:w-1/2 flex justify-center">
                    <img
                        className="w-full max-w-md object-contain"
                        src={img}
                        alt="App showcase"
                    />
                </div>

                {/* Right Features */}
                <div className="w-full md:w-1/2 flex flex-col gap-6">
                    {features.map((feature, index) => (
                        <div
                            key={index}
                            className="flex items-start gap-4 p-5 shadow-sm border border-gray-100 rounded-lg bg-gray-50 hover:bg-white hover:shadow-md transition-all"
                        >
                            <CheckCircleIcon className="text-blue-500 text-3xl mt-1" />
                            <div>
                                <h3 className="text-lg font-bold text-gray-800 mb-2">{feature.title}</h3>
                                <p className="text-gray-500 leading-relaxed text-sm md:text-base">{feature.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default About;
