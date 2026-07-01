// import React from 'react'

import { useState } from "react";
import { useFetchBlogs } from "../../hooks/useFetchBlogs";
import BlogCardForPage from "./BlogCardForPage";

const AllBlogs = ({ keyword = "" }) => {
  const [page, setPage] = useState(0);
  const [currentPage, setCurrentPage] = useState(0);

  const { blogs, loading, totalPages, error } = useFetchBlogs({
    keyword,
    page,
    size: 20,
  });

  if (loading) return <p className="text-center p-10">Loading Blogs...</p>;
  if (error)
    return (
      <p className="text-center p-10 text-red-500">Failed to load blogs.</p>
    );
  if (blogs.length === 0)
    return <p className="text-center p-10">No blogs found.</p>;

  return (
    <div className="p-10 font-poppins min-h-70">
        <div className="text-4xl font-extrabold flex gap-2 items-baseline text-[#002745]">
            Blogs
            <div>
            <h1 className="text-[0.8rem] text-gray-400 font-light">
                (Read blog, Gain knowledge)
            </h1>
            </div>
        </div>

        <div className="flex flex-wrap gap-5 py-5 mt-8">
            {blogs?.map((blog) => (
                <BlogCardForPage key={blog.id} blog={blog} />
            ))}
        </div>

        <div className="flex gap-5 mt-8">
        <button
          disabled={page === 0}
          onClick={() => setPage(page - 1)}
          className="px-4 py-2 rounded-full bg-gray-200 disabled:opacity-40 hover:bg-gray-300"
        >
          Prev
        </button>

        {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
          <button
            key={page}
            onClick={() => setCurrentPage(page)}
            className={`px-4 py-2 rounded-full ${
              currentPage === page
                ? "bg-blue-600 text-white"
                : "bg-gray-200 hover:bg-gray-300"
            }`}
          >
            {page}
          </button>
        ))}

        <button
          disabled={page + 1 >= totalPages}
          onClick={() => setPage(page + 1)}
          className="px-4 py-2 rounded-full bg-gray-200 disabled:opacity-40 hover:bg-gray-300"
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default AllBlogs;
