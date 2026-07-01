// import React from 'react'

import { BookType, Search } from "lucide-react";
import { useEffect, useState } from "react";
import WriteBlogModal from "./WriteBlogModal";
import toast from "react-hot-toast";
import api from "../../../api/api";
import BlogDashboardCard from "./BlogDashboardCard";

const Blogs = () => {
  const [showBlogModel, setShowBlogModel] = useState(false);
  const [allBlogs, setAllBlogs] = useState([]);
  const [filterAllBlogs, setFilterAllBlogs] = useState([]);
  const [keyword, setKeyword] = useState("");

  const handlePublishBlog = async (blogData) => {
    try {
      const response = await api.post("/api/blogs/create-blog", blogData);

      setAllBlogs((prev) => [...prev, response.data]);
      setFilterAllBlogs((prev) => [...prev, response.data]);

      toast.success("Blog published");
      setShowBlogModel(false);
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to publish");
    }
  };

  const handleSearch = async () => {
    try {
      if (!keyword.trim()) {
        setFilterAllBlogs(allBlogs);
        return;
      }

      try {
        const response = await api.get(
          "/api/blogs/authenticated-user-blogs/search",
          { params: { keyword } },
        );

        setFilterAllBlogs(response.data);
      } catch (error) {
        console.error(error);
      }
    } catch (error) {
      console.error(error?.response?.data);
    }
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/api/blogs/detele-blog/${id}`);
      setAllBlogs((prev) => prev.filter((blog) => blog.id !== id));
      setFilterAllBlogs((prev) => prev.filter((blog) => blog.id !== id));
      toast.success("Blog deleted");
    } catch (error) {
      console.error(error);
      toast.error(error?.response?.message);
    }
  };

  useEffect(() => {
    const handleFetchBlogs = async () => {
      try {
        const response = await api("/api/blogs/authenticated-user-blogs");
        setAllBlogs(response.data);
        setFilterAllBlogs(response.data);
      } catch (error) {
        console.error(error?.response?.data?.message);
      }
    };

    handleFetchBlogs();
  }, []);

  useEffect(() => {
    const timeout = setTimeout(() => {
      handleSearch();
    }, 300);

    return () => clearTimeout(timeout);
  }, [keyword, allBlogs]);

  return (
    <div>
      <div className="lg:flex justify-between items-center font-poppins">
        <div className="flex gap-2 items-center">
          <BookType size={20} />
          <h1 className="text-[1rem] font-medium">Blogs</h1>
        </div>

        <div className="sm:flex gap-5 justify-between items-center">
          <div className="mt-5 lg:mt-0 flex items-center bg-white rounded-full shadow-md overflow-hidden border border-gray-200">
            <div className="px-4 text-gray-400">
              <Search size={20} />
            </div>

            <input
              type="text"
              onChange={(e) => setKeyword(e.target.value)}
              placeholder="Search your blogs..."
              className="flex-1 py-2 outline-none text-sm"
            />
          </div>

          <button
            onClick={() => setShowBlogModel(true)}
            className="bg-[#002745] text-white px-5 py-2 rounded-full cursor-pointer hover:bg-blue-500 font-bold text-[0.9rem] transition-all duration-300 mt-5 sm:mt-0"
          >
            Write Blog
          </button>

          {showBlogModel && (
            <WriteBlogModal
              onSubmit={handlePublishBlog}
              onClose={() => setShowBlogModel(false)}
            />
          )}
        </div>
      </div>

      {filterAllBlogs.length > 0 ? (
        <div className="py-5 flex flex-wrap gap-5">
          {filterAllBlogs.map((blog) => (
            <BlogDashboardCard
              key={blog.id}
              blog={blog}
              onDelete={handleDelete}
            />
          ))}
        </div>
      ) : (
        <div className="h-40 flex justify-center items-center text-gray-500">
          Blog not found
        </div>
      )}
    </div>
  );
};

export default Blogs;
