import React, { useState, useEffect } from "react";
import backgroundimg from "../images/b7089961164dd3d96eb61bd7b4822bb8e0953967.png";

const slides = [
  {
    name: "ANN LUBIN",
    role: "CO-FOUNDER",
    image:
      "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress",
    text:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Viverra nunc ante velit vitae. Est tellus vitae, nullam lobortis enim. Faucibus amet etiam tincidunt rhoncus, ullamcorper velit.",
  },
  {
    name: "JOHN DOE",
    role: "CEO",
    image:
      "https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress",
    text:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Faucibus amet etiam tincidunt rhoncus, ullamcorper velit. Ullamcorper risus tempor, ac nunc libero urna.",
  },
  {
    name: "SARAH WILSON",
    role: "PRODUCT DESIGNER",
    image:
      "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress",
    text:
      "Vivamus et lacus vitae elit ullamcorper rhoncus. Est tellus vitae, nullam lobortis enim. Ullamcorper risus tempor.",
  },
];

export default function Customers() {
  const [current, setCurrent] = useState(0);
  const total = slides.length;

  const offsetIndex = (i) => {
    let diff = i - current;
    if (diff > total / 2) diff -= total;
    if (diff <= -total / 2) diff += total;
    return diff;
  };
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % total);
    }, 4000); // Change slide every 4 seconds
    return () => clearInterval(interval);
  }, [total]);

  const getStyleForOffset = (diff) => {
    if (diff === 0)
      return {
        transform: "translateX(0%) scale(1)",
        zIndex: 30,
        opacity: 1,
      };
    if (diff === -1)
      return {
        transform: "translateX(-35%) scale(0.9)",
        zIndex: 20,
        opacity: 0.9,
      };
    if (diff === 1)
      return {
        transform: "translateX(35%) scale(0.9)",
        zIndex: 20,
        opacity: 0.9,
      };
    if (diff === -2)
      return {
        transform: "translateX(-70%) scale(0.85)",
        zIndex: 10,
        opacity: 0.5,
      };
    if (diff === 2)
      return {
        transform: "translateX(70%) scale(0.85)",
        zIndex: 10,
        opacity: 0.5,
      };
    return {
      transform: "translateX(0%) scale(0.7)",
      zIndex: 0,
      opacity: 0,
    };
  };

  return (
    <section className="relative w-full flex flex-col items-center justify-start py-12 sm:py-16 md:py-20 overflow-hidden">
      {/* Background image */}
      <img
        src={backgroundimg}
        alt="background"
        className="absolute inset-0 w-full h-full object-cover"
      />



      {/* Content */}
      <div className="relative z-10 flex flex-col items-center w-full">
        {/* Header */}
        <div className="max-w-3xl text-center mx-auto px-4 sm:px-6">
          <h2 className="text-white text-lg sm:text-2xl md:text-3xl font-extrabold tracking-wide mb-2 sm:mb-4">
            OUR HAPPY CUSTOMERS
          </h2>
          <p className="text-indigo-100 text-xs sm:text-sm md:text-base leading-relaxed">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Viverra nunc ante
            velit vitae. Est tellus vitae, nullam lobortis enim. Faucibus amet etiam
            tincidunt rhoncus, ullamcorper velit.
          </p>
        </div>

        {/* Carousel */}
        <div className="relative w-full max-w-5xl mt-8 sm:mt-10 h-[280px] sm:h-[300px] md:h-[320px] flex items-center justify-center">
          <div className="w-full h-full relative overflow-visible">
            {slides.map((s, i) => {
              const diff = offsetIndex(i);
              const style = getStyleForOffset(diff);
              return (
                <div
                  key={i}
                  className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 transition-all duration-700 ease-in-out"
                  style={{
                    width: "70%",
                    maxWidth: 600,
                    ...style,
                  }}
                >
                  <div className="bg-white rounded-xl px-5 sm:px-8 py-6 sm:py-8 text-center shadow-lg">
                    <div className="flex flex-col items-center">
                      <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full overflow-hidden -mt-10 sm:-mt-12 mb-3 shadow-md">
                        <img
                          src={s.image}
                          alt={s.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <h3 className="text-base sm:text-lg md:text-xl font-bold text-gray-900 mb-1">
                        {s.name}
                      </h3>
                      <p className="text-[10px] sm:text-xs md:text-sm text-gray-500 uppercase mb-2 sm:mb-3">
                        {s.role}
                      </p>
                      <p className="text-gray-600 text-xs sm:text-sm md:text-base leading-relaxed px-2 sm:px-6 md:px-10">
                        {s.text}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Dots */}
        <div className="flex items-center justify-center mt-5 sm:mt-6 space-x-3">
          {slides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrent(idx)}
              className={`w-2.5 sm:w-3 h-2.5 sm:h-3 rounded-full transition-all duration-300 ${idx === current ? "bg-white scale-110" : "bg-white/40"
                }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
