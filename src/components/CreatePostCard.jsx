import React, { useState } from "react";

function CreatePostCard() {
  const [data, setData] = useState({
    image: "",
    title: "",
    description: "",
    tags: [],
  });

  const [tagInput, setTagInput] = useState("");
  const [preview, setPreview] = useState("");

  // Handle image upload
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setData({ ...data, image: file });
    setPreview(URL.createObjectURL(file));
  };

  // Handle tag add
  const handleAddTag = (e) => {
    if (e.key === "Enter" && tagInput.trim()) {
      e.preventDefault();
      if (!data.tags.includes(tagInput.trim())) {
        setData({ ...data, tags: [...data.tags, tagInput.trim()] });
      }
      setTagInput("");
    }
  };

  // Remove tag
  const removeTag = (tag) => {
    setData({
      ...data,
      tags: data.tags.filter((t) => t !== tag),
    });
  };

  // Submit
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Post Data:", data);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-2xl bg-white rounded-xl shadow-md p-6 space-y-6"
      >
        {/* Heading */}
        <h2 className="text-xl font-bold text-gray-800">
          Create New Post
        </h2>

        {/* Image Upload */}
        <div>
          <label className="block text-sm font-medium mb-1">
            Post Image
          </label>
          <div className="border-2 border-dashed rounded-lg p-4 text-center cursor-pointer hover:border-gray-400 transition">
            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="hidden"
              id="imageUpload"
            />
            <label htmlFor="imageUpload" className="cursor-pointer">
              {preview ? (
                <img
                  src={preview}
                  alt="preview"
                  className="h-48 w-full object-cover rounded-lg"
                />
              ) : (
                <p className="text-sm text-gray-500">
                  Click to upload image
                </p>
              )}
            </label>
          </div>
        </div>

        {/* Title */}
        <div>
          <label className="block text-sm font-medium mb-1">
            Title
          </label>
          <input
            type="text"
            placeholder="Enter post title"
            value={data.title}
            onChange={(e) =>
              setData({ ...data, title: e.target.value })
            }
            className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-black"
            required
          />
        </div>

        {/* Description */}
        <div>
          <label className="block text-sm font-medium mb-1">
            Description
          </label>
          <textarea
            rows="4"
            placeholder="Write something..."
            value={data.description}
            onChange={(e) =>
              setData({ ...data, description: e.target.value })
            }
            className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-black resize-none"
            required
          />
        </div>

        {/* Tags */}
        <div>
          <label className="block text-sm font-medium mb-1">
            Tags
          </label>
          <input
            type="text"
            placeholder="Press Enter to add tag"
            value={tagInput}
            onChange={(e) => setTagInput(e.target.value)}
            onKeyDown={handleAddTag}
            className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-black"
          />

          {/* Tag List */}
          <div className="flex flex-wrap gap-2 mt-2">
            {data.tags.map((tag) => (
              <span
                key={tag}
                className="bg-gray-200 px-3 py-1 rounded-full text-sm flex items-center gap-2"
              >
                #{tag}
                <button
                  type="button"
                  onClick={() => removeTag(tag)}
                  className="text-gray-600 hover:text-black"
                >
                  ✕
                </button>
              </span>
            ))}
          </div>
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="w-full bg-black text-white py-2 rounded-lg hover:bg-gray-800 transition"
        >
          Publish Post
        </button>
      </form>
    </div>
  );
}

export default CreatePostCard;
