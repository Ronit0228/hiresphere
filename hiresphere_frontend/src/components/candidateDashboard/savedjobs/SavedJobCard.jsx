import { Trash2, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const SavedJobCard = ({ savedJob, onDelete }) => {
  return (
    <div className="w-60 h-35 bg-white border border-gray-200 rounded-2xl shadow-sm p-4 flex flex-col justify-between hover:shadow-lg transition duration-300">
      {/* Job Info */}
      <div>
        <h2 className="text-[0.8rem] font-semibold text-[#002745] line-clamp-2">
          {savedJob?.jobTitle}
        </h2>

        <p className="mt-1 text-xs text-gray-500 line-clamp-1">
          {savedJob?.companyName}
        </p>
      </div>

      {/* Buttons */}
      <div className="flex items-center justify-between">
        <Link
          to={`/job-detail/${savedJob?.savedJobId}`}
          className="flex items-center gap-1 px-3 py-1.5 bg-blue-50 text-blue-600 rounded-lg text-xs font-medium hover:bg-blue-100 transition"
        >
          Open <ArrowRight size={11} />
        </Link>

        <button
          onClick={() => onDelete(savedJob?.id)}
          className="flex items-center gap-1 px-3 py-1.5 bg-red-50 text-red-500 rounded-lg text-xs font-medium hover:bg-red-100 transition"
        >
          <Trash2 size={14} />
          Delete
        </button>
      </div>
    </div>
  );
};

export default SavedJobCard;
