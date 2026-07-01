import { Link } from "react-router-dom";
import {
  FaMapMarkerAlt,
  FaEnvelope,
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

const RecruiterApplicationCard = ({ application }) => {
  const candidate = application?.applicant;

  return (
    <div className="bg-white border border-gray-200 rounded-2xl p-5 font-poppins w-90">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-11 h-11 rounded-full bg-emerald-700 text-emerald-100 text-base font-medium flex items-center justify-center shrink-0">
            {candidate?.profileAvatar ||
              candidate?.fullName?.charAt(0) ||
              "?"}
          </div>
          <div className="min-w-0">
            <p className="text-sm font-medium text-gray-800 truncate">
              {candidate?.fullName}
            </p>
            <p className="text-xs text-gray-400 truncate">
              {candidate?.occupationRole || "Applicant"}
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
        {(candidate?.city || candidate?.country) && (
          <span className="flex items-center gap-1.5 text-gray-400 text-[11px]">
            <FaMapMarkerAlt size={10} />
            {[candidate.city, candidate.country].filter(Boolean).join(", ")}
          </span>
        )}
        {candidate?.email && (
          <span className="flex items-center gap-1.5 text-gray-400 text-[11px]">
            <FaEnvelope size={10} /> {candidate.email}
          </span>
        )}
        <span className="flex items-center gap-1.5 text-gray-400 text-[11px]">
          <FaCalendarAlt size={10} /> Applied {formatDate(application?.appliedAt)}
        </span>
      </div>

      {application?.coverLetter && (
        <p className="text-xs text-gray-500 leading-relaxed mt-3 bg-gray-50 rounded-lg p-3 line-clamp-3">
          {application.coverLetter}
        </p>
      )}

      <div className="mt-4 pt-4 border-t border-gray-100">
        <Link
          to={`/candidate/${candidate?.id}`}
          className="flex items-center justify-center gap-2 py-2 rounded-lg bg-[#002745] text-white text-xs font-medium hover:bg-blue-700 transition"
        >
          View profile <FaArrowRight size={10} />
        </Link>
      </div>
    </div>
  );
};

export default RecruiterApplicationCard;