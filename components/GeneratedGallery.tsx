import React from 'react';
import { GeneratedImage } from '../types';
import { DownloadIcon } from './icons/DownloadIcon';

interface GeneratedGalleryProps {
  images: GeneratedImage[];
  isLoading: boolean;
}

const LoadingSkeleton: React.FC = () => (
  <div className="bg-gray-800 rounded-lg shadow-lg overflow-hidden animate-pulse">
    <div className="w-full h-56 bg-gray-700"></div>
    <div className="p-4">
      <div className="h-4 bg-gray-700 rounded w-3/4 mb-2"></div>
      <div className="h-4 bg-gray-700 rounded w-1/2"></div>
    </div>
  </div>
);

const GeneratedGallery: React.FC<GeneratedGalleryProps> = ({ images, isLoading }) => {
  const handleDownload = (imageUrl: string, prompt: string) => {
    const link = document.createElement('a');
    link.href = imageUrl;
    
    // Create a safe filename from the prompt
    const safePrompt = prompt || 'untitled';
    const filename = safePrompt
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, '') // remove special characters
      .replace(/\s+/g, '-') // replace spaces with hyphens
      .slice(0, 50); // limit length

    link.download = `${filename || 'generated-image'}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {[...Array(3)].map((_, i) => <LoadingSkeleton key={i} />)}
      </div>
    );
  }

  if (images.length === 0) {
    return (
      <div className="text-center py-16 px-6 bg-gray-800/50 rounded-lg border border-gray-700">
        <h3 className="text-xl font-semibold text-gray-300">Your variations will appear here</h3>
        <p className="mt-2 text-gray-500">Upload an image and add some prompts to get started.</p>
      </div>
    );
  }
  
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {images.map((image, index) => (
        <div key={index} className="bg-gray-800 rounded-xl shadow-lg overflow-hidden border border-gray-700 group transform hover:-translate-y-1 transition-transform duration-300">
          <div className="relative aspect-square w-full overflow-hidden">
             <img src={image.imageUrl} alt={image.originalPrompt} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
             <button
                onClick={() => handleDownload(image.imageUrl, image.originalPrompt)}
                className="absolute top-3 right-3 p-2 bg-black/50 rounded-full text-white hover:bg-indigo-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-indigo-500 opacity-0 group-hover:opacity-100 transition-all duration-300"
                aria-label="Download image"
                title="Download image"
             >
                <DownloadIcon className="w-5 h-5" />
             </button>
          </div>
          <div className="p-4">
            <p className="text-sm font-semibold text-purple-400 mb-1">Prompt:</p>
            <p className="text-gray-300 text-sm truncate" title={image.originalPrompt}>"{image.originalPrompt}"</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default GeneratedGallery;
