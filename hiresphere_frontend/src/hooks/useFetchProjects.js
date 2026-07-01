import { useEffect, useState } from "react";
import api from "../api/api";

export const useFetchProjects = ({ keyword = "", page = 0, size = 20 }) => {
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(false);
    const [totalElements, setTotalElements] = useState(0);
    const [totalPages, setTotalPages] = useState(0);
    const [error, setError] = useState("");


    useEffect(() => {
       
        const handleFetchProjects = async () => {
            setLoading(true);

              try {

                let response;

                if(keyword.trim()){
                    response = await api.get("/api/all/projects/keyword", {
                        params: {
                            keyword,
                            page,
                            size
                        }
                    });
                } else {
                    response = await api.get("/api/all/projects/all-projects", {
                        params: {
                            page,
                            size
                        }
                    });
                }

                setProjects(response.data.content);
                setTotalPages(response.data.totalPages);
                setTotalElements(response.data.totalElements);

                console.log(response.data.content);
            } catch (error) {
                console.error("Error fetching candidates:", error);
                setError(error);
            } finally {
                setLoading(false);
            }
        }

        handleFetchProjects();
      
    }, [keyword, page, size]);

    return {projects, loading, totalElements, totalPages, error};
}