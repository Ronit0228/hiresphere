import { useEffect, useState } from "react";
import { useParams } from "react-router-dom"
import api from "../../api/api";
import CandidateComponentProfile from "./CandidateComponentProfile";

const CandidateProfilePage = () => {
    const { id } = useParams();
    
    const [ candidate, setCadidate ] = useState(null);
    const [ loading, setLoading ] = useState(false);

    useEffect(() => {
        const fetchCandidate = async () => {
            setLoading(true);
            try {
                const response = await api.get(`/api/all/candidate/profile/${id}`,);
                setCadidate(response.data);
            } catch(error) {
                console.log(error);
            } finally {
                setLoading(false);
            }
        }

        fetchCandidate();
        
    }, [id]);

    if (loading) return <p>Loading...</p>;
    if (!candidate) return <p>Candidate not found</p>;
    
    return (
        <div className="">
            <CandidateComponentProfile candidate={candidate} />
        </div>
    )
}

export default CandidateProfilePage