import {
  FaGithub,
  FaLinkedin,
  FaMapMarkerAlt,
  FaBuilding,
  FaEnvelope,
  FaShieldAlt,
  FaExternalLinkAlt,
} from "react-icons/fa";
import ProjectCard from "./ProjectCardCandidatePage";
import BlogCardForPage from "../blogpage/BlogCardForPage";

const CandidateComponentProfile = ({ candidate }) => {
  return (
    <div className="min-h-screen bg-gray-50 font-poppins">
      {/* Hero */}
      <div className="bg-[#002745] px-6 pb-16 pt-10">
        <div className="max-w-4xl mx-auto flex items-end gap-5 flex-wrap">
          <div className="w-22 h-22 rounded-full bg-emerald-700 text-emerald-100 text-4xl font-medium flex items-center justify-center border-2 border-white/15 shrink-0 ">
            {candidate.profileAvatar}
          </div>

          <div className="flex-1 min-w-50">
            <h1 className="text-2xl font-semibold text-white">
              {candidate?.fullName}
            </h1>
            <p className="text-white/60 text-sm mt-1">
              {candidate?.occupationRole || "Open to work"}
            </p>

            <div className="flex gap-4 flex-wrap mt-2.5">
              {candidate?.currentCompany && (
                <span className="flex items-center gap-1.5 text-white/50 text-xs">
                  <FaBuilding size={11} /> {candidate.currentCompany}
                </span>
              )}
              {(candidate?.city || candidate?.country) && (
                <span className="flex items-center gap-1.5 text-white/50 text-xs">
                  <FaMapMarkerAlt size={11} />
                  {[candidate.city, candidate.country]
                    .filter(Boolean)
                    .join(", ")}
                </span>
              )}
              {candidate?.email && (
                <span className="flex items-center gap-1.5 text-white/50 text-xs">
                  <FaEnvelope size={11} /> {candidate.email}
                </span>
              )}
            </div>

            <div className="flex gap-2 flex-wrap mt-3">
              {candidate?.verified && (
                <span className="inline-flex items-center gap-1.5 bg-emerald-900 text-emerald-300 text-xs px-3 py-1 rounded-full">
                  <FaShieldAlt size={10} /> Verified
                </span>
              )}
              <span className="inline-flex items-center gap-1.5 bg-white/8 text-white/65 text-xs px-3 py-1 rounded-full border border-white/15">
                Open to work
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-5xl mx-auto px-6 -mt-7 pb-12">
        {/* About */}
        {candidate?.aboutUser && (
          <div className="bg-white border border-gray-100 rounded-2xl p-6 mb-4">
            <p className="text-[11px] uppercase tracking-widest text-gray-400 mb-3">
              About
            </p>
            <p className="text-sm text-gray-500 leading-relaxed">
              {candidate.aboutUser}
            </p>
          </div>
        )}

        {/* Details */}
        <div className="bg-white border border-gray-100 rounded-2xl p-6 mb-4">
          <p className="text-[11px] uppercase tracking-widest text-gray-400 mb-4">
            Details
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              {
                label: "Email",
                value: candidate?.email,
                icon: <FaEnvelope size={11} />,
              },
              {
                label: "Company",
                value: candidate?.currentCompany || "—",
                icon: <FaBuilding size={11} />,
              },
              {
                label: "Location",
                value:
                  [candidate?.city, candidate?.country]
                    .filter(Boolean)
                    .join(", ") || "—",
                icon: <FaMapMarkerAlt size={11} />,
              },
              {
                label: "Account",
                value: candidate?.verified ? "Verified" : "Unverified",
                icon: <FaShieldAlt size={11} />,
                success: candidate?.verified,
              },
            ].map(({ label, value, icon, success }) => (
              <div key={label} className="bg-gray-50 rounded-xl p-3.5">
                <p className="text-[11px] text-gray-400 flex items-center gap-1 mb-1">
                  {icon} {label}
                </p>
                <p
                  className={`text-sm font-medium ${success ? "text-emerald-600" : "text-gray-700"}`}
                >
                  {value}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Links */}
        {(candidate?.githubUrl ||
          candidate?.linkedinUrl ||
          candidate?.resumePath ||
          candidate?.websiteOrPortfolioUrl
        ) && (
          <div className="bg-white border border-gray-100 rounded-2xl p-6 mb-4">
            <p className="text-[11px] uppercase tracking-widest text-gray-400 mb-4">
              Links
            </p>
            <div className="flex gap-3 flex-wrap">
              {candidate.githubUrl && (
                <a
                  href={candidate.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-sm px-4 py-2 rounded-full border border-gray-200 text-gray-500 hover:border-gray-400 hover:text-gray-800 transition"
                >
                  <FaGithub size={14} /> GitHub
                </a>
              )}
              {candidate.linkedinUrl && (
                <a
                  href={candidate.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-sm px-4 py-2 rounded-full border border-gray-200 text-gray-500 hover:border-gray-400 hover:text-gray-800 transition"
                >
                  <FaLinkedin size={14} /> LinkedIn
                </a>
              )}
              {candidate.resumePath && (
                <a
                  href={candidate.resumePath}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-sm px-4 py-2 rounded-full bg-[#002745] text-white hover:bg-blue-700 transition"
                >
                  View resume
                </a>
              )}
              {candidate.websiteOrPortfolioUrl && (
                <a
                  href={candidate.websiteOrPortfolioUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-sm px-4 py-2 rounded-full bg-[#002745] text-white hover:bg-blue-700 transition"
                >
                  View Portfolio
                </a>
              )}
            </div>
          </div>
        )}

        {/* Projects */}
        <div className="bg-white border border-gray-100 rounded-2xl p-6">
          <p className="text-[11px] uppercase tracking-widest text-gray-400 mb-4">
            Projects
            {candidate?.allProjects?.length > 0 && (
              <span className="ml-2 text-[10px] bg-gray-100 text-gray-500 px-2 py-0.5 rounded-full normal-case tracking-normal">
                {candidate.allProjects.length}
              </span>
            )}
          </p>

          {candidate?.allProjects?.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {candidate.allProjects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          ) : (
            <div className="text-center py-10 text-gray-400">
              <FaExternalLinkAlt
                size={24}
                className="mx-auto mb-3 opacity-30"
              />
              <p className="text-sm">No projects added yet</p>
            </div>
          )}
        </div>

        {/* Blogs */}
        <div className="bg-white border border-gray-100 rounded-2xl p-6 mt-5">
          <p className="text-[11px] uppercase tracking-widest text-gray-400 mb-4">
            Blogs
            {candidate?.allBlogs?.length > 0 && (
              <span className="ml-2 text-[10px] bg-gray-100 text-gray-500 px-2 py-0.5 rounded-full normal-case tracking-normal">
                {candidate.allBlogs.length}
              </span>
            )}
          </p>

          {candidate?.allBlogs?.length > 0 ? (
            <div className="flex flex-wrap gap-5">
              {candidate.allBlogs.map((blog) => (
                <BlogCardForPage key={blog.id} blog={blog} />
              ))}
            </div>
          ) : (
            <div className="text-center py-10 text-gray-400">
              <FaExternalLinkAlt
                size={24}
                className="mx-auto mb-3 opacity-30"
              />
              <p className="text-sm">No Blogs written yet</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CandidateComponentProfile;
