// import React from 'react'

import { useParams } from "react-router-dom"
import api from "../../../api/api";
import { useEffect, useState } from "react";
import ProjectDetails from "./ProjectDetails";

const ProjectPageDashboard = () => {
    const { id } = useParams();

    const [ project, setProject ] = useState(null);
    const [ loading, setLoading ] = useState(false);

    useEffect(() => {
        const fetchCandidate = async () => {
            setLoading(true);
            try {
                const response = await api.get(`/api/all/project-details/${id}`,);

                setProject(response.data);
            } catch(error) {
                console.log(error);
            } finally {
                setLoading(false);
            }
        }

        fetchCandidate();
        
    }, [id]);

    if (loading) return <p>Loading...</p>;
    if (!project) return <p>Candidate not found</p>;

    return (
        <div className="">
            <ProjectDetails project={project} />
        </div>
    )
}

export default ProjectPageDashboard