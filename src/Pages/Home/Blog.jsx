import React from 'react';
import imge1 from '../images/720a92634365ba980b3003fb59f2946c61c03b11.jpg';
import imge2 from '../images/1ee66b216ce2a319d530cfae25161218abc2364d.jpg';
import imge3 from '../images/dd5102e143afcf12ae87f9133e53f5a55ee95572.jpg';

const Blog = () => {
    const Cards = [
        {
            img: imge1,
            title: 'The Snap Pixel: How it Works and How to Install',
            description:
                'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Viverra nunc ante velit vitae. Est tellus vitae, nullam lobortis enim.',
        },
        {
            img: imge2,
            title: 'Global Partner Solutions: A Partnership of Innovation',
            description:
                'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Viverra nunc ante velit vitae. Est tellus vitae, nullam lobortis enim.',
        },
        {
            img: imge3,
            title: '2021: An Opportunity for Snapchatters to Start Fresh',
            description:
                'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Viverra nunc ante velit vitae. Est tellus vitae, nullam lobortis enim.',
        },
    ];

    return (
        <section className="py-20 bg-gray-50">
            <div className="max-w-6xl mx-auto px-6 text-center">
                {/* Heading */}
                <h2 className="text-4xl font-bold tracking-wide text-gray-900 uppercase">
                    Our Recent Blog
                </h2>
                <p className="text-gray-500 text-sm max-w-2xl mx-auto mt-3 leading-relaxed">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Viverra nunc
                    ante velit vitae. Est tellus vitae, nullam lobortis enim. Faucibus amet
                    etiam tincidunt rhoncus, ullamcorper velit. Ullamcorper risus tempor, ac
                    nunc libero urna, feugiat.
                </p>

                {/* Cards */}
                <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-10 mt-16 text-left">
                    {Cards.map((card, index) => (
                        <div
                            key={index}
                            className="bg-white rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-100 flex flex-col"
                        >
                            {/* Image */}
                            <div className="w-full h-56 overflow-hidden rounded-t-2xl">
                                <img
                                    src={card.img}
                                    alt={card.title}
                                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                                />
                            </div>

                            {/* Text Content */}
                            <div className="p-6 flex flex-col flex-1">
                                <h3 className="text-lg font-bold text-gray-900 tracking-wide mb-2">
                                    {card.title}
                                </h3>
                                <p className="text-gray-500 text-sm leading-relaxed mb-4">
                                    {card.description}
                                </p>

                                <button className="uppercase text-[#5851EA] text-sm font-semibold hover:underline mt-auto cursor-pointer">
                                    Read More
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Blog;
