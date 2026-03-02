"use client";

type Blog = {
  id: string;
  title: string;
  content: string;
  coverImage?: string;
  authorName: string;
  createdAt: string;
};

export default function BlogCard({ blog }: { blog: Blog }) {
  return (
    <div className="bg-white rounded-xl shadow border overflow-hidden">
      <div className="px-4 py-3">
        <p className="font-semibold">{blog.title}</p>
        <p className="text-sm text-slate-500">{blog.authorName}</p>
      </div>
    </div>
  );
}