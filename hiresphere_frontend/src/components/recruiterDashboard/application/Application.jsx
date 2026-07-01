// import React from 'react'

import { useEffect, useState } from "react";
import api from "../../../api/api";
import { FileUser } from "lucide-react";
import RecruiterApplicationCard from "./RecruiterApplicationCard";

const Application = () => {
  const [applications, setApplications] = useState([]);
  
  useEffect(() => {
    const fetchApplication = async () => {
      try {
        const response = await api.get("/api/application/received-applications");
        setApplications(response.data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchApplication();
  }, []);

  return (
    <div>
      <div className="lg:flex justify-between items-center font-poppins">
        <div className="flex gap-2 items-center">
          <FileUser size={20} />
          <h1 className="text-[1rem] font-medium">Applications</h1>
        </div>
      </div>

      {applications.length > 0 ? 
        (<div className="flex flex-wrap mt-5 gap-3">
          {
            applications.map((application) => (
              <RecruiterApplicationCard key={application.id} application={application} />
            ))
          }
        </div>) : (
          <div className="text-xl font-poppins">No Applications</div>
        )
      }
    </div>
  );
};

export default Application;
