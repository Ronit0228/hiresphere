import { useEffect, useState } from "react";
import api from "../api/api";


export const useFetchJobs = ({keyword = "", page = 0, size = 20 }) => {
    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(false);
    const [totalElements, setTotalElements] = useState(0);
    const [totalPages, setTotalPages] = useState(0);
    const [error, setError] = useState("");

    useEffect(() => {
       
        const handleFetchjobs = async () => {
            setLoading(true);

              try {

                let response;

                if(keyword.trim()){
                    response = await api.get("/api/all/jobs/keyword", {
                        params: {
                            keyword,
                            page,
                            size
                        }
                    });
                } else {
                    response = await api.get("/api/all/jobs/all-jobs", {
                        params: {
                            page,
                            size
                        }
                    });
                }

                setJobs(response.data.content);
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

        handleFetchjobs();
      
    }, [keyword, page, size]);

    return {jobs, loading, totalElements, totalPages, error};
}