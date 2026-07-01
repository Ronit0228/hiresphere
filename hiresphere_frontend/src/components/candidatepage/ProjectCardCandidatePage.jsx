import { FaExternalLinkAlt, FaGithub } from "react-icons/fa";


const StatusDot = ({ status }) => {
    const color =
        status === "Active"
        ? "bg-emerald-500"
        : status === "Completed"
            ? "bg-blue-500"
            : "bg-gray-400";
    return <span className={`w-2 h-2 rounded-full inline-block ${color}`} />;
};

const ProjectCardCanidatePage = ({ project }) => {
  console.log(project.techStack);
  const techList = project.techStack
    ? project.techStack
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean)
    : [];

  
  
  return (
    <div className="bg-gray-50 border border-gray-100 rounded-2xl p-4 flex flex-col gap-3">
      {/* Header */}
      <div className="flex items-start gap-3">
        <div className="w-8 h-8 rounded-lg bg-[#002745] text-white flex items-center justify-center shrink-0">
          <FaExternalLinkAlt size={12} />
        </div>
        <p className="text-sm font-medium text-gray-800 leading-tight pt-1">
          {project.projectName}
        </p>
      </div>

      {/* Description */}
      <p className="text-xs text-gray-500 leading-relaxed line-clamp-2">
        {project.projectDescription}
      </p>

      {/* Tech tags */}
      {techList.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {techList.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="text-[11px] px-2 py-0.5 rounded-full border border-gray-200 text-gray-400"
            >
              {tech}
            </span>
          ))}
          {techList.length > 4 && (
            <span className="text-[11px] text-gray-400">
              +{techList.length - 4}
            </span>
          )}
        </div>
      )}

      {/* Footer */}
      <div className="flex items-center justify-between mt-auto pt-1">
        <span className="flex items-center gap-1.5">
          <StatusDot status={project.status} />
          <span className="text-[11px] text-gray-400">
            {project.status || "Active"}
          </span>
        </span>
        <div className="flex gap-3">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="text-[11px] text-gray-400 hover:text-gray-700 flex items-center gap-1"
            >
              <FaGithub size={11} /> GitHub
            </a>
          )}
          {project.projectUrl && (
            <a
              href={project.projectUrl}
              target="_blank"
              rel="noreferrer"
              className="text-[11px] text-gray-400 hover:text-gray-700 flex items-center gap-1"
            >
              <FaExternalLinkAlt size={10} /> Visit
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProjectCardCanidatePage;
