"use client";

import { FileText, Eye, Pencil, PlusCircle } from "lucide-react";

export default function BlogDashboard() {
  return (
    <div className="min-h-screen bg-slate-50 px-10 py-8">

      {/* HEADER */}
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-semibold text-slate-900">Dashboard</h1>

        <button className="flex items-center gap-2 bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-800">
          <PlusCircle size={18} />
          New Blog
        </button>
      </div>

      {/* STATS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        <StatCard title="Total Blogs" value="12" icon={<FileText />} />
        <StatCard title="Published" value="8" icon={<Eye />} />
        <StatCard title="Drafts" value="4" icon={<Pencil />} />
        <StatCard title="Views" value="3.2K" icon={<Eye />} />
      </div>

      {/* RECENT BLOGS */}
      <div className="bg-white rounded-2xl shadow p-6">
        <h2 className="text-lg font-semibold mb-4">Recent Blogs</h2>

        <table className="w-full text-sm">
          <thead className="text-slate-500 border-b">
            <tr>
              <th className="text-left py-2">Title</th>
              <th className="text-left">Status</th>
              <th className="text-left">Date</th>
              <th className="text-right">Action</th>
            </tr>
          </thead>

          <tbody>
            <BlogRow title="Spring Boot Security" status="Published" date="Today" />
            <BlogRow title="Next.js App Router" status="Draft" date="Yesterday" />
            <BlogRow title="JWT Authentication" status="Published" date="2 days ago" />
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* COMPONENTS */

function StatCard({ title, value, icon }: any) {
  return (
    <div className="bg-white rounded-2xl shadow p-5 flex items-center justify-between">
      <div>
        <p className="text-sm text-slate-500">{title}</p>
        <p className="text-2xl font-semibold">{value}</p>
      </div>
      <div className="text-slate-400">{icon}</div>
    </div>
  );
}

function BlogRow({ title, status, date }: any) {
  return (
    <tr className="border-b last:border-0">
      <td className="py-3">{title}</td>
      <td>
        <span
          className={`px-2 py-1 rounded text-xs
            ${status === "Published"
              ? "bg-green-100 text-green-700"
              : "bg-yellow-100 text-yellow-700"
            }`}
        >
          {status}
        </span>
      </td>
      <td>{date}</td>
      <td className="text-right">
        <button className="text-indigo-600 hover:underline">Edit</button>
      </td>
    </tr>
  );
}