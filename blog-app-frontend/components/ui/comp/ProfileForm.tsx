"use client";

import { useState } from "react";
import EmojiPicker from "emoji-picker-react";

export default function ProfileForm() {
  const [bio, setBio] = useState("");
  const [showEmoji, setShowEmoji] = useState(false);

  return (
    <div className="space-y-2">
      <label className="text-sm text-gray-600">Bio</label>

      <textarea
        value={bio}
        onChange={(e) => setBio(e.target.value)}
        rows={3}
        className="w-full bg-gray-50 border border-gray-300 rounded px-3 py-2 text-gray-900 outline-none"
        placeholder="Tell something about yourself 😊"
      />

      {/* Emoji button */}
      <button
        type="button"
        onClick={() => setShowEmoji(!showEmoji)}
        className="text-sm text-gray-500 hover:text-gray-900"
      >
        😀 Add Emoji
      </button>

      {/* Emoji Picker */}
      {showEmoji && (
        <div className="relative z-50">
          <EmojiPicker
            onEmojiClick={(emojiData) =>
              setBio((prev) => prev + emojiData.emoji)
            }
            height={350}
            width={300}
          />
        </div>
      )}
    </div>
  );
}