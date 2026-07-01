// import React from "react";

import { useEffect, useState } from "react";
import { BiSearchAlt } from "react-icons/bi"

const CandidateSearchForm = ({onSearch , title}) => {
  const [keyword, setKeyword] = useState("");
  
  useEffect(() => {
    const timeout = setTimeout(() => {
      onSearch(keyword);
    }, 400);

    return () => clearTimeout(timeout);
  }, [keyword, onSearch]);

  return (
    <div className="bg-[#e6f0f9] font-poppins px-10 py-15">
      <div className="flex flex-col gap-3">
        <h1 className="font-bold text-4xl">{title}</h1>
        <p className="text-gray-500 text-[0.9rem]">
          {title === "Candidate" ? "Search Candidates" : "Search Companies"} 
        </p>
      </div>

      <div className="mt-5">
        <div
          className="bg-white px-5 sm:px-8 md:px-10 py-4 rounded-3xl md:rounded-full shadow-md flex items-center gap-3"
        >
          <BiSearchAlt className="text-xl text-gray-400" />

          <input
            type="text"
            placeholder="Candidate name or keyword"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            className="outline-none border-none w-full font-poppins"
          />
        </div>
      </div>
    </div>
  );
};

export default CandidateSearchForm;
