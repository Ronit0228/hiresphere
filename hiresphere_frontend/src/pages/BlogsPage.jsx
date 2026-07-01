// import React from 'react'

import { useState } from "react"
import BlogSearchForm from "../components/blogpage/BlogSearchForm"
import AllBlogs from "../components/blogpage/AllBlogs";

const BlogsPage = () => {
  const[keyword, setKeyword] = useState("");

  const handleSeacrch = (keyword) => {
    setKeyword(keyword);
  }

  return (
    <div>
      <BlogSearchForm onSearch={handleSeacrch} />
      <AllBlogs keyword={keyword} />
    </div>
  )
}

export default BlogsPage