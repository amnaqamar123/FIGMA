import React, { useState } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import image1 from "../images/96bee98b84c3f527c840b70412bba7e38ba20e95.png";
import image2 from "../images/27d8b61f751e80dbc1b668ba6b7d76c26fb88c76.png";
import image3 from "../images/946df00d0462f709ba8e8c2c6c287e21a5776339.png";
import image4 from "../images/b6c24549df54de5cfe864a76e99569b4d37953ab.png";
import image5 from "../images/dbf52aa45dcee540a0b5437acaaf9bd18e1f6195.png";

const Appinterface = () => {
  const slides = [image1, image2, image3, image4, image5];
  const [current, setCurrent] = useState(0);

  const nextSlide = () => {
    setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrent((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  
  const getPositionStyle = (index) => {
    const total = slides.length;
    const diff = (index - current + total) % total;

    // Center slide
    if (diff === 0) return "z-30 scale-100 opacity-100 translate-x-0";

    // Right slides
    if (diff === 1)
      return "z-20 scale-90 opacity-90 translate-x-[120px] sm:translate-x-[200px] md:translate-x-[280px]";
    if (diff === 2)
      return "z-10 scale-80 opacity-60 translate-x-[180px] sm:translate-x-[280px] md:translate-x-[380px]";

    // Left slides
    if (diff === total - 1)
      return "z-20 scale-90 opacity-90 -translate-x-[120px] sm:-translate-x-[200px] md:-translate-x-[280px]";
    if (diff === total - 2)
      return "z-10 scale-80 opacity-60 -translate-x-[180px] sm:-translate-x-[280px] md:-translate-x-[380px]";

    // Hidden slides
    return "opacity-0 scale-50";
  };

  return (
    <section className="w-full py-16 bg-white relative flex flex-col items-center justify-center overflow-hidden">
      {/* Title */}
      <div className="text-center px-4 mb-10">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold uppercase text-gray-800">
          Checkout Our App Interface Look
        </h2>
        <p className="text-gray-500 mt-4 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Viverra nunc
          ante velit vitae. Est tellus vitae, nullam lobortis enim. Faucibus
          amet etiam tincidunt rhoncus, ullamcorper velit. Ullamcorper risus
          tempor, ac nunc libero urna, feugiat.
        </p>
      </div>

      {/* Slider Container */}
      <div className="relative w-full max-w-6xl h-[220px] sm:h-[280px] md:h-[350px] flex items-center justify-center mt-24 sm:mt-40">
        {/* Left Button */}
        <button
          onClick={prevSlide}
          className="absolute left-2 sm:left-6 bg-white border border-blue-400 text-blue-500 p-2 sm:p-3 rounded-full shadow-md hover:bg-blue-500 hover:text-white transition-all z-40"
        >
          <FaChevronLeft size={16} />
        </button>

        {/* Slides */}
        <div className="relative w-full h-full flex items-center justify-center">
          {slides.map((slide, index) => (
            <div
              key={index}
              className={`absolute flex items-center justify-center transition-all duration-700 ease-in-out ${getPositionStyle(
                index
              )}`}
            >
              <img
                src={slide}
                alt={`Slide ${index}`}
                className="w-[150px] sm:w-[200px] md:w-[260px] rounded-2xl shadow-xl"
              />
            </div>
          ))}
        </div>

        {/* Right Button */}
        <button
          onClick={nextSlide}
          className="absolute right-2 sm:right-6 bg-white border border-blue-400 text-blue-500 p-2 sm:p-3 rounded-full shadow-md hover:bg-blue-500 hover:text-white transition-all z-40"
        >
          <FaChevronRight size={16} />
        </button>
      </div>

      {/* Dots Navigation */}
      <div className="flex mt-40 sm:mt-40 space-x-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full transition-all ${
              index === current ? "bg-blue-600" : "bg-gray-300"
            }`}
          />
        ))}
      </div>
    </section>
  );
};

export default Appinterface;
