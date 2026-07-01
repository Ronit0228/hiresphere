// import React from 'react'

import { BriefcaseBusiness, Search } from "lucide-react";
import { useEffect, useState } from "react";
import api from "../../../api/api";
import toast from "react-hot-toast";
import PostJobFormModel from "./PostJobFormModel";
import PostedJobCard from "./PostedJobCard";

const PostedJobs = () => {
  const [allJobs, setAllJobs] = useState([]);
  const [allFilterJobs, setAllFilterJobs] = useState([]);
  const [keyword, setKeyword] = useState("");
  const [showModel, setShowModal] = useState(false);

  const handlePostJob = async (jobData) => {
    try {
      const response = await api.post("/api/jobs/post-job", jobData);
      console.log(response);

      setAllJobs((prev) => [...prev, response.data]);
      setAllFilterJobs((prev) => [...prev, response.data]);

      toast.success("Job Posted");
      setShowModal(false);
    } catch (error) {
      console.log(error);
      toast.error(error.message || "Project not saved");
    }
  };

  useEffect(() => {
    const fetchAllPostedJobs = async () => {
      try {
        const response = await api.get(
          "/api/jobs/authenticate-user/all-posted-job",
        );
        console.log(response.data);
        console.log(Array.isArray(response.data));
        
        setAllJobs(response.data);
        setAllFilterJobs(response.data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchAllPostedJobs();
  }, []);

  const handleDelete = async (id) => {
    console.log( "From the handle delete ", id);
    
    try {
      await api.delete(`/api/jobs/authenticate-user/delete-posted-job/${id}`);
      setAllJobs((prev) => prev.filter((job) => job.id !== id));
      setAllFilterJobs((prev) => prev.filter((job) => job.id != id));
      toast.success("Job deleted");
    } catch(error) {
      console.log(error?.response?.message);
      toast.error(error?.response?.message);
    }
  }

  const handleSearchJob = async () => {
    if (!keyword.trim()) {
      setAllFilterJobs(allJobs);
      return;
    }

    try {
      const respone = await api.get("/api/jobs/authenticate-user/search-job", {
        params: { keyword },
      });

      setAllFilterJobs(respone.data);
    } catch (error) {
      console.log(error);
      toast.error("Failed to search projects");
    }
  };

  useEffect(() => {
    const setTime = setTimeout(() => {
      handleSearchJob();
    }, 300);

    return () => clearInterval(setTime);
  }, [keyword, allJobs]);



  return (
    <div>
      <div className="lg:flex justify-between items-center font-poppins">
        <div className="flex gap-2 items-center">
          <BriefcaseBusiness size={20} />
          <h1 className="text-[1rem] font-medium">Posted Jobs</h1>
        </div>

        <div className="sm:flex gap-5 justify-between items-center">
          <div className="mt-5 lg:mt-0 flex items-center bg-white rounded-full shadow-md overflow-hidden border border-gray-200">
            <div className="px-4 text-gray-400">
              <Search size={20} />
            </div>

            <input
              type="text"
              onChange={(e) => setKeyword(e.target.value)}
              placeholder="Search Posted Jobs..."
              className="flex-1 py-2 outline-none text-sm"
            />
          </div>

          <button
            onClick={() => setShowModal(true)}
            className="bg-[#002745] text-white px-5 py-2 rounded-full cursor-pointer hover:bg-blue-500 font-bold text-[0.9rem] transition-all duration-300 mt-5 sm:mt-0"
          >
            Post Job
          </button>
        </div>
      </div>

      <div className="py-5">
        {allFilterJobs.length > 0 ? (
          <div className="flex flex-wrap gap-4 items-center">
            {allFilterJobs.map((job) => (
              <PostedJobCard
                key={job.id}
                job={job}
                onDelete={handleDelete}
              />
            ))}
          </div>
        ) : (
          <div className="font-poppins text-3xl mt-5">No Jobs Found</div>
        )}
      </div>

      {showModel && (
        <PostJobFormModel
          onSubmit={handlePostJob}
          onClose={() => setShowModal(false)}
        />
      )}
    </div>
  );
};

export default PostedJobs;
