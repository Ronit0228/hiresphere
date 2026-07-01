// import React from 'react'

import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const BlogCardForPage = ({ blog }) => {
  const tagList = blog?.tags
    ? blog.tags
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean)
    : [];

  return (
    <div className="sm:w-75 w-90 bg-white border border-gray-300 rounded-2xl p-4 flex flex-col gap-3 hover:border-gray-400 transition-all duration-200 font-poppins">
      {/* Category */}
      {blog?.category && (
        <p className="text-[10px] uppercase tracking-widest text-blue-500 font-medium -mb-1">
          {blog.category}
        </p>
      )}

      {/* Title */}
      <h2 className="text-sm font-semibold text-gray-800 leading-snug line-clamp-2">
        {blog?.title}
      </h2>

      {/* Excerpt */}
      {blog?.excerpt && (
        <p className="text-xs text-gray-400 leading-relaxed line-clamp-2 -mt-1">
          {blog.excerpt}
        </p>
      )}

      {/* Tags */}
      {tagList.length > 0 && (
        <div className="flex flex-wrap gap-1">
          {tagList.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="text-[10px] px-2 py-0.5 rounded-full bg-gray-50 border border-gray-200 text-gray-400"
            >
              #{tag}
            </span>
          ))}
          {tagList.length > 3 && (
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-gray-50 border border-gray-200 text-gray-400">
              +{tagList.length - 3}
            </span>
          )}
        </div>
      )}

      {/* Footer: views + read link */}
      <div className="pt-2 border-t border-gray-100 mt-auto flex justify-between items-baseline">
        <Link
          to={`/blog-detail/${blog?.id}`}
          className="inline-flex items-center gap-1 text-[11px] font-medium px-2.5 py-1 rounded-lg bg-[#002745] text-white hover:bg-blue-700 transition"
        >
          Read <ArrowRight size={10} />
        </Link>
        <div>
          <h4 className="text-[12px]">by <span className="font-medium">{blog?.authorName}</span></h4>
        </div>
      </div>
    </div>
  );
};

export default BlogCardForPage;
