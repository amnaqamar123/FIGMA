import React, { useState } from "react";
import { FaCaretRight } from "react-icons/fa";
import { Link } from "react-router-dom";
import BlogFooter from "./BlogFooter";

import iimg1 from "../images/720a92634365ba980b3003fb59f2946c61c03b11 (1).jpg";
import iimg2 from "../images/d75815837635a6abfc65315c3f6506678d173563.jpg";
import iimg3 from "../images/9ff95441e3b22795345ac672a29a301a76fe8148.jpg";
import iimg4 from "../images/17dc53daa785385d7bced42f4fc4ac4191a55985.jpg";
import iimg5 from "../images/44703c39cfbf8075edbe4fb79fa2d9befdd6e6b8.jpg";

import imgg1 from "../images/image5.jpg";
import imgg2 from "../images/image4.jpg";
import imgg3 from "../images/image3.jpg";
import imgg4 from "../images/image2.jpg";
import imgg5 from "../images/image1.jpg";

const categories = [
  "E-COMMARS APP",
  "BANKING APP",
  "BUSINESS APP",
  "VIDEO APP",
  "E-COMMARS APP",
];

export const allBlogs = [
  {
    id: 1,
    img: iimg1,
    title: "The Snap Pixel: How it Works and How to Install",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Molestie blandit nibh risus nisl, scelerisque.",
  },
  {
    id: 2,
    img: iimg2,
    title: "Have brands given up on International Women’s Day?",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce cursus massa ut egestas.",
  },
  {
    id: 3,
    img: iimg3,
    title: "6 Designers On The Brands Empowering Women Today",
    description:
      "Molestie blandit nibh risus nisl, scelerisque. Massa lorem turpis lectus viverra.",
  },
  {
    id: 4,
    img: iimg4,
    title:
      "Gillette Launches Planet KIND, A Slightly More Sustainable Line Of Personal Care.",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce cursus massa ut egestas.",
  },
  {
    id: 5,
    img: iimg5,
    title: "The Snap Pixel: How It Works and How to Install",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Molestie blandit nibh risus nisl, scelerisque.",
  },
  {
    id: 2,
    img: iimg2,
    title: "A New Era of Banking Apps is Here",
    description:
      "Aliquam erat volutpat. Integer non risus vitae justo tincidunt tincidunt.",
  },
  {
    id: 3,
    img: iimg3,
    title: "10 Ways to Improve Your App Engagement",
    description:
      "Suspendisse vel justo vel augue bibendum tincidunt non id sapien.",
  },
  {
    id: 1,
    img: iimg1,
    title: "The Future of Mobile Payments in 2025",
    description:
      "Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae.",
  },
  {
    id: 4,
    img: iimg4,
    title: "Designing for Accessibility: Why It Matters",
    description:
      "Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas.",
  },
  {
    id: 5,
    img: iimg5,
    title: "How Social Media Apps Shape Modern Marketing",
    description:
      "Mauris mattis eros ut ipsum porttitor, vitae mattis lectus viverra.",
  },
  {
    id: 2,
    img: iimg2,
    title: "E-commerce App Security: Best Practices",
    description:
      "Etiam sit amet diam ut mi efficitur mattis vitae sed sapien.",
  },
  {
    id: 3,
    img: iimg3,
    title: "Why Dark Mode Improves User Experience",
    description:
      "Nunc efficitur, nisl vel mattis convallis, sapien erat cursus lorem.",
  },
  {
    id: 1,
    img: iimg1,
    title: "The Rise of AI in Mobile Development",
    description:
      "Donec ac velit in velit malesuada porttitor. Suspendisse potenti.",
  },
  {
    id: 4,
    img: iimg4,
    title: "Minimalist Design Trends for 2025",
    description:
      "Aliquam fringilla enim in massa malesuada, nec bibendum ipsum fermentum.",
  },
  {
    id: 5,
    img: iimg5,
    title: "How to Build a Scalable App Architecture",
    description:
      "Quisque faucibus ligula eget risus vehicula, in tincidunt libero iaculis.",
  },
];

export const posts = [
  {
    id: 6,
    img: imgg1,
    title: "Irina Rozovsky captures Brooklyn’s Prospect Park in a romantic light",
  },
  {
    id: 7,
    img: imgg2,
    title:
      "A new online show is tracing leading artists’ early commercial practice",
  },
  {
    id: 8,
    img: imgg3,
    title: "Think Food Bank project uses stickers to prompt people to contribute",
  },
  {
    id: 9,
    img: imgg4,
    title: "A new photo book is celebrating LA’s vibrant lowrider culture",
  },
  {
    id: 10,
    img: imgg5,
    title: "The indie publishers adapting to the pandemic",
  },
];

