"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import EmojiPicker from "emoji-picker-react";
import { User, Mail, Phone, Camera, Smile } from "lucide-react";
import { Button } from "@/components/ui/button";

type ProfileForm = {
    userFullName: string;
    email: string;
    mobile: string;
    bio: string;
};

export default function ProfilePage() {
    const {
        register,
        handleSubmit,
        reset,
        setValue,
        getValues,
        formState: { isDirty },
    } = useForm<ProfileForm>({
        defaultValues: {
            userFullName: "",
            email: "",
            mobile: "",
            bio: "",
        },
    });

    const [showEmoji, setShowEmoji] = useState(false);
    const [imagePreview, setImagePreview] = useState<string | null>(null);
    const [imageFile, setImageFile] = useState<File | null>(null);
    const [loading, setLoading] = useState(true);



    useEffect(() => {
        let ignore = false;

        const loadProfile = async () => {
            try {
                const res = await fetch(`$${process.env.NEXT_PUBLIC_API_URL}/api/post/me`, {
                    credentials: "include",
                });

                if (!res.ok) return;

                const data = await res.json();
                console.log("PROFILE DATA:", data);

                if (!ignore) {
                    reset(
                        {
                            userFullName: data.userFullName ?? "",
                            email: data.email ?? "",
                            mobile: data.mobile ?? "",
                            bio: data.bio ?? "",
                        },
                        {
                            keepDirty: false, // 🔑 prevents auto clear
                        }
                    );
                }
            } finally {
                setLoading(false);
            }
        };

        loadProfile();

        return () => {
            ignore = true;
        };
    }, [reset]);

    // 🔹 SAVE / UPDATE PROFILE
    const onSubmit = async (formData: ProfileForm) => {
        const res = await fetch("http://localhost:8080/api/post/update", {
            method: "PUT", // 🔥 PUT
            headers: {
                "Content-Type": "application/json",
            },
            credentials: "include",
            body: JSON.stringify({
                userFullName: formData.userFullName,
                email: formData.email,
                mobile: formData.mobile,
                bio: formData.bio,
            }),
        });
        console.log("SUBMIT DATA:", formData);

        if (!res.ok) {
            alert("Update failed ❌");
            return;
        }

        alert("Profile saved successfully ✅");
    };
    return (
        <div className="flex-1 min-h-screen bg-slate-50 px-10 py-8">
            <h1 className="text-3xl font-semibold text-slate-900 mb-8">Profile</h1>

            <div className="w-full rounded-2xl bg-white/70 backdrop-blur shadow-lg shadow-black/5 p-8">
                <form onSubmit={handleSubmit(onSubmit)}>
                    <div className="grid grid-cols-1 xl:grid-cols-4 gap-10">

                        {/* AVATAR */}
                        <div className="flex flex-col items-center xl:items-start gap-4">
                            <div className="w-36 h-36 rounded-full bg-slate-200 flex items-center justify-center overflow-hidden">
                                {imagePreview ? (
                                    <img src={imagePreview} className="w-full h-full object-cover" />
                                ) : (
                                    <User className="w-14 h-14 text-slate-500" />
                                )}
                            </div>

                            <label className="flex items-center gap-2 text-sm cursor-pointer text-slate-600 hover:text-indigo-600">
                                <Camera className="w-4 h-4" />
                                Change photo
                                <input
                                    type="file"
                                    hidden
                                    accept="image/*"
                                    onChange={(e) => {
                                        const file = e.target.files?.[0];
                                        if (!file) return;
                                        setImageFile(file);
                                        setImagePreview(URL.createObjectURL(file));
                                    }}
                                />
                            </label>
                        </div>

                        {/* FORM */}
                        <div className="xl:col-span-3 grid grid-cols-1 md:grid-cols-2 gap-8">

                            <div>
                                <label className="text-sm text-slate-500">Full Name</label>
                                <input
                                    {...register("userFullName")}
                                    className="w-full rounded-xl px-4 py-3 bg-slate-100 focus:ring-2 focus:ring-indigo-500/30"
                                />
                            </div>

                            <div>
                                <label className="text-sm text-slate-500">Email</label>
                                <input
                                    {...register("email")}
                                    className="w-full rounded-xl px-4 py-3 bg-slate-100 focus:ring-2 focus:ring-indigo-500/30"
                                />
                            </div>

                            <div>
                                <label className="text-sm text-slate-500">mobile</label>
                                <input
                                    {...register("mobile")}
                                    className="w-full rounded-xl px-4 py-3 bg-slate-100 focus:ring-2 focus:ring-indigo-500/30"
                                />
                            </div>

                            {/* BIO WITH EMOJI */}
                            <div className="md:col-span-2 relative">
                                <label className="text-sm text-slate-500">Bio</label>
                                <textarea
                                    rows={4}
                                    {...register("bio")}
                                    className="w-full rounded-xl px-4 py-3 bg-slate-100 pr-12 focus:ring-2 focus:ring-indigo-500/30"
                                    placeholder="Tell something about yourself 😊"
                                />

                                <button
                                    type="button"
                                    onClick={() => setShowEmoji(!showEmoji)}
                                    className="absolute bottom-3 right-3 text-slate-400 hover:text-indigo-600"
                                >
                                    <Smile />
                                </button>

                                {showEmoji && (
                                    <div className="absolute right-0 bottom-full mb-2 z-50">
                                        <EmojiPicker
                                            onEmojiClick={(emojiData) => {
                                                const currentBio = getValues("bio") || "";
                                                setValue("bio", currentBio + emojiData.emoji, {
                                                    shouldDirty: true,
                                                    shouldTouch: true,
                                                    shouldValidate: true,
                                                });
                                                setShowEmoji(false);
                                            }}
                                        />
                                    </div>
                                )}
                            </div>
                            {/* SAVE BUTTON */}
                            <div className="flex justify-end">
                                <button
                                    type="submit"
                                    disabled={!isDirty}
                                    className={`px-6 py-2 rounded-lg text-white transition
              ${isDirty
                                            ? "bg-black hover:bg-gray-800"
                                            : "bg-gray-400 cursor-not-allowed"
                                        }`}
                                >
                                    Save Changes
                                </button>
                            </div>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    );
}