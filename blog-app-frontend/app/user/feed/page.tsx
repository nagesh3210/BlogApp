"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

/* ================= TYPES ================= */

type PostUserDTO = {
  id: string;
  userFullName: string;
  email: string;
  mobile: string;
  bio: string;
};

type Post = {
  id: string;
  title: string;
  content: string;
  imageUrl: string | null;
  createdAt: string;
  postUserDTO: PostUserDTO;
};

/* ================= AVATAR (TEMP) ================= */

const Avatar = ({ name }: { name: string }) => {
  const letter = name?.charAt(0)?.toUpperCase() || "U";

  return (
    <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-semibold">
      {letter}
    </div>
  );
};

const formatDate = (date: string) =>
  new Date(date).toLocaleString("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
  });

/* ================= FEED PAGE ================= */

export default function FeedPage() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/post/v1/getallpost`, {
      credentials: "include",
    })
      .then((res) => res.json())
      .then((data) => setPosts(data))
      .catch((err) => console.error("Fetch error:", err))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-500">Loading feed...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 py-8">
      <div className="max-w-2xl mx-auto space-y-6">
        {posts.map((post) => (
          <div
            key={post.id}
            className="bg-white rounded-xl shadow-sm border p-5"
          >
            {/* USER HEADER */}
            <div className="flex items-center gap-3 mb-4">
              <Avatar name={post.postUserDTO.userFullName} />
              <div>
                <p className="font-semibold text-gray-800">
                  {post.postUserDTO.userFullName}
                </p>
                <p className="text-xs text-gray-500">
                  {formatDate(post.createdAt)}
                </p>
              </div>
            </div>

            {/* TITLE */}
            <h2 className="text-lg font-bold text-gray-900 mb-2">
              {post.title}
            </h2>

            {/* CONTENT */}
            <p className="text-gray-700 mb-4 whitespace-pre-line">
              {post.content}
            </p>

            {/* IMAGE (ONLY IF EXISTS) */}
            {post.imageUrl && (
              <div className="relative w-full h-72 mb-4 rounded-lg overflow-hidden">
                <Image
                  src={`${post.imageUrl}-/quality/lightest/`}
                  alt="Post image"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 600px"
                  priority={false}
                  quality={100}

                />
                {/* <Image
                  src={`${post.imageUrl}-/quality/lightest/`}
                  alt="Post image"
                  width={1200}
                  height={800}
                  quality={100}
                /> */}
              </div>
            )}

            {/* ACTIONS */}
            <div className="flex justify-between text-sm text-gray-600 border-t pt-3">
              <button className="hover:text-blue-600">👍 Like</button>
              <button className="hover:text-blue-600">💬 Comment</button>
              <button className="hover:text-blue-600">🔗 Share</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}