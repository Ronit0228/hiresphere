import { useEffect, useState } from "react";
import api from "../api/api";

export const useFetchCandidate = ({ keyword = "", page = 0, size = 20 }) => {

    const [ candidates, setCandidates ] = useState([]);
    const [ loading, setLoading ] = useState(false);
    const [ totalPages, setTotalPages ] = useState(0);
    const [ totalElement, setTotalElements ] = useState(0);
    const [ error, setError ] = useState(null);


    useEffect(() => { 
        
        const fetchCandidates = async () => {
            setLoading(true);

            try{
                let response;

                if( keyword.trim() ) {
                    response = await api.get("/api/all/candidate/keyword", {
                        params: {
                            keyword,
                            page,
                            size
                        }
                    })
                } else {
                    response = await api.get("/api/all/candidate/all-candidate", {
                        params: {
                            page,
                            size
                        }
                    });
                }

                setCandidates(response.data.content);
                setTotalPages(response.data.totalPages);
                setTotalElements(response.data.totalElements);

                console.log(response.data.content);
            } catch(error) {
                console.error("Error fetching candidates:", error);
                setError(error);
            } finally{
                setLoading(false);
            }
        }

        fetchCandidates();

    }, [keyword, page, size]);

    return {candidates, totalPages, totalElement, loading, error};
}

