import { Trash2, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const STATUS_DOT = {
  Active: "bg-emerald-500",
  Completed: "bg-blue-500",
  Archived: "bg-gray-400",
  "In progress": "bg-amber-400",
};

const ProjectCard = ({ project, onDelete }) => {
  const techList = project.techStack
    ? project.techStack
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean)
    : [];

  const visibleTags = techList.slice(0, 4);
  const extraCount = techList.length - visibleTags.length;

  const dotColor = STATUS_DOT[project.status] || "bg-gray-400";

  return (
    <div className="w-70 bg-white border border-gray-300 rounded-2xl p-4 flex flex-col gap-2.5 hover:border-gray-400 transition-all duration-200 font-poppins">
      {/* Top row: icon + name + delete */}
      <div className="flex items-start gap-2">
        <div className="w-8 h-8 rounded-lg bg-[#002745] text-white flex items-center justify-center shrink-0">
          <span className="text-xs font-medium">
            {project.projectName?.charAt(0).toUpperCase()}
          </span>
        </div>

        <p className="flex-1 text-sm font-medium text-gray-800 truncate pt-1">
          {project.projectName}
        </p>

        <button
          onClick={() => onDelete(project?.id)}
          className="w-7 h-7 flex items-center justify-center rounded-lg text-gray-400 hover:bg-red-50 hover:text-red-500 transition shrink-0"
          aria-label="Delete project"
        >
          <Trash2 size={13} />
        </button>
      </div>

      {/* Description */}
      {project.projectDescription && (
        <p className="text-[11px] text-gray-400 leading-relaxed line-clamp-2">
          {project.projectDescription}
        </p>
      )}

      {/* Tech tags */}
      {techList.length > 0 && (
        <div className="flex flex-wrap gap-1">
          {visibleTags.map((tech) => (
            <span
              key={tech}
              className="text-[10px] px-2 py-0.5 rounded-full border border-gray-200 text-gray-400"
            >
              {tech}
            </span>
          ))}
          {extraCount > 0 && (
            <span className="text-[10px] px-2 py-0.5 rounded-full border border-gray-200 text-gray-400">
              +{extraCount}
            </span>
          )}
        </div>
      )}

      {/* Footer: status + open */}
      <div className="flex items-center justify-between pt-2 border-t border-gray-100">
        <span className="flex items-center gap-1.5">
          <span className={`w-1.5 h-1.5 rounded-full ${dotColor}`} />
          <span className="text-[11px] text-gray-400">
            {project.status || "Active"}
          </span>
        </span>

        <Link
          to={`/project-detail/${project.id}`}
          className="inline-flex items-center gap-1 text-[11px] font-medium px-2.5 py-1 rounded-md bg-[#002745] text-white hover:bg-blue-700 transition"
        >
          Open <ArrowRight size={11} />
        </Link>
      </div>
    </div>
  );
};

export default ProjectCard;
