// import React from 'react'

import { ArrowRight, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";

const STATUS_DOT = {
  true: "bg-green-500",
  false: "bg-red-500",
};

const PostedJobCard = ({ job, onDelete }) => {
  const taglist = job.tags
    ? job.tags
        .split(",")
        .map((j) => j.trim())
        .filter(Boolean)
    : [];
  const visibleTags = taglist.slice(0, 4);
  const extraCountOfTags = taglist.length - visibleTags.length;

  const dotColor = STATUS_DOT[job.active] || "bg-gray-400";
  console.log(job?.id);
  
  return (
    <div className="w-70 bg-white border border-gray-300 rounded-2xl p-4 flex flex-col gap-2.5 hover:border-gray-400 transition-all duration-200 font-poppins">
      {/* Top row: icon + name + delete */}
      <div className="flex items-start gap-2">
        <div className="w-8 h-8 rounded-lg bg-[#002745] text-white flex items-center justify-center shrink-0">
          <span className="text-xs font-medium">
            {job.jobTitle?.charAt(0).toUpperCase()}
          </span>
        </div>

        <p className="flex-1 text-sm font-medium text-gray-800 truncate pt-1">
          {job?.jobTitle}
        </p>

        <button
          onClick={() => onDelete(job?.id)}
          className="w-7 h-7 flex items-center justify-center rounded-lg text-gray-400 hover:bg-red-50 hover:text-red-500 transition shrink-0"
          aria-label="Delete project"
        >
          <Trash2 size={13} />
        </button>
      </div>

      {/* Description */}
      {job.jobDescription && (
        <p className="text-[11px] text-gray-400 leading-relaxed line-clamp-2">
          {job.jobDescription}
        </p>
      )}

      {/* Tech tags */}
      {taglist.length > 0 && (
        <div className="flex flex-wrap gap-1">
          {visibleTags.map((tech) => (
            <span
              key={tech}
              className="text-[10px] px-2 py-0.5 rounded-full border border-gray-200 text-gray-400"
            >
              {tech}
            </span>
          ))}
          {extraCountOfTags > 0 && (
            <span className="text-[10px] px-2 py-0.5 rounded-full border border-gray-200 text-gray-400">
              +{extraCountOfTags}
            </span>
          )}
        </div>
      )}

      {/* Footer: status + open */}
      <div className="flex items-center justify-between pt-2 border-t border-gray-100">
        <span className="flex items-center gap-1.5">
          <span className={`w-1.5 h-1.5 rounded-full ${dotColor}`} />
          <span className="text-[11px] text-gray-400">
            {job.active ? "Active" : "Not Active"}
          </span>
        </span>

        <Link
          to={`/job-detail/${job?.id}`}
          className="inline-flex items-center gap-1 text-[11px] font-medium px-2.5 py-1 rounded-md bg-[#002745] text-white hover:bg-blue-700 transition"
        >
          Open <ArrowRight size={12} />
        </Link>
      </div>
    </div>
  );
};

export default PostedJobCard;
