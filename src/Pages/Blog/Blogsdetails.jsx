import React from "react";
import {
    FaRegClock,
    FaRegCommentDots,
    FaUser,
    FaPlay,
    FaFacebookF,
    FaTwitter,
    FaInstagram,
} from "react-icons/fa";
import BlogFooter from "./BlogFooter";
import { useParams } from "react-router-dom";
import { allBlogs } from "./Blogs";

import iimg1 from "../images/720a92634365ba980b3003fb59f2946c61c03b11 (1).jpg";
import iimg2 from "../images/d75815837635a6abfc65315c3f6506678d173563.jpg";
import iimg3 from "../images/9ff95441e3b22795345ac672a29a301a76fe8148.jpg";
import iimg4 from "../images/17dc53daa785385d7bced42f4fc4ac4191a55985.jpg";
import iimg5 from "../images/44703c39cfbf8075edbe4fb79fa2d9befdd6e6b8.jpg";
import blog1 from "../images/image6.jpg";
import blog2 from "../images/image8.jpg";
import blog3 from "../images/image7.jpg";
import blog4 from "../images/image9.jpg";
import blog5 from "../images/image10.jpg";
import blog6 from "../images/image11.jpg";
import blog7 from "../images/image12.jpg";

// ✅ Data object
export const blogDetailsData = {
    1: {
        mainBlog: {
            image: iimg1,
            date: "January 25, 2021",
            author: "Charlie Herwitz",
            comments: 50,
            paragraphs: [
                "The Memphis Design movement is one of unlikeliest success stories in the history of design...",
                "As popular and influential as Memphis Design has been over the years...",
                "Memphis Design is a 1980s design aesthetic characterized by scattered, brightly colored shapes...",
            ],
        },
        videoSection: {
            mainImage: blog1,
            quote:
                "Imagine you're at a party, and you're bored. You've been bored for a while—years, it feels like...",
            images: [
                {
                    src: blog2,
                    text: "The birth of Memphis Design was a lot like this, starting with a gathering of architects...",
                },
                {
                    src: blog3,
                    text: "Long before all this, there had been a number of fine art and design movements...",
                },
            ],
        },
        author: {
            name: "Charlie Herwitz",
            role: "UI Designer",
            image: blog4,
            bio: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Tempor porttitor est amet...",
        },
        commentsSection: {
            totalComments: 3,
            comments: [
                {
                    name: "Ruben Vetrovs",
                    image: blog5,
                    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit...",
                    replies: [
                        {
                            name: "Wilson Schleifer",
                            image: blog6,
                            text: "Ullamcorper accumsan malesuada sed feugiat.",
                        },
                        {
                            name: "Desirae Geidt",
                            image: blog7,
                            text: "Ullamcorper accumsan malesuada sed feugiat.",
                        },
                    ],
                },
            ],
        },
    },

    2: {
        mainBlog: {
            image: iimg2,
            date: "February 10, 2021",
            author: "Sophia Turner",
            comments: 28,
            paragraphs: [
                "International Women’s Day has long been a key marketing moment...",
                "In recent years, many brands have faced criticism for performative activism...",
                "The future of brand advocacy must go beyond one day—it must be a year-round commitment...",
            ],
        },
        videoSection: {
            mainImage: blog2,
            quote:
                "Empowerment campaigns are no longer enough. Brands must stand for consistent equality in every aspect.",
            images: [
                {
                    src: blog3,
                    text: "Women-led startups are reshaping entire industries from fashion to fintech.",
                },
                {
                    src: blog1,
                    text: "True empowerment starts with inclusivity and equal opportunity within organizations.",
                },
            ],
        },
        author: {
            name: "Sophia Turner",
            role: "Marketing Strategist",
            image: blog4,
            bio: "Sophia focuses on brand identity and social impact marketing.",
        },
        commentsSection: {
            totalComments: 2,
            comments: [
                {
                    name: "Emily Roberts",
                    image: blog5,
                    text: "This article is inspiring! More brands should follow this approach.",
                    replies: [],
                },
            ],
        },
    },

    3: {
        mainBlog: {
            image: iimg3,
            date: "March 5, 2021",
            author: "Lucas Brown",
            comments: 15,
            paragraphs: [
                "Designers today have a responsibility to push boundaries and empower users.",
                "Minimalism meets inclusivity—creating accessible, beautiful products for everyone.",
            ],
        },
        videoSection: {
            mainImage: blog3,
            quote:
                "Empowerment in design means creating products that reflect diversity and inspire confidence.",
            images: [
                { src: blog2, text: "Six designers share their creative process and challenges." },
                { src: blog1, text: "Diversity drives innovation in today’s creative landscape." },
            ],
        },
        author: {
            name: "Lucas Brown",
            role: "Creative Director",
            image: blog6,
            bio: "Lucas blends visual design with user psychology to create meaningful products.",
        },
        commentsSection: {
            totalComments: 1,
            comments: [
                {
                    name: "Amelia Rivera",
                    image: blog7,
                    text: "Loved reading this! Very motivating insights.",
                    replies: [],
                },
            ],
        },
    },

    4: {
        mainBlog: {
            image: iimg4,
            date: "April 22, 2021",
            author: "Michael Carter",
            comments: 19,
            paragraphs: [
                "Gillette’s Planet KIND line aims to reduce waste with recyclable packaging and sustainable materials.",
                "A step forward for eco-conscious personal care products.",
            ],
        },
        videoSection: {
            mainImage: blog4,
            quote:
                "Small changes can make a big difference. Sustainable packaging is the future of personal care.",
            images: [
                { src: blog2, text: "Brand sustainability is no longer optional—it’s expected." },
                { src: blog5, text: "Consumers prefer brands that align with their environmental values." },
            ],
        },
        author: {
            name: "Michael Carter",
            role: "Product Designer",
            image: blog3,
            bio: "Michael advocates for sustainability through innovation.",
        },
        commentsSection: {
            totalComments: 4,
            comments: [
                {
                    name: "Hannah Lee",
                    image: blog5,
                    text: "Great initiative! I hope more brands follow.",
                    replies: [],
                },
            ],
        },
    },

    5: {
        mainBlog: {
            image: iimg5,
            date: "May 12, 2021",
            author: "Emma Wilson",
            comments: 12,
            paragraphs: [
                "The Snap Pixel is a must-have analytics tool for advertisers on Snapchat.",
                "Installing the Snap Pixel helps track conversions and optimize ad campaigns.",
            ],
        },
        videoSection: {
            mainImage: blog5,
            quote:
                "Understanding your audience is key to success. The Snap Pixel makes data actionable and effective.",
            images: [
                { src: blog3, text: "Snapchat’s analytics tools bring data to creative marketing." },
                { src: blog4, text: "Ad personalization and privacy—finding the right balance." },
            ],
        },
        author: {
            name: "Emma Wilson",
            role: "Tech Writer",
            image: blog6,
            bio: "Emma writes about social media tools, digital analytics, and marketing trends.",
        },
        commentsSection: {
            totalComments: 2,
            comments: [
                {
                    name: "David Green",
                    image: blog7,
                    text: "Very helpful explanation—thanks for breaking it down!",
                    replies: [],
                },
            ],
        },
    },
};

