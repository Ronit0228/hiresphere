import { X, Plus } from "lucide-react";
import { useState } from "react";

const TECH_SUGGESTIONS = [
  "React",
  "Spring Boot",
  "PostgreSQL",
  "Redis",
  "Docker",
  "JWT",
  "OAuth2",
  "Tailwind CSS",
  "Vite",
  "MongoDB",
  "MySQL",
  "Node.js",
  "TypeScript",
  "Next.js",
  "Kubernetes",
];

const PROJECT_TYPES = [
  "Web application",
  "Mobile app",
  "API / Backend",
  "CLI tool",
  "Other",
];

const PROJECT_ROLES = [
  "Solo developer",
  "Team lead",
  "Frontend dev",
  "Backend dev",
  "Full stack dev",
];

const PROJECT_STATUSES = ["Active", "Completed", "Archived", "In progress"];

const AddProjectModal = ({ onClose, onSubmit }) => {
  const [projectData, setProjectData] = useState({
    projectName: "",
    projectTagline: "",
    projectDescription: "",
    projectUrl: "",
    githubUrl: "",
    techStack: [], // array in state, join to string before sending
    type: "Web application",
    role: "Solo developer",
    status: "Active",
  });

  const [techInput, setTechInput] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProjectData((prev) => ({ ...prev, [name]: value }));
  };

  const addTech = (tech) => {
    const trimmed = tech.trim();
    if (trimmed && !projectData.techStack.includes(trimmed)) {
      setProjectData((prev) => ({
        ...prev,
        techStack: [...prev.techStack, trimmed],
      }));
    }
    setTechInput("");
  };

  const removeTech = (tech) => {
    setProjectData((prev) => ({
      ...prev,
      techStack: prev.techStack.filter((t) => t !== tech),
    }));
  };

  const handleTechKeyDown = (e) => {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      addTech(techInput);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      ...projectData,
      techStack: projectData.techStack.join(","), // comma-separated for entity
    });
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50 p-4">
      <div className="bg-white w-full max-w-xl rounded-3xl shadow-xl flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="flex items-center justify-between px-8 pt-7 pb-4 border-b border-gray-100">
          <div>
            <h2 className="text-xl font-semibold text-[#002745]">
              Add Project
            </h2>
            <p className="text-sm text-gray-400 mt-0.5">
              Fill in your project details
            </p>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 text-gray-400 hover:text-black transition"
          >
            <X size={18} />
          </button>
        </div>

        {/* Scrollable body */}
        <div className="overflow-y-auto px-8 py-6 space-y-5">
          {/* Project Name */}
          <div>
            <label className="block mb-1.5 text-sm font-medium text-gray-700">
              Project name <span className="text-red-400">*</span>
            </label>
            <input
              type="text"
              name="projectName"
              value={projectData.projectName}
              onChange={handleChange}
              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-[#002745] transition"
              placeholder="e.g. HireSphere"
              required
            />
          </div>

          {/* Tagline */}
          <div>
            <label className="block mb-1.5 text-sm font-medium text-gray-700">
              Tagline
              <span className="text-gray-400 font-normal ml-1">
                (short one-liner)
              </span>
            </label>
            <input
              type="text"
              name="projectTagline"
              value={projectData.projectTagline}
              onChange={handleChange}
              maxLength={100}
              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-[#002745] transition"
              placeholder="e.g. A full-stack job portal with smart caching"
            />
          </div>

          {/* Description */}
          <div>
            <label className="block mb-1.5 text-sm font-medium text-gray-700">
              Description <span className="text-red-400">*</span>
            </label>
            <textarea
              rows={4}
              name="projectDescription"
              value={projectData.projectDescription}
              onChange={handleChange}
              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-[#002745] transition resize-none"
              placeholder="What does your project do? What problem does it solve?"
              required
            />
          </div>

          {/* Type / Role / Status row */}
          <div className="grid grid-cols-3 gap-3">
            {[
              { label: "Type", name: "type", options: PROJECT_TYPES },
              { label: "Role", name: "role", options: PROJECT_ROLES },
              { label: "Status", name: "status", options: PROJECT_STATUSES },
            ].map(({ label, name, options }) => (
              <div key={name}>
                <label className="block mb-1.5 text-sm font-medium text-gray-700">
                  {label}
                </label>
                <select
                  name={name}
                  value={projectData[name]}
                  onChange={handleChange}
                  className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm outline-none focus:border-[#002745] transition bg-white"
                >
                  {options.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
            ))}
          </div>

          {/* Live URL */}
          <div>
            <label className="block mb-1.5 text-sm font-medium text-gray-700">
              Live URL <span className="text-red-400">*</span>
            </label>
            <input
              type="url"
              name="projectUrl"
              value={projectData.projectUrl}
              onChange={handleChange}
              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-[#002745] transition"
              placeholder="https://hiresphere.app"
              required
            />
          </div>

          {/* GitHub URL */}
          <div>
            <label className="block mb-1.5 text-sm font-medium text-gray-700">
              GitHub URL
            </label>
            <input
              type="url"
              name="githubUrl"
              value={projectData.githubUrl}
              onChange={handleChange}
              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-[#002745] transition"
              placeholder="https://github.com/you/project"
            />
          </div>

          {/* Tech Stack */}
          <div>
            <label className="block mb-1.5 text-sm font-medium text-gray-700">
              Tech stack
            </label>

            {/* Selected tags */}
            {projectData.techStack.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-2">
                {projectData.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="inline-flex items-center gap-1.5 text-xs bg-[#002745]/8 text-[#002745] px-3 py-1 rounded-full border border-[#002745]/15"
                  >
                    {tech}
                    <button
                      type="button"
                      onClick={() => removeTech(tech)}
                      className="hover:text-red-500 transition"
                    >
                      <X size={11} />
                    </button>
                  </span>
                ))}
              </div>
            )}

            {/* Input */}
            <div className="flex gap-2">
              <input
                type="text"
                value={techInput}
                onChange={(e) => setTechInput(e.target.value)}
                onKeyDown={handleTechKeyDown}
                className="flex-1 border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-[#002745] transition"
                placeholder="Type and press Enter or comma"
              />
              <button
                type="button"
                onClick={() => addTech(techInput)}
                className="px-4 py-2 rounded-xl border border-gray-200 text-sm hover:border-[#002745] transition"
              >
                <Plus size={16} />
              </button>
            </div>

            {/* Quick suggestions */}
            <div className="flex flex-wrap gap-1.5 mt-2">
              {TECH_SUGGESTIONS.filter(
                (s) => !projectData.techStack.includes(s),
              ).map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => addTech(s)}
                  className="text-xs px-2.5 py-1 rounded-full border border-gray-200 text-gray-500 hover:border-[#002745] hover:text-[#002745] transition"
                >
                  + {s}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-end gap-3 px-8 py-5 border-t border-gray-100">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 rounded-full border border-gray-200 text-sm text-gray-600 hover:bg-gray-50 transition"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleSubmit}
            className="bg-[#002745] text-white px-6 py-2 rounded-full text-sm hover:bg-blue-600 transition"
          >
            Add Project
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddProjectModal;
