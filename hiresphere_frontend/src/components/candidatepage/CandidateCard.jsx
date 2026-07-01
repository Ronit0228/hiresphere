import { Link } from "react-router-dom";
import { FaMapMarkerAlt, FaCheckCircle, FaArrowRight } from "react-icons/fa";

const AVATAR_COLORS = [
  { bg: "bg-blue-50", text: "text-blue-800" },
  { bg: "bg-teal-50", text: "text-teal-800" },
  { bg: "bg-purple-50", text: "text-purple-800" },
  { bg: "bg-amber-50", text: "text-amber-800" },
  { bg: "bg-rose-50", text: "text-rose-800" },
];

const CandidateCard = ({ candidate, index = 0 }) => {
  const location = [candidate?.city, candidate?.country].filter(Boolean).join(", ");
  const color = AVATAR_COLORS[index % AVATAR_COLORS.length];

  return (
    <div className="w-55 bg-white border border-gray-300 rounded-2xl p-5 flex flex-col gap-3 hover:border-gray-400 transition-all duration-200 font-poppins">

      {/* Avatar */}

      <div className="flex justify-center">
        <div
          key={candidate.id}
          className={`w-14 h-14 rounded-full flex items-center justify-center font-bold text-xl ${color.bg} ${color.text}`}
        >
          {candidate.profileAvatar}
        </div>
      </div>

      {/* Info */}
      <div className="text-center flex flex-col gap-1">
        <h2 className="text-sm font-medium text-gray-900 truncate">
          {candidate?.fullName || "Unknown Candidate"}
        </h2>
        <p className="text-xs text-blue-700 truncate">
          {candidate?.occupationRole || "Open to work"}
        </p>
        <p className="text-xs text-gray-400 truncate">
          {candidate?.currentCompany || "No current company"}
        </p>
      </div>

      {/* Pills */}
      <div className="flex justify-center gap-2 flex-wrap">
        {candidate?.verified && (
          <span className="inline-flex items-center gap-1 text-[11px] px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
            <FaCheckCircle size={9} /> Verified
          </span>
        )}
        {location && (
          <span className="inline-flex items-center gap-1 text-[11px] px-2.5 py-0.5 rounded-full border border-gray-200 text-gray-400">
            <FaMapMarkerAlt size={9} /> {location}
          </span>
        )}
      </div>

      {/* CTA */}
      <Link
        to={`/candidate/${candidate?.id}`}
        className="flex items-center justify-center gap-2 py-2 rounded-lg bg-[#002745] text-white text-xs font-medium hover:bg-blue-700 transition"
      >
        View profile <FaArrowRight size={10} />
      </Link>

    </div>
  );
};

export default CandidateCard;