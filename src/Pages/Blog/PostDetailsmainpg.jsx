import React from "react";
import backgroundimg from "../images/b7089961164dd3d96eb61bd7b4822bb8e0953967.png";
import Navbar from "../Home/Navbar";
import { FaHome } from "react-icons/fa";
import { useParams, Link } from "react-router-dom";
import { posts } from "./Blogs"; 
import PostDetails from "./PostDetails";

const PostDetailsmainpg = () => {
  const { id } = useParams();
  const post = posts.find((b) => b.id === parseInt(id));

  return (
    <>
      <div className="relative w-full min-h-[70vh] flex flex-col justify-center items-center overflow-hidden text-white text-center">
        {/* Background */}
        <img
          src={backgroundimg}
          alt="background"
          className="absolute inset-0 w-full h-full object-cover -z-10"
        />

        {/* Navbar */}
        <Navbar />

       
        <div className="flex flex-col items-center justify-center h-[60vh] px-4 mt-20 sm:mt-32">
          <h1 className="text-3xl sm:text-5xl font-bold uppercase mb-4 drop-shadow-md">
            {post ? post.title : "Post Details"}
          </h1>

          {/* Breadcrumb */}
          <div className="flex items-center space-x-2 text-sm sm:text-base">
            <Link to="/" className="flex items-center gap-1 hover:underline">
              <FaHome className="text-white" />
              <span>Home</span>
            </Link>
            <span>/</span>
            <Link to="/blogs" className="hover:underline">
              Blog
            </Link>
            <span>/</span>
            <span className="text-white">blog details</span>
          </div>
        </div>
      </div>

      {/* Post Details Section */}
      <PostDetails />
    </>
  );
};

export default PostDetailsmainpg;


