"use client";

import { useForm } from "react-hook-form";
import { useState } from "react";
import { FileUploaderRegular } from "@uploadcare/react-uploader/next";

type FormData = {
    title: string;
    content: string;
};

export default function CreatePost() {
    const { register, handleSubmit, reset } = useForm<FormData>();

    const [loading, setLoading] = useState(false);
    const [imageUrl, setImageUrl] = useState<string | null>(null);
    const [uploading, setUploading] = useState(false);

    const onSubmit = async (data: FormData) => {
        if (uploading) {
            alert("Image is still uploading. Please wait.");
            return;
        }

        if (!imageUrl) {
            alert("Please upload an image before submitting.");
            return;
        }

        const payload = {
            title: data.title,
            content: data.content,
            imageUrl: imageUrl,
        };

        console.log("Submitting post:", payload);

        setLoading(true);

        try {
            const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/post/v1/create`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                credentials: "include",
                body: JSON.stringify(payload),
            });

            if (!res.ok) throw new Error("Failed");

            reset();
            setImageUrl(null);
            alert("Post created successfully");
        } catch (err) {
            console.error(err);
            alert("Error creating post");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-100 flex items-center justify-center">
            <div className="w-full max-w-xl bg-white rounded-xl shadow-md p-6">
                <h1 className="text-2xl font-semibold mb-6">Create Post</h1>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                    {imageUrl && (
                        <img
                            src={imageUrl}
                            className="w-full h-48 object-cover rounded-lg"
                        />
                    )}

                    <input
                        {...register("title", { required: true })}
                        placeholder="Post title"
                        className="w-full px-4 py-2 border rounded-lg"
                    />

                    <textarea
                        rows={5}
                        {...register("content", { required: true })}
                        placeholder="Write your post..."
                        className="w-full px-4 py-2 border rounded-lg resize-none"
                    />

                    <FileUploaderRegular
                        pubkey={process.env.NEXT_PUBLIC_UPLOADCARE_KEY!}
                        imgOnly
                        multiple={false}

                        onChange={(files: any) => {
                            if (!files?.allEntries?.length) return;

                            const file = files.allEntries[0];

                            if (file.status === "uploading") {
                                setUploading(true);
                            }

                            if (file.status === "success") {
                                setImageUrl(file.cdnUrl);
                                setUploading(false);
                                console.log("Upload completed:", file.cdnUrl);
                            }
                        }}
                    />
                    <button
                        disabled={uploading || loading}
                        className="w-full bg-blue-600 text-white py-2 rounded-lg disabled:opacity-50"
                    >
                        {uploading
                            ? "Uploading image..."
                            : loading
                                ? "Creating..."
                                : "Create Post"}
                    </button>
                </form>
            </div>
        </div>
    )
}