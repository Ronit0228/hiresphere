// import React from 'react'

import { useEffect, useState } from "react";
import { useParams } from "react-router-dom"
import api from "../../../api/api";
import BlogDetail from "./BlogDetail";

const BlogPageDashboard = () => {
  const { id } = useParams();
  const [blogDetails, setBlogDetails] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const handleFectchBlogDetails = async () => {
      setLoading(true);
      try {
        const response = await api.get(`/api/all/blog/${id}`);
        setBlogDetails(response.data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }

    handleFectchBlogDetails();
  }, [id]);

  if (loading) return <p>Loading...</p>;
  if (!blogDetails) return <p>Blog not found</p>;
  return (
    <div>
      <BlogDetail blog={blogDetails} />
    </div>
  )
}

export default BlogPageDashboard