// ✅ Component
const Blogsdetails = () => {
    const { id } = useParams();
    const blog = blogDetailsData[id];

    if (!blog)
        return <div className="text-center py-20 text-lg text-gray-600">Blog not found!</div>;

    const { mainBlog, videoSection, author, commentsSection } = blog;

    return (
        <>
            <div className="w-full bg-white px-4 sm:px-6 lg:px-12 py-10">
                <div className="flex flex-col lg:flex-row gap-10">
                    <div className="flex-1 space-y-12">
                        {/* 🟣 Main Blog */}
                        <div className="w-full bg-white rounded-xl shadow-md overflow-hidden">
                            <img src={mainBlog.image} alt={mainBlog.author} className="w-full h-72 object-cover" />
                            <div className="flex flex-wrap items-center justify-center gap-4 py-5 text-gray-600 text-sm font-medium border-b">
                                <div className="flex items-center gap-2">
                                    <FaRegClock /> <span>{mainBlog.date}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <FaUser /> <span>{mainBlog.author}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <FaRegCommentDots /> <span>{mainBlog.comments} Comments</span>
                                </div>
                            </div>
                            <div className="px-5 md:px-8 py-8 text-gray-700 leading-relaxed">
                                {mainBlog.paragraphs.map((p, i) => (
                                    <p
                                        key={i}
                                        className={i === 0 ? "first-letter:text-4xl first-letter:font-bold first-letter:text-blue-600 first-letter:float-left first-letter:mr-2" : "mt-5"}
                                    >
                                        {p}
                                    </p>
                                ))}
                            </div>
                        </div>

                        {/* 🟣 Video Section */}
                        <section className="bg-white rounded-xl shadow-lg overflow-hidden">
                            <div className="relative w-full h-72 rounded-xl">
                                <img src={videoSection.mainImage} alt="video section" className="w-full h-full object-cover" />
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <button className="w-16 h-16 rounded-full bg-white bg-opacity-80 flex items-center justify-center shadow-lg">
                                        <FaPlay className="text-blue-700 text-xl" />
                                    </button>
                                </div>
                            </div>
                            <div className="bg-indigo-500 px-6 py-8 text-white text-center rounded-xl mt-10">
                                <p>{videoSection.quote}</p>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-6">
                                {videoSection.images.map((img, i) => (
                                    <div key={i}>
                                        <img src={img.src} alt="" className="rounded-lg object-cover w-full h-[260px]" />
                                        <p className="text-sm text-gray-600 mt-2">{img.text}</p>
                                    </div>
                                ))}
                            </div>
                        </section>

                        {/* 🟣 Author + Comments */}
                        <div className="bg-white p-6 shadow-md rounded-lg">
                            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 border-b pb-6">
                                <img src={author.image} alt={author.name} className="w-20 h-20 rounded-full object-cover" />
                                <div>
                                    <h2 className="font-bold text-lg text-gray-900">{author.name}</h2>
                                    <p className="text-indigo-500 text-sm font-medium">{author.role}</p>
                                    <p className="text-gray-600 text-sm mt-1">{author.bio}</p>
                                </div>
                            </div>

                            <div className="mt-8">
                                <h3 className="font-semibold text-gray-800 mb-3">{commentsSection.totalComments} Comments</h3>
                                {commentsSection.comments.map((comment, i) => (
                                    <div key={i} className="mt-4 space-y-4">
                                        <div className="flex items-start gap-3">
                                            <img src={comment.image} alt={comment.name} className="w-10 h-10 rounded-full" />
                                            <div>
                                                <h4 className="font-bold text-indigo-600">{comment.name}</h4>
                                                <p className="text-gray-600 text-sm">{comment.text}</p>
                                            </div>
                                        </div>
                                        {comment.replies?.length > 0 && (
                                            <div className="ml-10">
                                                {comment.replies.map((reply, j) => (
                                                    <div key={j} className="flex items-start gap-3 mt-2">
                                                        <img src={reply.image} alt={reply.name} className="w-8 h-8 rounded-full" />
                                                        <div>
                                                            <h4 className="font-bold text-indigo-600">{reply.name}</h4>
                                                            <p className="text-gray-600 text-sm">{reply.text}</p>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <BlogFooter />
        </>
    );
};

export default Blogsdetails;


