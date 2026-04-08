import React from 'react';
import { Heart, MessageCircle, Share2, MoreHorizontal } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

const Feed = () => {
  const { posts } = useAppContext();

  return (
    <div className="space-y-6">
      {posts.map((post) => (
        <div key={post.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          {/* Header */}
          <div className="p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-orange-vibrant flex items-center justify-center text-white font-bold">
                {post.user[0]}
              </div>
              <div>
                <p className="font-bold text-gray-900">{post.user}</p>
                <p className="text-xs text-gray-500">Hace un momento</p>
              </div>
            </div>
            <button className="text-gray-400">
              <MoreHorizontal size={20} />
            </button>
          </div>

          {/* Content */}
          <div className="aspect-square bg-gray-50">
            {post.type === 'image' ? (
              <img
                src={post.url}
                alt={post.caption}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.src = 'https://images.unsplash.com/photo-1614850523296-d8c1af93d400?w=500&h=500&fit=crop';
                }}
              />
            ) : (
              <video
                src={post.url}
                controls
                className="w-full h-full object-cover"
              />
            )}
          </div>

          {/* Actions */}
          <div className="p-4">
            <div className="flex items-center gap-4 mb-3">
              <button className="text-gray-700 hover:text-red-500 transition-colors">
                <Heart size={24} />
              </button>
              <button className="text-gray-700 hover:text-orange-vibrant transition-colors">
                <MessageCircle size={24} />
              </button>
              <button className="text-gray-700 hover:text-blue-500 transition-colors">
                <Share2 size={24} />
              </button>
            </div>

            <p className="font-bold text-gray-900 mb-1">{post.likes} Me gusta</p>
            <p className="text-gray-800">
              <span className="font-bold mr-2">{post.user}</span>
              {post.caption}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Feed;
