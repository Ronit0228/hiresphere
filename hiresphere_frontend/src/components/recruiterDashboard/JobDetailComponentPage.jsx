// import React from 'react'
import {
  FaMapMarkerAlt,
  FaBriefcase,
  FaMoneyBillWave,
  FaCalendarAlt,
  FaClock,
  FaExternalLinkAlt,
  FaGlobe,
  FaTag,
} from "react-icons/fa";
import { useState } from "react";
import ApplyJobModal from "../jobspage/ApplyJobModal";
import api from "../../api/api";

const formatSalary = (min, max, currency) => {
  if (!min && !max) return "Not disclosed";
  const fmt = (n) => `${currency || ""} ${n?.toLocaleString()}`;
  if (min && max) return `${fmt(min)} - ${fmt(max)}`;
  return fmt(min || max);
};

const formatDate = (date) => {
  if (!date) return "—";
  return new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
};

const JobDetailComponentPage = ({ job }) => {
  const [showApplyModal, setShowApplyModal] = useState(false);

  const handleApplySubmit = async (data) => {
    try {
      await api.post("/api/application/apply-application", data);
    } catch (error) {
      console.error(error);
      throw error;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 font-poppins">
      {/* Hero */}
      <div className="bg-[#002745] px-6 pb-16 pt-10">
        <div className="max-w-4xl mx-auto flex items-end gap-5 flex-wrap">
          <div className="w-22 h-22 rounded-full bg-emerald-700 text-emerald-100 text-4xl font-medium flex items-center justify-center border-2 border-white/15 shrink-0 ">
            {job.companyLogo}
          </div>

          <div className="flex-1 min-w-50">
            <h1 className="text-2xl font-semibold text-white">
              {job?.jobTitle}
            </h1>
            <p className="text-white/60 text-sm mt-1">{job?.companyName}</p>

            <div className="flex gap-4 flex-wrap mt-2.5">
              {job?.location && (
                <span className="flex items-center gap-1.5 text-white/50 text-xs">
                  <FaMapMarkerAlt size={11} /> {job.location}
                </span>
              )}
              {job?.jobType && (
                <span className="flex items-center gap-1.5 text-white/50 text-xs">
                  <FaBriefcase size={11} /> {job.jobType}
                </span>
              )}
              {job?.postedAt && (
                <span className="flex items-center gap-1.5 text-white/50 text-xs">
                  <FaClock size={11} /> Posted {formatDate(job.postedAt)}
                </span>
              )}
            </div>

            <div className="flex gap-2 flex-wrap mt-3">
              <span
                className={`inline-flex items-center gap-1.5 text-xs px-3 py-1 rounded-full ${
                  job?.active
                    ? "bg-emerald-900 text-emerald-300"
                    : "bg-white/8 text-white/50 border border-white/15"
                }`}
              >
                {job?.active ? "Actively hiring" : "Closed"}
              </span>
              {job?.category && (
                <span className="inline-flex items-center gap-1.5 bg-white/8 text-white/65 text-xs px-3 py-1 rounded-full border border-white/15">
                  <FaTag size={10} /> {job.category}
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-5xl mx-auto px-6 -mt-7 pb-12">
        {/* Description */}
        {job?.jobDescription && (
          <div className="bg-white border border-gray-100 rounded-2xl p-6 mb-4">
            <p className="text-[11px] uppercase tracking-widest text-gray-400 mb-3">
              Job Description
            </p>
            <p className="text-sm text-gray-500 leading-relaxed whitespace-pre-line">
              {job.jobDescription}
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
                label: "Openings",
                value: job?.jobOpening ?? "—",
                icon: <FaBriefcase size={11} />,
              },
              {
                label: "Salary",
                value: formatSalary(
                  job?.minSalary,
                  job?.maxSalary,
                  job?.salaryCurrency,
                ),
                icon: <FaMoneyBillWave size={11} />,
              },
              {
                label: "Location",
                value: job?.location || "—",
                icon: <FaMapMarkerAlt size={11} />,
              },
              {
                label: "Deadline",
                value: formatDate(job?.deadLine),
                icon: <FaCalendarAlt size={11} />,
                success: job?.active,
              },
            ].map(({ label, value, icon, success }) => (
              <div key={label} className="bg-gray-50 rounded-xl p-3.5">
                <p className="text-[11px] text-gray-400 flex items-center gap-1 mb-1">
                  {icon} {label}
                </p>
                <p
                  className={`text-sm font-medium ${
                    success ? "text-emerald-600" : "text-gray-700"
                  }`}
                >
                  {value}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Tags */}
        {job?.tags && (
          <div className="bg-white border border-gray-100 rounded-2xl p-6 mb-4">
            <p className="text-[11px] uppercase tracking-widest text-gray-400 mb-4">
              Tags
            </p>
            <div className="flex gap-2 flex-wrap">
              {job.tags.split(",").map((tag, i) => (
                <span
                  key={i}
                  className="text-xs px-3 py-1 rounded-full bg-gray-50 text-gray-500 border border-gray-200"
                >
                  {tag.trim()}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Company / Apply */}
        <div className="bg-white border border-gray-100 rounded-2xl p-6">
          <p className="text-[11px] uppercase tracking-widest text-gray-400 mb-4">
            Company
          </p>
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-gray-100 flex items-center justify-center overflow-hidden shrink-0">
                {job.companyLogo}
              </div>
              <div>
                <p className="text-sm font-medium text-gray-700">
                  {job?.companyName}
                </p>
                {job?.companyWebsite && (
                  <a
                    href={job.companyWebsite}
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs text-gray-400 hover:text-gray-700 inline-flex items-center gap-1 mt-0.5"
                  >
                    <FaGlobe size={10} /> Visit website
                  </a>
                )}
              </div>
            </div>

            <button
              disabled={!job?.active}
              onClick={() => setShowApplyModal(true)}
              className={`inline-flex items-center gap-2 text-sm px-6 py-2.5 rounded-full transition ${
                job?.active
                  ? "bg-[#002745] text-white hover:bg-blue-700"
                  : "bg-gray-100 text-gray-400 cursor-not-allowed"
              }`}
            >
              {job?.active ? "Apply Now" : "Position Closed"}
              <FaExternalLinkAlt size={12} />
            </button>
          </div>
        </div>
      </div>
      <ApplyJobModal
        job={job}
        isOpen={showApplyModal}
        onClose={() => setShowApplyModal(false)}
        onSubmit={handleApplySubmit}
      />
    </div>
  );
};

export default JobDetailComponentPage;
