import React from "react";
import {
    FaRegClock,
    FaUser,
    FaRegCommentDots,
    FaFacebookF,
    FaTwitter,
    FaInstagram,
} from "react-icons/fa";
import { useParams } from "react-router-dom";
import BlogFooter from "./BlogFooter";

// ✅ Import images
import imgg1 from "../images/image5.jpg";
import imgg2 from "../images/image4.jpg";
import imgg3 from "../images/image3.jpg";
import imgg4 from "../images/image2.jpg";
import imgg5 from "../images/image1.jpg";
import author1 from "../images/image6.jpg";
import author2 from "../images/image7.jpg";
import author3 from "../images/image8.jpg";

// ✅ Post details data
export const postDetailsData = {
    6: {
        image: imgg1,
        title:
            "Irina Rozovsky captures Brooklyn’s Prospect Park in a romantic light",
        date: "August 10, 2023",
        author: "Irina Rozovsky",
        comments: 12,
        content: [
            "Photographer Irina Rozovsky’s latest project is a celebration of life and nature through her lens. The images evoke an emotional sense of nostalgia while depicting everyday moments.",
            "Brooklyn’s Prospect Park serves as the heart of this project — a space where humanity and nature coexist beautifully.",
            "The romantic tone of her work reminds us that art often emerges from the ordinary when seen through a loving perspective.",
        ],
        authorBio: {
            name: "Irina Rozovsky",
            image: author1,
            role: "Photographer",
            bio: "Irina is a fine art photographer known for her poetic approach to urban and natural environments.",
        },
    },
    7: {
        image: imgg2,
        title:
            "A new online show is tracing leading artists’ early commercial practice",
        date: "September 2, 2023",
        author: "David Brooks",
        comments: 8,
        content: [
            "A new exhibition reveals how today’s celebrated artists started their careers with simple, commercial commissions.",
            "It showcases early sketches, advertisements, and campaigns that laid the foundation for their iconic works.",
            "This retrospective highlights the evolution of artistry from commercial beginnings to world-renowned masterpieces.",
        ],
        authorBio: {
            name: "David Brooks",
            image: author2,
            role: "Art Curator",
            bio: "David curates exhibitions that explore the intersection of design, art, and modern culture.",
        },
    },
    8: {
        image: imgg3,
        title:
            "Think Food Bank project uses stickers to prompt people to contribute",
        date: "October 12, 2023",
        author: "Maya Lewis",
        comments: 5,
        content: [
            "The Think Food Bank initiative creatively uses visual design to encourage food donations.",
            "Stickers are placed on grocery items, reminding shoppers to buy extra food for donation.",
            "This campaign combines creativity and social impact to help tackle hunger in a meaningful way.",
        ],
        authorBio: {
            name: "Maya Lewis",
            image: author3,
            role: "Campaign Designer",
            bio: "Maya is a visual designer passionate about social causes and sustainability projects.",
        },
    },
    9: {
        image: imgg4,
        title: "A new photo book is celebrating LA’s vibrant lowrider culture",
        date: "November 20, 2023",
        author: "Carlos Hernandez",
        comments: 9,
        content: [
            "Lowrider culture is more than just cars — it’s an artistic movement representing identity and pride.",
            "This new photo book documents decades of creativity and craftsmanship from Los Angeles’ car clubs.",
            "Through vibrant photos, readers get an intimate glimpse into a deeply rooted cultural expression.",
        ],
        authorBio: {
            name: "Carlos Hernandez",
            image: author2,
            role: "Photographer & Writer",
            bio: "Carlos documents urban and cultural stories that reflect heritage and modern identity.",
        },
    },
    10: {
        image: imgg5,
        title: "The indie publishers adapting to the pandemic",
        date: "December 15, 2023",
        author: "Sarah Mitchell",
        comments: 11,
        content: [
            "The pandemic changed everything — even how books reach readers.",
            "Independent publishers have adopted digital-first strategies and direct-to-reader models to survive.",
            "This shift has opened new doors for creativity, allowing publishers to connect with audiences globally.",
        ],
        authorBio: {
            name: "Sarah Mitchell",
            image: author1,
            role: "Publishing Editor",
            bio: "Sarah explores how technology transforms the creative industries and modern storytelling.",
        },
    },
};

const PostDetails = () => {
    const { id } = useParams();
    const post = postDetailsData[id];

    if (!post)
        return (
            <div className="text-center py-20 text-gray-500 text-lg">
                Post not found!
            </div>
        );

    return (
        <>
            <div className="w-full bg-white px-4 sm:px-6 lg:px-12 py-10">
                <div className="flex flex-col gap-8">
                    {/* Main Image */}
                    <div className="w-full rounded-xl overflow-hidden shadow-md">
                        <img
                            src={post.image}
                            alt={post.title}
                            className="w-full h-80 object-cover"
                        />
                    </div>

                    {/* Meta Info */}
                    <div className="flex justify-center flex-wrap gap-6 text-gray-600 text-sm font-medium">
                        <div className="flex items-center gap-2">
                            <FaRegClock /> <span>{post.date}</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <FaUser /> <span>{post.author}</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <FaRegCommentDots /> <span>{post.comments} Comments</span>
                        </div>
                    </div>

                    {/* Content */}
                    <div className="text-gray-700 leading-relaxed space-y-5">
                        {post.content.map((p, i) => (
                            <p
                                key={i}
                                className={
                                    i === 0
                                        ? "first-letter:text-4xl first-letter:font-bold first-letter:text-indigo-600 first-letter:float-left first-letter:mr-2"
                                        : ""
                                }
                            >
                                {p}
                            </p>
                        ))}
                    </div>

                    {/* Author Info */}
                    <div className="bg-white p-6 rounded-xl shadow-md mt-10 flex items-center gap-4">
                        <img
                            src={post.authorBio.image}
                            alt={post.authorBio.name}
                            className="w-16 h-16 rounded-full object-cover"
                        />
                        <div>
                            <h3 className="font-bold text-gray-900">
                                {post.authorBio.name}
                            </h3>
                            <p className="text-indigo-500 text-sm">
                                {post.authorBio.role}
                            </p>
                            <p className="text-gray-600 text-sm mt-1">
                                {post.authorBio.bio}
                            </p>
                        </div>
                    </div>
                </div>
            </div>
            <BlogFooter />
        </>
    );
};

export default PostDetails;
