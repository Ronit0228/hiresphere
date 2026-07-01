// import React from 'react'

import { useState } from "react";
import AllJobs from "../components/jobspage/AllJobs"
import JobSearchForm from "../components/jobspage/JobSearchForm"

const JobsPage = () => {

  const [keyword, setKeyword] = useState("");
  const handleSearch = (keyword) => {
    setKeyword(keyword);
  }

  return (
    <div>
      <JobSearchForm onSearch={handleSearch} />
      <AllJobs keyword={keyword} />
    </div>
  )
}

export default JobsPage