import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const STATUS_DOT = {
  Active: "bg-emerald-500",
  Completed: "bg-blue-500",
  Archived: "bg-gray-400",
  "In progress": "bg-amber-400",
};

const ProjectCardForPage = ({ project }) => {
  const techList = project?.techStack
    ? project.techStack
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean)
    : [];

  const visibleTags = techList.slice(0, 5);
  const extraCount = techList.length - visibleTags.length;
  const dotColor = STATUS_DOT[project?.status] || "bg-emerald-500";

  return (
    <div className="w-85 bg-white border border-gray-300 rounded-2xl p-5 flex flex-col gap-3 hover:border-gray-00 hover:shadow-sm transition-all duration-200 font-poppins">
      {/* Header */}
      <div className="flex items-start gap-3">
        <div className="w-9 h-9 rounded-xl bg-[#002745] text-white flex items-center justify-center font-medium text-sm shrink-0">
          {project?.projectName?.charAt(0).toUpperCase()}
        </div>
        <div className="flex-1 min-w-0">
          <h2 className="text-sm font-semibold text-gray-800 truncate">
            {project?.projectName}
          </h2>
          <p className="text-[11px] text-gray-400 mt-0.5">
            {project?.type || "Web application"}
          </p>
        </div>
        {/* Status */}
        <span className="flex items-center gap-1.5 shrink-0">
          <span className={`w-1.5 h-1.5 rounded-full ${dotColor}`} />
          <span className="text-[11px] text-gray-400">
            {project?.status || "Active"}
          </span>
        </span>
      </div>

      {/* Description */}
      {project?.projectTagline || project?.projectDescription ? (
        <p className="text-xs text-gray-500 leading-relaxed line-clamp-2">
          {project?.projectTagline || project?.projectDescription}
        </p>
      ) : null}

      {/* Tech tags */}
      {techList.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {visibleTags.map((tech) => (
            <span
              key={tech}
              className="text-[10px] px-2.5 py-0.5 rounded-full border border-gray-200 text-gray-400"
            >
              {tech}
            </span>
          ))}
          {extraCount > 0 && (
            <span className="text-[10px] px-2.5 py-0.5 rounded-full border border-gray-200 text-gray-400">
              +{extraCount}
            </span>
          )}
        </div>
      )}

      {/* Footer */}
      <div className="flex items-center justify-between pt-2 border-t border-gray-100">
        <span className="text-[11px] text-gray-400">
          by{" "}
          <span className="text-gray-600 font-medium">
            {project?.fullName || "Unknown"}
          </span>
        </span>

        <Link
          to={`/project-detail/${project?.id}`}
          className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg bg-[#002745] text-white hover:bg-blue-700 transition"
        >
          View <ArrowRight size={11} />
        </Link>
      </div>
    </div>
  );
};

export default ProjectCardForPage;
