import { Calendar, Clock, Tag } from "lucide-react";

// ── helpers ──────────────────────────────────────────────────

const getInitials = (name = "") =>
  name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

const formatDate = (dateStr) => {
  if (!dateStr) return "";
  return new Date(dateStr).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

const readingTime = (content = "") => {
  const words = content.trim().split(/\s+/).length;
  return Math.max(1, Math.round(words / 200));
};

const BlogDetail = ({ blog }) => {

  const tagList = blog?.tags
    ? blog.tags
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean)
    : [];

  if (!blog) return null;

  return (
    <div className="min-h-screen bg-gray-50 font-poppins">
      {/* ── Hero ───────────────────────────────────── */}
      <div className="bg-[#002745] px-6 pb-14 pt-8">
        <div className="max-w-4xl mx-auto">
          {/* Category */}
          {blog.category && (
            <p className="flex items-center gap-1.5 text-[11px] uppercase tracking-widest text-white/45 mb-3">
              <Tag size={11} /> {blog.category}
            </p>
          )}

          {/* Title */}
          <h1 className="text-2xl font-semibold text-white leading-snug mb-3">
            {blog.title}
          </h1>

          {/* Excerpt */}
          {blog.excerpt && (
            <p className="text-white/60 text-sm leading-relaxed mb-5 max-w-xl">
              {blog.excerpt}
            </p>
          )}

          {/* Author + meta */}
          <div className="flex items-center gap-3 flex-wrap">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-full bg-emerald-800 text-emerald-200 text-xs flex items-center justify-center font-medium">
                {getInitials(blog?.authorName)}
              </div>
              <span className="text-white/75 text-sm">
                {blog?.author?.fullName}
              </span>
            </div>
            <span className="text-white/20">·</span>
            <span className="flex items-center gap-1.5 text-white/45 text-xs">
              <Calendar size={11} /> {formatDate(blog?.createAt)}
            </span>
            <span className="text-white/20">·</span>
            <span className="flex items-center gap-1.5 text-white/45 text-xs">
              <Clock size={11} /> {readingTime(blog?.content)} min read
            </span>
          </div>

          {/* Tags */}
          {tagList.length > 0 && (
            <div className="flex gap-2 flex-wrap mt-4">
              {tagList.map((tag) => (
                <span
                  key={tag}
                  className="text-[11px] px-2.5 py-1 rounded-full bg-white/8 text-white/55 border border-white/12"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* ── Content ────────────────────────────────── */}
      <div className="max-w-5xl mx-auto px-6 -mt-5 pb-12">
        {/* Blog body */}
        <div className="bg-white border border-gray-300 rounded-2xl p-7 mb-4">
            <div>
                <h1 className="text-2xl font-semibold text-black leading-snug mb-3">
                    {blog.title}
                </h1>
            </div>
            <div
                className="prose prose-sm max-w-none text-gray-600 leading-relaxed
                    prose-headings:text-[#002745] prose-headings:font-medium
                    prose-a:text-blue-700 prose-code:bg-gray-100 prose-code:px-1.5
                    prose-code:py-0.5 prose-code:rounded prose-code:text-sm
                    prose-blockquote:border-l-2 prose-blockquote:border-[#002745]
                    prose-blockquote:text-gray-400 prose-blockquote:pl-4
                    prose-pre:bg-gray-50 prose-pre:rounded-xl"
                dangerouslySetInnerHTML={{ __html: blog.content }}
            />
        </div>
      </div>
    </div>
  );
};

export default BlogDetail;
