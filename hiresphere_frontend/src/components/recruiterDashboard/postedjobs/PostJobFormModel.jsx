// import React from 'react'

import { X } from "lucide-react";
import { useState } from "react";

const JOBTYPE = [
  { label: "Full Time", value: "FULL_TIME" },
  { label: "Part Time", value: "PART_TIME" },
  { label: "Remote", value: "REMOTE" },
  { label: "Contractor", value: "CONTRACTOR" },
  { label: "Internship", value: "INTERNSHIP" },
  { label: "Training", value: "TRAINING" },
];

const CATEGORIES = [
  "Software Engineering",
  "Information Technology",
  "Data Science",
  "Artificial Intelligence",
  "Cyber Security",
  "Finance",
  "Accounting",
  "Marketing",
  "Sales",
  "Human Resources",
  "Operations",
  "Healthcare",
  "Education",
  "Legal",
  "Customer Support",
  "Product Management",
  "Project Management",
  "Design",
  "Manufacturing",
  "Construction"
];


const PostJobFormModel = ({onClose, onSubmit}) => {

  const[jobData, setJobData] = useState({
    jobTitle: "",
    jobDescription: "",
    jobOpening: "",
    location: "",
    jobType: "",
    minSalary: "",
    maxSalary: "",
    salaryCurrency: "",
    deadLine: "",
    tags: "",
    category: "",
  });

  const [tagInput, setTagInput] = useState("");
  const [tagList, setTagList] = useState([]);

  const handleChange = (e) => {
    const {name, value} = e.target;
    setJobData((prev) => ({...prev, [name]: value}));
  };

  const addtag = (tag) => {
    const trimmed = tag.trim().toLowerCase().replace(/\s+/g, "-");
    if(trimmed && !tagList.includes(trimmed)) {
      setTagList((prev) => [...prev, trimmed]);
    }
    setTagInput("");
  }

  const removeTag = (tag) => {
    setTagList((prev) => prev.filter((t) => t != tag));
  }

  const handleTagKeyDown = (e) => {
    if(e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      addtag(tagInput);
    }
  }

  const handleSubmit = () => {
    if(!jobData.jobTitle || !jobData.jobDescription || !jobData.location) return;
    onSubmit({...jobData, tags: tagList.join(",")});
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 font-poppins">
      <div className="bg-white w-full max-w-2xl rounded-3xl shadow-2xl flex flex-col max-h-[92vh]">
        <div className="flex items-center justify-between px-7 pt-6 pb-4 border-b border-gray-100">
          {/* Heading */}
          <div>
            <h2 className="text-lg font-semibold text-[#002745]">
              Post a Job
            </h2>
            <p className="text-xs text-gray-400 mt-0.5">
              Find a perfect candidate foe this role.
            </p>
          </div>

          {/* Close Btn */}
          <div>
            <button
              onClick={onClose}
              className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 text-gray-400 hover:text-black transition"
            >
              <X size={17} />
            </button>
          </div>
        </div>

        {/* ── Scrollable body ────────────────────── */}
        <div className="overflow-y-auto px-7 py-5 flex flex-col gap-5">
          <div>
            {/* Title */}
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1.5">
                Title <span className="text-red-400">*</span>
              </label>
              <input
                type="text"
                name="jobTitle"
                value={jobData.jobTitle}
                onChange={handleChange}
                placeholder="e.g. Java Developer"
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-[#002745] transition"
              />
            </div>
          </div>

          {/* Content */}
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1.5">
              Content <span className="text-red-400">*</span>
            </label>
            <textarea
              rows={10}
              name="jobDescription"
              value={jobData.jobDescription}
              onChange={handleChange}
              placeholder="Write your blog content here... (Markdown supported)"
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-[#002745] transition resize-none font-mono leading-relaxed"
            />
          </div>

          {/* Job Location */}
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1.5">
              Job Location <span className="text-red-400">*</span>
            </label>
            <input
              type="text"
              name="location"
              value={jobData.location}
              onChange={handleChange}
              placeholder="e.g. Sec-62 Noida"
              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-[#002745] transition"
            />
          </div>

          {/* Job Type and Opening */}
          <div className="grid grid-cols-2 gap-4">
            {/* job type  */}
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1.5">
                Job Type <span className="text-red-400">*</span>
              </label>
              <select
                name="jobType"
                value={jobData.jobType}
                onChange={handleChange}
                className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm outline-none focus:border-[#002745] transition bg-white"
              >
                <option value="">Select Job Type</option>
                {JOBTYPE.map((type) => (
                  <option key={type.value} value={type.value}>
                    {type.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Openings */}
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1.5">
                Openings
              </label>
              <input
                type="Number"
                name="jobOpening"
                value={jobData.jobOpening}
                onChange={handleChange}
                placeholder="Number of Job Openings"
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-[#002745] transition"
              />
            </div>
          </div>

          {/* Category + Tags row */}
          <div className="grid grid-cols-2 gap-4">
            {/* Category */}
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1.5">
                Category <span className="text-red-400">*</span>
              </label>
              <select
                name="category"
                value={jobData.category}
                onChange={handleChange}
                className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm outline-none focus:border-[#002745] transition bg-white"
              >
                <option value="">Select category</option>
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            {/* Tags */}
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1.5">
                Tags
              </label>
              <input
                type="text"
                value={tagInput}
                onChange={(e) => setTagInput(e.target.value)}
                onKeyDown={handleTagKeyDown}
                placeholder="Type and press Enter"
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-[#002745] transition"
              />
            </div>
          </div>

          {/* Tag pills */}
          {tagList.length > 0 && 
            <div className="flex flex-wrap gap-2 -mt-2">
              {tagList.map((tag) => 
                <span
                  key={tag}
                  className="inline-flex items-center gap-1.5 text-xs bg-gray-100 text-gray-600 px-3 py-1 rounded-full"
                >
                  #{tag}
                  <button
                    type="button"
                    onClick={() => removeTag(tag)}
                    className="hover:text-red-500 transition"
                  >
                    <X size={10} />
                  </button>
                </span>
              )}
            </div>
          }

          {/* Min or max salary */}
          <div className="grid grid-cols-2 gap-4">
            {/* Min salary */}
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1.5">
                Minimum Salary
              </label>
              <input
                type="Number"
                name="minSalary"
                value={jobData.minSalary}
                onChange={handleChange}
                placeholder="Minimum Salary"
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-[#002745] transition"
              />
            </div>

            {/* Max salary */}
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1.5">
                Maximum Salary
              </label>
              <input
                type="Number"
                name="maxSalary"
                value={jobData.maxSalary}
                onChange={handleChange}
                placeholder="Maximum Salary"
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-[#002745] transition"
              />
            </div>
          </div>
          
          {/* salary currency and deadline */}
          <div className="grid grid-cols-2 gap-4">
            {/* salary currency */}
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1.5">
                Salary Currency
              </label>
              <input
                type="text"
                name="salaryCurrency"
                value={jobData.salaryCurrency}
                onChange={handleChange}
                placeholder="Salary Currency"
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-[#002745] transition"
              />
            </div>

            {/* deadline */}
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1.5">
                Apply Deadline
              </label>
              <input
                type="Date"
                name="deadLine"
                value={jobData.deadLine}
                onChange={handleChange}
                placeholder="Apply Deadline"
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-[#002745] transition"
              />
            </div>
          </div>
        </div>

        {/* ── Footer ─────────────────────────────── */}
        <div className="flex items-center justify-between px-7 py-4 border-t border-gray-100">
          <div className="flex gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2 rounded-full border border-gray-200 text-sm text-gray-500 hover:bg-gray-50 transition"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleSubmit}
              disabled={!jobData.jobTitle || !jobData.jobDescription}
              className="px-6 py-2 rounded-full bg-[#002745] text-white text-sm font-medium hover:bg-blue-700 transition disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Post Job
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PostJobFormModel