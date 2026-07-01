// import React from 'react'

import { Briefcase, Search } from "lucide-react";
import SavedJobCard from "./SavedJobCard";
import { useEffect, useState } from "react"
import api from "../../../api/api";
import toast from "react-hot-toast";

const SavedJobs = () => {
  const [ keyword, setKeyword ] = useState("");
  const [ error, setError ] = useState("");
  const [ loading, setLoading ] = useState(false);
  const [allSavedJobs, setAllSavedJobs] = useState([]);
  const [filteredJobs, setFilteredJobs] = useState([]);


  useEffect(() => {
    const handleAllSavedJobs = async () => {
      setLoading(true);
      try {
        const response = await api.get("/api/authenticate/user/jobs/all-saved-jobs");
        setAllSavedJobs(response.data);
        setFilteredJobs(response.data);

        console.log(response.data);
        
      } catch(error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    }

    handleAllSavedJobs();
  }, []);

  console.log(filteredJobs);
  

  const handleDelete = async (id) => {
    try {  
      await api.delete(`/api/authenticate/user/jobs/delete-saved-jobs/${id}`);

      setFilteredJobs((prev) => 
        prev.filter((job) => job.id !== id)
      )
      toast.success("Job delete");

    } catch(error) {
      console.log(error);
      toast.error(error.message);
    }
  }

  const handleSearchForSavedJob = async () => {
    try{
      if(!keyword.trim()) {
        setFilteredJobs(allSavedJobs);
        return;
      }

      const response = await api.get(
        "/api/authenticate/user/jobs/saved-jobs/search",
        {
          params: { keyword }
        }
      );

      setFilteredJobs(response.data);
    } catch (error){
      console.log(error);
      toast.error("Failed to search jobs");
    }
  }

  useEffect(() => {

    const timeout = setTimeout(() => {
      handleSearchForSavedJob();
    }, 400);

    return () => clearTimeout(timeout);

  }, [keyword, allSavedJobs]);

  if(loading) return <p>Loading...</p>
  if(error) return <p>{error}</p>

  return (
    <div>

      <div className="lg:flex justify-between items-center">
        <div className="flex gap-2 items-center">
          <Briefcase size={22} /> 
          <h1 className="text-[1rem] font-medium">Saved Job</h1>
        </div>

        <div className="mt-5 lg:mt-0 flex items-center bg-white rounded-full shadow-md overflow-hidden border border-gray-200 w-full max-w-md">
          <div className="px-4 text-gray-400">
            <Search size={20} />
          </div>

          <input
            type="text"
            onChange={(e) => setKeyword(e.target.value)}
            placeholder="Search saved jobs..."
            className="flex-1 py-2 outline-none text-sm"
          />

        </div>
      </div>

      <div className="mt-10 flex flex-wrap gap-4">
        { filteredJobs.length > 0 ? (
            filteredJobs.map((savedJob) => (
              <SavedJobCard
                key={savedJob.id}
                savedJob={savedJob}
                onDelete={handleDelete}
              />
            ))
          ) : (
            <div className="text-xl">No Saved Jobs</div>
          )
        }
        
      </div>
    </div>
  )
}

export default SavedJobs