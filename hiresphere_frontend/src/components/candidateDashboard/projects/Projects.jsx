import { useEffect, useState } from "react";
import { FolderGit2, Search } from "lucide-react";
import api from "../../../api/api";
import toast from "react-hot-toast";
import ProjectCard from "./ProjectCard";
import AddProjectModal from "./AddProjectModal";

const Projects = () => {
  const [allProjects, setAllProjects] = useState([]);
  const [filterProjects, setFilterProjects] = useState([]);
  const [keyword, setkeyword] = useState("");
  const [showModal, setShowModal] = useState(false);

  const handleAddProject = async (projectData) => {
    try {
      const response = await api.post("/api/projects/save", projectData);

      setAllProjects((prev) => [...prev, response.data]);
      setFilterProjects((prev) => [...prev, response.data]);

      toast.success("Project Saved");

      setShowModal(false);
    } catch (error) {
      console.log(error);
      toast.error(error.message || "Project not saved");
    }
  };

  useEffect(() => {
    const handleFetchAllProjects = async () => {
      try {
        const response = await api.get("/api/projects/all-own-projects");

        setAllProjects(response.data);
        setFilterProjects(response.data);

      } catch (error) {
        console.error(error);
      }
    };

    handleFetchAllProjects();
  }, []);

  console.log(allProjects.length);
  console.log(filterProjects.length);
  
  const handleDelete = async (id) => {
    try {
      await api.delete(`/api/projects/delete/${id}`);
      setFilterProjects((prev) => prev.filter((project) => project.id !== id));
      setAllProjects((prev) => prev.filter((project) => project.id !== id));
      toast.success("Project deleted");
    } catch (error) {
      console.log(error?.response?.message);
      toast.error(error?.response?.message);
    }
  };

  const handleSearch = async () => {
    try {
      if (!keyword.trim()) {
        setFilterProjects(allProjects);
        return;
      }

      const response = await api.get(
        "/api/projects/search/authenticated-user",
        {
          params: { keyword },
        },
      );

      setFilterProjects(response.data);
    } catch (error) {
      console.log(error);
      toast.error("Failed to search projects");
    }
  };

  useEffect(() => {
    const timeout = setTimeout(() => {
      handleSearch();
    }, 300);

    return () => clearTimeout(timeout);
  }, [keyword, allProjects]);

  return (
    <div>
      <div className="lg:flex justify-between items-center font-poppins">
        <div className="flex gap-2 items-center">
          <FolderGit2 size={22} />
          <h1 className="text-[1rem] font-medium">Projects</h1>
        </div>

        <div className="sm:flex gap-5 justify-between items-center">
          <div className="mt-5 lg:mt-0 flex items-center bg-white rounded-full shadow-md overflow-hidden border border-gray-200">
            <div className="px-4 text-gray-400">
              <Search size={20} />
            </div>

            <input
              type="text"
              onChange={(e) => setkeyword(e.target.value)}
              placeholder="Search your projects..."
              className="flex-1 py-2 outline-none text-sm"
            />
          </div>

          <button
            onClick={() => setShowModal(true)}
            className="mt-5 sm:mt-0 bg-[#002745] text-white px-5 py-2 rounded-full cursor-pointer hover:bg-blue-500 font-bold text-[0.9rem] transition-all duration-300"
          >
            Add Project
          </button>
        </div>
      </div>

      <div className="py-5">
        {filterProjects.length > 0 ? (
          <div className="flex flex-wrap gap-4 items-center">
            {filterProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onDelete={handleDelete}
              />
            ))}
          </div>
        ) : (
          <div className="font-poppins text-3xl mt-5">No Projects Found</div>
        )}
      </div>

      {showModal && (
        <AddProjectModal
          onClose={() => setShowModal(false)}
          onSubmit={handleAddProject}
        />
      )}

    </div>
  );
};

export default Projects;
