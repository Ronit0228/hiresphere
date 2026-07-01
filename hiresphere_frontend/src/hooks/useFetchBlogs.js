import { useEffect, useState } from "react";
import api from "../api/api";

export const useFetchBlogs = ({keyword = "" , page = 0, size = 20}) => {

    const [blogs, setBlogs] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [totalPages, setTotalPages] = useState(0);
    const [totalElements, setTotalElements] = useState(0);

    console.log(blogs.length);
    
    
    useEffect(() => {

        const handleFetchBlog = async () => {
            setLoading(true);

            try {
                let response;

                if(keyword.trim()) {
                    response = await api.get("/api/all/blogs/keyword", {
                        params: {
                            keyword,
                            page,
                            size
                        }
                    });
                } else {
                    response = await api.get("/api/all/blogs/all-blogs", {
                        params :{
                            page,
                            size
                        }
                    });
                }

                setBlogs(response.data.content);
                setTotalPages(response.data.totalPages);
                setTotalElements(response.data.totalElements);

            } catch (error) {
                console.error(error?.response?.message);
                setError(error?.response?.message);
            } finally {
                setLoading(false);
            }
        }

        handleFetchBlog();

    }, [size, keyword, page]);

    return {blogs, loading, totalPages, totalElements, error};
} 