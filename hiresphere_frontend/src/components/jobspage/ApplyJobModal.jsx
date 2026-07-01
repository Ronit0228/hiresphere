import { useState } from "react";
import toast from "react-hot-toast";
import { FaTimes, FaPaperPlane } from "react-icons/fa";

const ApplyJobModal = ({ job, isOpen, onClose, onSubmit }) => {
  const [coverLetter, setCoverLetter] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  if (!isOpen) return null;

  const handleSubmit = async () => {
    setError("");
    setSubmitting(true);
    try {
      await onSubmit({ 
        jobId: job?.id, 
        coverLetter 
      });
      toast.success("Job applied");
      setCoverLetter("");
      onClose();
    } catch (err) {
      setError(err?.message || "Failed to submit application. Try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl w-full max-w-lg p-6 relative font-poppins"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-gray-300 hover:text-gray-600 transition"
        >
          <FaTimes size={16} />
        </button>

        <p className="text-[11px] uppercase tracking-widest text-gray-400 mb-1">
          Apply for
        </p>
        <h2 className="text-lg font-semibold text-gray-800 mb-0.5">
          {job?.jobTitle}
        </h2>
        <p className="text-sm text-gray-400 mb-5">{job?.companyName}</p>

        <label className="text-[11px] uppercase tracking-widest text-gray-400 mb-2 block">
          Cover Letter
        </label>
        <textarea
          value={coverLetter}
          onChange={(e) => setCoverLetter(e.target.value)}
          rows={6}
          placeholder="Tell the recruiter why you're a good fit for this role..."
          className="w-full bg-gray-50 border border-gray-100 rounded-xl p-3.5 text-sm text-gray-700 placeholder:text-gray-300 outline-none focus:border-gray-300 resize-none"
        />

        {error && (
          <p className="text-xs text-red-500 mt-2">{error}</p>
        )}

        <div className="flex gap-3 mt-5">
          <button
            onClick={onClose}
            disabled={submitting}
            className="flex-1 py-2.5 rounded-full text-sm font-medium border border-gray-200 text-gray-500 hover:bg-gray-50 transition disabled:opacity-50"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            disabled={submitting}
            className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 rounded-full text-sm font-medium bg-[#002745] text-white hover:bg-blue-700 transition disabled:opacity-60"
          >
            {submitting ? "Submitting..." : "Submit Application"}
            <FaPaperPlane size={11} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ApplyJobModal;