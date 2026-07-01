// import React from 'react'
import { useState } from "react";
import JobCard from "./JobCard";
import { useFetchJobs } from "../../hooks/useFetchJobs";

const AllJobs = ({ keyword = "" }) => {

  const [page, setPage] = useState(0);
  const [currentPage, setCurrentPage] = useState(0);

  const { jobs, totalPages, loading, error } = useFetchJobs({
    keyword,
    page,
    size: 20,
  });

  console.log(jobs);
  

  if (loading) return <p className="text-center p-10">Loading jobs...</p>;
  if (error)
    return (
      <p className="text-center p-10 text-red-500">Failed to load jobs.</p>
    );
  if (jobs.length === 0)
    return <p className="text-center p-10">No jobs found.</p>;

  return (
    <div className="p-5 font-poppins">

      <div className="text-4xl font-extrabold flex gap-2 items-baseline text-[#002745]">
        JOBS
        <div>
          <h1 className="text-[0.8rem] text-gray-400 font-light">(Apply now)</h1>
        </div>
      </div>

      {/* Job Grid */}
      <div className="flex flex-wrap justify-center sm:justify-self-start gap-5 mt-8">
        {jobs.map((job, key) => (
          <JobCard key={key} job={job} />
        ))}
      </div>

      {/* Pagination */}
      <div className="flex gap-5 mt-8">
        <button
          disabled={page === 0}
          onClick={() => setPage(page - 1)}
          className="px-4 py-2 rounded-full bg-gray-200 disabled:opacity-40 hover:bg-gray-300"
        >
          Prev
        </button>

        {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
          <button
            key={page}
            onClick={() => setCurrentPage(page)}
            className={`px-4 py-2 rounded-full ${
              currentPage === page
                ? "bg-blue-600 text-white"
                : "bg-gray-200 hover:bg-gray-300"
            }`}
          >
            {page}
          </button>
        ))}

        <button
          disabled={page + 1 >= totalPages}
          onClick={() => setPage(page + 1)}
          className="px-4 py-2 rounded-full bg-gray-200 disabled:opacity-40 hover:bg-gray-300"
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default AllJobs;
