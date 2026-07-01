import { GiWorld } from "react-icons/gi";
import { BsBookmark, BsBookmarkFill } from "react-icons/bs";
import { MdOpenInNew } from "react-icons/md";
import { useState } from "react";
import api from "../../api/api";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";
import { jwtDecode } from "jwt-decode";
import useAuthStore from "../../store/authStore";

const JobCard = ({ job }) => {
  const [saved, setSaved] = useState(false);

  const token = useAuthStore((state) => state.token);
  let role = null;

  if(token) {
    try {
      const decoded = jwtDecode(token);
      role = decoded.role;
    } catch(error) {
      console.error(error);
    }
  }
 
  
  
  // SAFE PARSING FOR STRANGELY FORMATTED TAGS
  const getParsedTags = () => {
    if (!job?.tags) return [];

    if (Array.isArray(job.tags)) {
      return job.tags.slice(0, 3);
    }

    try {
      const parsed = JSON.parse(job.tags);
      return Array.isArray(parsed) ? parsed.slice(0, 3) : [];
    } catch (e) {
      console.log(e);
      return job.tags
        .split(",")
        .map(t => t.trim().replace(/[[\]"']/g, ""))
        .slice(0, 3);
    }
  };

  const cleanTags = getParsedTags();
  
  const handleSaveJob = async (jobId) => {
    setSaved(true);
    console.log(jobId);
    try {
        await api.post("/api/authenticate/user/jobs/save-job", {
          jobId
        });

        toast.success("Job Saved");
    } catch (error) {
        toast.error(error || "Job not Saved");
        console.log(error);
    } finally {
        setSaved(false);
    }
  }

  return (
    <div className="group relative w-80 rounded-3xl bg-white border border-gray-200 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 overflow-hidden flex flex-col justify-between">
      
      <div>
        {/* Top Gradient Bar */}
        <div className="h-3 bg-linear-to-r from-blue-600 via-cyan-500 to-indigo-600" />

        <div className="p-6">
          {/* Header (Company Logo & Title) */}
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <div className="w-14 h-14 rounded-2xl bg-blue-50 flex items-center justify-center overflow-hidden shrink-0">
                  <span className="text-2xl">🏢</span>

              </div>

              <div>
                <h4 className="font-semibold text-[#002745] line-clamp-1 text-sm">
                  {job?.jobTitle}
                </h4>
                <p className="text-xs text-gray-500 line-clamp-1">
                  {job?.category}
                </p>
              </div>
            </div>

            {role === "JOBSEEKER" && 
              <button
                onClick={() => {
                  handleSaveJob(job?.id);
                }}
                className="text-xl text-gray-400 hover:text-blue-600 transition shrink-0"
              >
                {saved ? <BsBookmarkFill className="text-blue-600" /> : <BsBookmark />}
              </button>
            }
            
          </div>

          {/* Job Title */}
          <a
            href={job?.applyUrl}
            target="_blank"
            rel="noreferrer"
            className="block mt-4"
          >
            <h2 className="text-base font-bold text-[#002745] line-clamp-2 group-hover:text-blue-600 transition min-h-12">
              {job?.jobTitle}
            </h2>
          </a>

          {/* NEW: Clean, Styled Dynamic Tech Tags */}
          {cleanTags.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mt-3 max-h-16 overflow-hidden">
              {cleanTags.slice(0, 3).map((tag, idx) => (
                <span 
                  key={idx} 
                  className="px-2 py-0.5 text-[10px] font-semibold tracking-wide uppercase bg-gray-100 text-gray-600 rounded-md border border-gray-200"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Info & CTA Footer Section */}
      <div className="p-6 pt-0 mt-auto">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5 text-xs text-gray-600">
            <GiWorld className="text-gray-400 text-sm" />
            <span className="line-clamp-1">
              {job?.isRemote ? "Remote" : job?.location || "Global"}
            </span>
          </div>

          <span className="px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 text-[11px] font-medium shrink-0">
            {job?.jobType?.replace("_", " ") || "Full Time"}
          </span>
        </div>

        {/* Footer Separation Line */}
        <div className="mt-4 pt-4 border-t border-gray-100 flex items-center justify-between">
          <Link
            to={`/job-detail/${job?.id}`}
            className="inline-flex items-center gap-1 text-[11px] font-medium px-2.5 py-1 rounded-md bg-[#002745] text-white hover:bg-blue-700 transition"
          >
            Open <MdOpenInNew className="text-xs" />
          </Link>
        </div>
      </div>

    </div>
  );
};

export default JobCard;