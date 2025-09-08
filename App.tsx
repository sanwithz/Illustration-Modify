
import React, { useState, useCallback } from 'react';
import ImageUploader from './components/ImageUploader';
import PromptManager from './components/PromptManager';
import GeneratedGallery from './components/GeneratedGallery';
import { generateImageVariations } from './services/geminiService';
import { GeneratedImage } from './types';
import { SparklesIcon } from './components/icons/SparklesIcon';

interface UploadedImage {
  file: File;
  base64: string;
  mimeType: string;
}

const App: React.FC = () => {
  const [uploadedImage, setUploadedImage] = useState<UploadedImage | null>(null);
  const [prompts, setPrompts] = useState<string[]>(['Make it a cartoon character', 'Add a futuristic background']);
  const [generatedImages, setGeneratedImages] = useState<GeneratedImage[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleImageUpload = (file: File, base64: string, mimeType: string) => {
    setUploadedImage({ file, base64, mimeType });
    setGeneratedImages([]); // Clear previous results on new image upload
    setError(null);
  };
  
  const handleGenerateClick = useCallback(async () => {
    if (!uploadedImage || prompts.filter(p => p.trim()).length === 0) {
      setError("Please upload an image and provide at least one prompt.");
      return;
    }
    
    setIsLoading(true);
    setError(null);
    setGeneratedImages([]);
    
    try {
      const validPrompts = prompts.filter(p => p.trim());
      const results = await generateImageVariations(uploadedImage.base64, uploadedImage.mimeType, validPrompts);
      setGeneratedImages(results);
    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : "An unknown error occurred during generation.");
    } finally {
      setIsLoading(false);
    }
  }, [uploadedImage, prompts]);

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 font-sans">
      <div className="container mx-auto px-4 py-8">
        <header className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 via-pink-500 to-red-500">
            Illustration Variation Generator
          </h1>
          <p className="mt-4 text-lg text-gray-400 max-w-2xl mx-auto">
            Upload your artwork, add your creative prompts, and watch Gemini bring new versions to life.
          </p>
        </header>

        <main>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 mb-10">
            <div className="bg-gray-800 p-6 rounded-2xl shadow-lg border border-gray-700">
              <h2 className="text-2xl font-bold mb-4 text-gray-200">1. Upload Your Image</h2>
              <ImageUploader onImageUpload={handleImageUpload} />
            </div>
            <div className={`bg-gray-800 p-6 rounded-2xl shadow-lg border border-gray-700 transition-opacity duration-500 ${!uploadedImage ? 'opacity-50' : 'opacity-100'}`}>
              <h2 className="text-2xl font-bold mb-4 text-gray-200">2. Describe Variations</h2>
              <PromptManager prompts={prompts} onPromptsChange={setPrompts} disabled={!uploadedImage} />
            </div>
          </div>
          
          <div className="text-center my-10">
            <button
              onClick={handleGenerateClick}
              disabled={isLoading || !uploadedImage}
              className="inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-white bg-gradient-to-r from-purple-600 to-indigo-600 rounded-full hover:from-purple-700 hover:to-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-105 transition-transform duration-300 shadow-lg disabled:shadow-none"
            >
              {isLoading ? (
                <>
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Generating...
                </>
              ) : (
                <>
                  <SparklesIcon className="w-6 h-6 mr-2" />
                  Generate Variations
                </>
              )}
            </button>
          </div>

          {error && (
            <div className="text-center p-4 mb-8 bg-red-900/50 text-red-300 border border-red-700 rounded-lg max-w-3xl mx-auto">
              <strong>Error:</strong> {error}
            </div>
          )}

          <GeneratedGallery images={generatedImages} isLoading={isLoading} />
        </main>
      </div>
    </div>
  );
};

export default App;
