// import React from 'react'

import { useState } from "react";
import AllCandidates from "../components/candidatepage/AllCandidates"
import CandidateSearchForm from "../components/candidatepage/CandidateSearchForm"

const CandidatesPage = () => {
  
  const [ keyword, setKeyword ] = useState("");

  const handleSubmit = (keyword) => {
    setKeyword(keyword || "");
  }

  return (
    <div>
      <CandidateSearchForm onSearch={handleSubmit} title={"Candidates"} />
      <AllCandidates keyword={keyword} />
    </div>
  )
}

export default CandidatesPage