import { Link } from "react-router-dom";
import {
  FaMapMarkerAlt,
  FaCalendarAlt,
  FaArrowRight,
} from "react-icons/fa";

const statusStyles = {
  APPLIED: "bg-blue-50 text-blue-600",
  UNDER_REVIEW: "bg-amber-50 text-amber-600",
  SHORTLISTED: "bg-emerald-50 text-emerald-600",
  REJECTED: "bg-red-50 text-red-500",
  HIRED: "bg-emerald-900/10 text-emerald-700",
};

const formatDate = (date) =>
  date
    ? new Date(date).toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
      })
    : "—";

const JobSeekerApplicationCard = ({ application }) => {
  const job = application?.job;

  return (
    <div className="bg-white border border-gray-200 rounded-2xl p-5 font-poppins w-90">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div className="font-bold w-11 h-11 rounded-xl bg-gray-100 flex items-center justify-center overflow-hidden shrink-0">
            {job?.companyLogo }
          </div>
          <div className="min-w-0">
            <p className="text-sm font-medium text-gray-800 truncate">
              {job?.jobTitle}
            </p>
            <p className="text-xs text-gray-400 truncate">
              {job?.companyName}
            </p>
          </div>
        </div>

        <span
          className={`shrink-0 text-[10px] font-medium px-2.5 py-1 rounded-full ${
            statusStyles[application?.status] || "bg-gray-50 text-gray-500"
          }`}
        >
          {application?.status?.replace("_", " ")}
        </span>
      </div>

      <div className="flex gap-4 flex-wrap mt-3.5">
        {job?.location && (
          <span className="flex items-center gap-1.5 text-gray-400 text-[11px]">
            <FaMapMarkerAlt size={10} /> {job.location}
          </span>
        )}
        <span className="flex items-center gap-1.5 text-gray-400 text-[11px]">
          <FaCalendarAlt size={10} /> Applied {formatDate(application?.appliedAt)}
        </span>
      </div>

      <div className="mt-4 pt-4 border-t border-gray-100">
        <Link
          to={`/job-detail/${job?.id}`}
          className="flex items-center justify-center gap-2 py-2 rounded-lg bg-[#002745] text-white text-xs font-medium hover:bg-blue-700 transition"
        >
          View Job Details <FaArrowRight size={10} />
        </Link>
      </div>
    </div>
  );
};

export default JobSeekerApplicationCard;