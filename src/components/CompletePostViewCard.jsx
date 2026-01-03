import React from "react";
import {
  Heart,
  MessageCircle,
  Phone,
  Video,
  Share2,
} from "lucide-react";

function CompletePostViewCard({ post }) {
  return (
    <div className="min-h-screen bg-gray-50 flex justify-center p-4">
      <div className="w-full max-w-3xl bg-white rounded-xl shadow-md overflow-hidden">
        
        {/* Post Image */}
        <img
          src={post.image}
          alt={post.title}
          className="w-full h-64 object-cover"
        />

        {/* Content */}
        <div className="p-6 space-y-4">
          
          {/* Author */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img
                src={post.author.avatar}
                alt={post.author.name}
                className="w-10 h-10 rounded-full object-cover"
              />
              <div>
                <p className="text-sm font-semibold">
                  {post.author.name}
                </p>
                <p className="text-xs text-gray-500">
                  {new Date(post.createdAt).toDateString()}
                </p>
              </div>
            </div>

            {/* Chat / Call */}
            <div className="flex gap-2">
              <button className="p-2 rounded-full bg-gray-100 hover:bg-gray-200">
                <MessageCircle size={18} />
              </button>
              <button className="p-2 rounded-full bg-gray-100 hover:bg-gray-200">
                <Phone size={18} />
              </button>
              <button className="p-2 rounded-full bg-gray-100 hover:bg-gray-200">
                <Video size={18} />
              </button>
            </div>
          </div>

          {/* Title */}
          <h1 className="text-xl font-bold text-gray-900">
            {post.title}
          </h1>

          {/* Description */}
          <p className="text-gray-700 leading-relaxed">
            {post.description}
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="text-sm bg-gray-100 px-3 py-1 rounded-full"
              >
                #{tag}
              </span>
            ))}
          </div>

          {/* Divider */}
          <hr />

          {/* Actions */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-6">
              <button className="flex items-center gap-1 text-gray-600 hover:text-red-500">
                <Heart size={18} />
                <span>{post.likes}</span>
              </button>

              <button className="flex items-center gap-1 text-gray-600 hover:text-blue-500">
                <MessageCircle size={18} />
                <span>{post.commentsCount}</span>
              </button>
            </div>

            <button className="flex items-center gap-1 text-gray-600 hover:text-black">
              <Share2 size={18} />
              Share
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CompletePostViewCard;
