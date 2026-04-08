import React, { useState } from 'react';
import { Camera, Video, X } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

const UploadMedia = () => {
  const { addPost } = useAppContext();
  const [isOpen, setIsOpen] = useState(false);
  const [caption, setCaption] = useState('');
  const [type, setType] = useState('image');
  const [url, setUrl] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!url) return;
    addPost({ type, url, caption });
    setCaption('');
    setUrl('');
    setIsOpen(false);
  };

  return (
    <div className="mb-6">
      {!isOpen ? (
        <button
          onClick={() => setIsOpen(true)}
          className="w-full bg-white border-2 border-dashed border-orange-200 rounded-xl p-4 text-gray-500 hover:border-orange-vibrant hover:text-orange-vibrant transition-all flex items-center justify-center gap-2 font-medium"
        >
          <Camera size={20} /> Compartir algo nuevo...
        </button>
      ) : (
        <div className="bg-white rounded-xl shadow-lg p-6 animate-in fade-in zoom-in duration-200">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold text-gray-800">Nueva publicación</h3>
            <button onClick={() => setIsOpen(false)} className="text-gray-400 hover:text-red-500">
              <X size={20} />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="flex gap-4 mb-2">
              <button
                type="button"
                onClick={() => setType('image')}
                className={`flex-1 py-2 rounded-lg flex items-center justify-center gap-2 border-2 transition-all ${type === 'image' ? 'border-orange-vibrant bg-orange-50 text-orange-vibrant' : 'border-gray-100 text-gray-400'}`}
              >
                <Camera size={18} /> Foto
              </button>
              <button
                type="button"
                onClick={() => setType('video')}
                className={`flex-1 py-2 rounded-lg flex items-center justify-center gap-2 border-2 transition-all ${type === 'video' ? 'border-orange-vibrant bg-orange-50 text-orange-vibrant' : 'border-gray-100 text-gray-400'}`}
              >
                <Video size={18} /> Video
              </button>
            </div>

            <input
              type="text"
              placeholder={`URL de la ${type === 'image' ? 'imagen' : 'video'}...`}
              className="w-full px-4 py-2 rounded-lg border-2 border-gray-100 focus:border-orange-vibrant outline-none"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              required
            />

            <textarea
              placeholder="Escribe una descripción..."
              className="w-full px-4 py-2 rounded-lg border-2 border-gray-100 focus:border-orange-vibrant outline-none resize-none"
              rows="3"
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
            />

            <button
              type="submit"
              className="w-full bg-orange-vibrant hover:bg-orange-deep text-white font-bold py-2 rounded-lg transition-colors"
            >
              Publicar
            </button>
          </form>
        </div>
      )}
    </div>
  );
};

export default UploadMedia;
