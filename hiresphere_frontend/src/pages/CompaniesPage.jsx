// import React from 'react'

import { useState } from "react";
import CandidateSearchForm from "../components/candidatepage/CandidateSearchForm"
import AllCompanies from "../components/companypage/AllCompanies"

const CompaniesPage = () => {

  const [ keyword, setKeyword ] = useState("");
  const handleSubmit = (keyword) => {
    setKeyword(keyword || "");
  }
  
    return (
    <div>
      <div>
      <CandidateSearchForm onSearch={handleSubmit} title={"Companies"} />
      <AllCompanies keyword={keyword} />
    </div>
    </div>
  )
}

export default CompaniesPage