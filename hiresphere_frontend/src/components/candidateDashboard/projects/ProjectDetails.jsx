import {
  ExternalLink,
  Globe,
  Briefcase,
} from "lucide-react";
import { FaGithub } from "react-icons/fa";

const ProjectDetails = ({ project }) => {
  
  const techStackHandle = () => {
    const techStack = project.techStack.split(",") || [];

    return techStack.map((tech, index) => (
      <div
        key={index}
        className="px-3 py-1 border border-gray-300 rounded-full text-sm bg-gray-50"
      >
        {tech.trim()}
      </div>
    ));
  }

  return (
    <div className="min-h-screen bg-gray-50 font-poppins">
      {/* Hero */}
      <div className="bg-[#002745] px-6 pb-20 pt-10">
        <div className="max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-white/10 text-white/80 text-xs px-3 py-1.5 rounded-full border border-white/15 mb-4">
            <Briefcase size={12} />
            Full stack application
          </div>

          <h1 className="text-3xl font-semibold text-white mb-3 leading-snug">
            {project.projectName}
          </h1>
          <p className="text-white/65 text-sm leading-relaxed max-w-xl">
            {project.projectTagline || project.projectDescription}
          </p>

          <div className="flex gap-3 mt-6 flex-wrap">
            <a
              href={project.projectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-white text-[#002745] text-sm font-medium px-5 py-2.5 rounded-full hover:opacity-90 transition-opacity"
            >
              <ExternalLink size={15} /> Visit project
            </a>
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-white/10 text-white/85 text-sm px-5 py-2.5 rounded-full border border-white/20 hover:bg-white/15 transition-colors"
              >
                <FaGithub /> Source code
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-5xl mx-auto px-6 -mt-8 pb-12 relative">
        {/* Meta strip */}
        <div className="bg-white border border-gray-100 rounded-2xl px-6 py-5 flex gap-8 flex-wrap mb-5">
          {[
            { label: "Status", value: project.status || "Active", green: true },
            { label: "Type", value: project.type || "Web application" },
            { label: "Last updated", value: project.updatedAt || "2026" },
            { label: "Role", value: project.role || "Solo developer" },
          ].map(({ label, value, green }) => (
            <div key={label}>
              <p className="text-[10px] uppercase tracking-widest text-gray-400 mb-1">
                {label}
              </p>
              <p className="text-sm font-medium text-gray-800 flex items-center gap-1.5">
                {green && (
                  <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block" />
                )}
                {value}
              </p>
            </div>
          ))}
        </div>

        {/* Description */}
        <div className="bg-white border border-gray-100 rounded-2xl p-6 mb-4">
          <p className="text-[11px] uppercase tracking-widest text-gray-400 mb-4">
            About this project
          </p>
          <p className="text-gray-500 text-sm leading-8">
            {project.projectDescription}
          </p>
        </div>

        {/* Tech stack */}
        {project.techStack?.length > 0 && (
          <div className="bg-white border border-gray-100 rounded-2xl p-6 mb-4">
            <p className="text-[11px] uppercase tracking-widest text-gray-400 mb-4">
              Tech stack
            </p>
            <div className="flex flex-wrap gap-2">
              {techStackHandle()}
            </div>
          </div>
        )}

        {/* Links */}
        <div className="bg-white border border-gray-100 rounded-2xl p-6">
          <p className="text-[11px] uppercase tracking-widest text-gray-400 mb-4">
            Project links
          </p>
          <div className="flex flex-col gap-3">
            <a
              href={project.projectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between p-3.5 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-[#002745] text-white flex items-center justify-center">
                  <Globe size={16} />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-800">Live demo</p>
                  <p className="text-xs text-gray-400">{project.projectUrl}</p>
                </div>
              </div>
              <ExternalLink size={15} className="text-gray-400" />
            </a>

            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-3.5 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-[#002745] text-white flex items-center justify-center">
                    <FaGithub />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-800">
                      GitHub repository
                    </p>
                    <p className="text-xs text-gray-400">{project.githubUrl}</p>
                  </div>
                </div>
                <ExternalLink size={15} className="text-gray-400" />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetails;
