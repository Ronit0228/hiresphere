// import React from 'react'

import { useState } from "react"
import AllProjects from "../components/projectpage/AllProjects"
import ProjectSearchForm from "../components/projectpage/ProjectSearchForm"

const ProjectsPage = () => {

  const [keyword, setKeyword] = useState("");
  
  const handleSearch = (keyword) => {
    setKeyword(keyword);
  }
  return (
    <div>
      <ProjectSearchForm onSearch={handleSearch} />
      <AllProjects keyword={keyword} />
    </div>
  )
}

export default ProjectsPage