const Blogs = () => {
  const blogsPerPage = 3;
  const totalPages = Math.ceil(allBlogs.length / blogsPerPage);
  const [currentPage, setCurrentPage] = useState(1);

  // 🟢 Move handlePageClick inside component
  const handlePageClick = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Slice blogs for current page
  const indexOfLastBlog = currentPage * blogsPerPage;
  const indexOfFirstBlog = indexOfLastBlog - blogsPerPage;
  const currentBlogs = allBlogs.slice(indexOfFirstBlog, indexOfLastBlog);

  return (
    <>
      <div className="w-full bg-white px-4 sm:px-8 lg:px-16 py-10">
        <div className="flex flex-col lg:flex-row gap-10">
          {/* LEFT: Blog List */}
          <div className="flex-1">
            <div className="grid gap-8">
              {currentBlogs.map((blog) => (
                <div
                  key={blog.id}
                  className="bg-white rounded-2xl shadow hover:shadow-lg transition-all duration-300 border border-gray-100 flex flex-col"
                >
                  {/* Blog Image */}
                  <div className="w-full h-56 sm:h-64 overflow-hidden rounded-t-2xl">
                    <img
                      src={blog.img}
                      alt={blog.title}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    />
                  </div>

                  {/* Blog Text */}
                  <div className="p-6 flex flex-col flex-1">
                    <Link to={`/blogdetails/${blog.id}`}>
                      <h3 className="text-lg font-bold text-gray-900 mb-2">
                        {blog.title}
                      </h3>
                    </Link>
                    <p className="text-gray-500 text-sm mb-4 leading-relaxed">
                      {blog.description}
                    </p>
                    <Link to={`/blogdetails/${blog.id}`}>
                      <button className="uppercase text-[#5851EA] text-sm font-semibold hover:underline mt-auto">
                        Read More
                      </button>
                    </Link>
                  </div>
                </div>
              ))}
            </div>

            {/* Pagination */}
            <div className="mt-10 flex justify-center border-t border-gray-300 pt-6">
              <div className="flex space-x-4 text-gray-600">
                {[...Array(totalPages)].map((_, index) => {
                  const page = index + 1;
                  return (
                    <button
                      key={page}
                      onClick={() => handlePageClick(page)}
                      className={`text-sm font-medium ${
                        currentPage === page
                          ? "text-indigo-600 font-semibold underline"
                          : "hover:text-indigo-600"
                      }`}
                    >
                      {page}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* RIGHT: Sidebar */}
          <div className="w-full lg:w-[30%] space-y-10">
            {/* Search Box */}
            <form className="relative">
              <input
                type="search"
                placeholder="Search for..."
                className="block w-full p-3 ps-10 text-sm text-gray-900 border border-gray-300 rounded-lg bg-gray-50 focus:ring-blue-500 focus:border-blue-500"
                required
              />
              <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
                <svg
                  className="w-4 h-4 text-gray-500"
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 20 20"
                >
                  <path
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="m19 19-4-4m0-7A7 7 0 1 1 1 8a7 7 0 0 1 14 0Z"
                  />
                </svg>
              </div>
            </form>

            {/* Recent Posts */}
            <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-sm">
              <h1 className="uppercase text-xl font-bold mb-4 text-gray-900">
                Recent Posts
              </h1>
              <div className="space-y-5">
                {posts.map((post,index) => (
                  <Link key={index} to={`/postdetails/${post.id}`} className="flex gap-3">
                    <img
                      src={post.img}
                      alt={post.title}
                      className="w-20 h-20 rounded-md object-cover flex-shrink-0"
                    />
                    <p className="text-gray-800 text-sm font-semibold leading-snug hover:text-[#5851EA] cursor-pointer">
                      {post.title}
                    </p>
                  </Link>
                ))}
              </div>
            </div>

            {/* Category */}
            <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
              <h2 className="text-lg font-extrabold text-gray-900 mb-4">
                CATEGORY
              </h2>
              <ul className="space-y-3">
                {categories.map((item, index) => (
                  <li
                    key={index}
                    className="flex items-center text-gray-700 font-semibold text-sm hover:text-[#5851EA] transition-colors duration-200 cursor-pointer"
                  >
                    <FaCaretRight className="mr-2 text-gray-600" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Tags */}
            <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
              <h3 className="text-lg font-bold text-[#1a1a2e] uppercase mb-4">
                Tags
              </h3>
              <div className="flex flex-wrap gap-3 text-sm font-semibold text-[#1a1a2e] uppercase">
                {["Ecommers App", "Music App", "Bank App", "Social App"].map(
                  (tag, i) => (
                    <span
                      key={i}
                      className="border-b border-[#1a1a2e] hover:text-[#5851EA] cursor-pointer"
                    >
                      {tag}
                    </span>
                  )
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <BlogFooter />
    </>
  );
};

export default Blogs;


