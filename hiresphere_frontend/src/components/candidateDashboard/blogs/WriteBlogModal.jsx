import { useState } from "react";
import { X, ChevronDown } from "lucide-react";

const CATEGORIES = [
  "Career Tips",
  "Tech",
  "Interview Prep",
  "Resume & Portfolio",
  "Job Search",
  "Workplace",
  "Other",
];

const WriteBlogModal = ({ onClose, onSubmit }) => {
  const [blogData, setBlogData] = useState({
    title: "",
    excerpt: "",
    content: "",
    category: "",
    tags: "",
    metaTitle: "",
    metaDescription: "",
  });

  const [tagInput, setTagInput] = useState("");
  const [tagList, setTagList] = useState([]);
  const [showMeta, setShowMeta] = useState(false);
  const [activeTab, setActiveTab] = useState("write"); // "write" | "preview"

  const handleChange = (e) => {
    const { name, value } = e.target;
    setBlogData((prev) => ({ ...prev, [name]: value }));
  };

  const addTag = (tag) => {
    const trimmed = tag.trim().toLowerCase().replace(/\s+/g, "-");
    if (trimmed && !tagList.includes(trimmed)) {
      setTagList((prev) => [...prev, trimmed]);
    }
    setTagInput("");
  };

  const removeTag = (tag) =>
    setTagList((prev) => prev.filter((t) => t !== tag));

  const handleTagKeyDown = (e) => {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      addTag(tagInput);
    }
  };

  // Auto-generate slug from title
  const generateSlug = (title) =>
    title
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9\s-]/g, "")
      .replace(/\s+/g, "-");

  const handleSubmit = () => {
    if (!blogData.title || !blogData.content) return;

    onSubmit({
      ...blogData,
      slug: generateSlug(blogData.title),
      tags: tagList.join(","),
      metaTitle: blogData.metaTitle || blogData.title,
      metaDescription: blogData.metaDescription || blogData.excerpt,
    });
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 font-poppins">
      <div className="bg-white w-full max-w-2xl rounded-3xl shadow-2xl flex flex-col max-h-[92vh]">
        {/* ── Header ─────────────────────────────── */}
        <div className="flex items-center justify-between px-7 pt-6 pb-4 border-b border-gray-100">
          <div>
            <h2 className="text-lg font-semibold text-[#002745]">
              Write a Blog
            </h2>
            <p className="text-xs text-gray-400 mt-0.5">
              Share your knowledge with the community
            </p>
          </div>

          <div className="flex items-center gap-3">
            {/* Write / Preview tabs */}
            <div className="flex bg-gray-100 rounded-lg p-0.5 text-xs">
              {["write", "preview"].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-3 py-1.5 rounded-md capitalize transition ${
                    activeTab === tab
                      ? "bg-white text-[#002745] font-medium shadow-sm"
                      : "text-gray-400"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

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
          {activeTab === "write" ? (
            <>
              {/* Title */}
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1.5">
                  Title <span className="text-red-400">*</span>
                </label>
                <input
                  type="text"
                  name="title"
                  value={blogData.title}
                  onChange={handleChange}
                  placeholder="e.g. How I built a job portal with Spring Boot"
                  className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-[#002745] transition"
                />
                {/* Slug preview */}
                {blogData.title && (
                  <p className="text-[11px] text-gray-400 mt-1.5 ml-1">
                    Slug:{" "}
                    <span className="text-gray-500 font-medium">
                      {generateSlug(blogData.title)}
                    </span>
                  </p>
                )}
              </div>

              {/* Excerpt */}
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1.5">
                  Excerpt{" "}
                  <span className="text-gray-400 font-normal">
                    (short preview shown on cards)
                  </span>
                </label>
                <textarea
                  rows={2}
                  name="excerpt"
                  value={blogData.excerpt}
                  onChange={handleChange}
                  placeholder="A brief summary of what this blog is about..."
                  className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-[#002745] transition resize-none"
                />
              </div>

              {/* Content */}
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1.5">
                  Content <span className="text-red-400">*</span>
                </label>
                <textarea
                  rows={10}
                  name="content"
                  value={blogData.content}
                  onChange={handleChange}
                  placeholder="Write your blog content here... (Markdown supported)"
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-[#002745] transition resize-none font-mono leading-relaxed"
                />
              </div>

              {/* Category + Tags row */}
              <div className="grid grid-cols-2 gap-4">
                {/* Category */}
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1.5">
                    Category
                  </label>
                  <select
                    name="category"
                    value={blogData.category}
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
              {tagList.length > 0 && (
                <div className="flex flex-wrap gap-2 -mt-2">
                  {tagList.map((tag) => (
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
                  ))}
                </div>
              )}

              {/* SEO section — collapsible */}
              <div className="border border-gray-100 rounded-2xl overflow-hidden">
                <button
                  type="button"
                  onClick={() => setShowMeta((p) => !p)}
                  className="w-full flex items-center justify-between px-4 py-3 text-sm text-gray-500 hover:bg-gray-50 transition"
                >
                  <span className="font-medium text-gray-600">SEO / Meta</span>
                  <ChevronDown
                    size={15}
                    className={`transition-transform ${showMeta ? "rotate-180" : ""}`}
                  />
                </button>

                {showMeta && (
                  <div className="px-4 pb-4 flex flex-col gap-4 border-t border-gray-100 pt-4">
                    <div>
                      <label className="block text-xs font-medium text-gray-600 mb-1.5">
                        Meta title
                      </label>
                      <input
                        type="text"
                        name="metaTitle"
                        value={blogData.metaTitle}
                        onChange={handleChange}
                        placeholder="Defaults to blog title if left empty"
                        className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-[#002745] transition"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-600 mb-1.5">
                        Meta description
                      </label>
                      <textarea
                        rows={2}
                        name="metaDescription"
                        value={blogData.metaDescription}
                        onChange={handleChange}
                        placeholder="Defaults to excerpt if left empty"
                        className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-[#002745] transition resize-none"
                      />
                    </div>
                  </div>
                )}
              </div>
            </>
          ) : (
            /* ── Preview tab ───────────────────── */
            <div className="min-h-75">
              {blogData.title ? (
                <div className="flex flex-col gap-4">
                  {/* Category */}
                  {blogData.category && (
                    <span className="text-xs text-blue-600 font-medium uppercase tracking-widest">
                      {blogData.category}
                    </span>
                  )}

                  {/* Title */}
                  <h1 className="text-2xl font-bold text-[#002745] leading-snug">
                    {blogData.title}
                  </h1>

                  {/* Slug */}
                  <p className="text-xs text-gray-400">
                    /blogs/
                    <span className="font-medium">
                      {generateSlug(blogData.title)}
                    </span>
                  </p>

                  {/* Excerpt */}
                  {blogData.excerpt && (
                    <p className="text-sm text-gray-500 leading-relaxed border-l-2 border-[#002745] pl-4">
                      {blogData.excerpt}
                    </p>
                  )}

                  {/* Tags */}
                  {tagList.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {tagList.map((tag) => (
                        <span
                          key={tag}
                          className="text-xs text-gray-400 bg-gray-100 px-2.5 py-0.5 rounded-full"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                  )}

                  <hr className="border-gray-100" />

                  {/* Content */}
                  <pre className="text-sm text-gray-600 leading-relaxed whitespace-pre-wrap font-poppins">
                    {blogData.content || (
                      <span className="text-gray-300 italic">
                        No content written yet...
                      </span>
                    )}
                  </pre>
                </div>
              ) : (
                <div className="flex items-center justify-center h-75 text-gray-300 text-sm">
                  Start writing to see a preview
                </div>
              )}
            </div>
          )}
        </div>

        {/* ── Footer ─────────────────────────────── */}
        <div className="flex items-center justify-between px-7 py-4 border-t border-gray-100">
          <p className="text-xs text-gray-400">
            {blogData.content.length > 0 &&
              `${blogData.content.length} characters`}
          </p>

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
              disabled={!blogData.title || !blogData.content}
              className="px-6 py-2 rounded-full bg-[#002745] text-white text-sm font-medium hover:bg-blue-700 transition disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Publish Blog
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WriteBlogModal;
