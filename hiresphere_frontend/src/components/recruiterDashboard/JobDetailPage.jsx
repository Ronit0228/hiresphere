// import React from 'react'

import { useEffect, useState } from "react";
import { useParams } from "react-router-dom"
import api from "../../api/api";
import JobDetailComponentPage from "./JobDetailComponentPage";

const JobDetailPage = () => {
    const { id } = useParams();

    const[job, setJob] = useState(null);
    const[loading, setLoading] = useState(false);

    useEffect(() => {
        const fetchJob = async () => {
            setLoading(true);
            try {
                const response = await api.get(`/api/all/job/${id}`);
                setJob(response.data);
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        }

        fetchJob();
    }, [id]);
    
    if (loading) return <p>Loading...</p>;
    if (!job) return <p>Candidate not found</p>;

    return (
        <div className="">
            <JobDetailComponentPage job={job} />
        </div>
    )
}

export default JobDetailPage