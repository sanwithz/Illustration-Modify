
import React from 'react';
import { PlusIcon } from './icons/PlusIcon';
import { TrashIcon } from './icons/TrashIcon';

interface PromptManagerProps {
  prompts: string[];
  onPromptsChange: (prompts: string[]) => void;
  disabled: boolean;
}

const PromptManager: React.FC<PromptManagerProps> = ({ prompts, onPromptsChange, disabled }) => {
  
  const handleAddPrompt = () => {
    onPromptsChange([...prompts, '']);
  };

  const handleRemovePrompt = (index: number) => {
    onPromptsChange(prompts.filter((_, i) => i !== index));
  };

  const handlePromptChange = (index: number, value: string) => {
    const newPrompts = [...prompts];
    newPrompts[index] = value;
    onPromptsChange(newPrompts);
  };

  return (
    <div className="flex flex-col space-y-4">
      <p className="text-sm text-gray-400">Add or edit prompts to guide the AI. Each prompt will generate one new image variation.</p>
      {prompts.map((prompt, index) => (
        <div key={index} className="flex items-center space-x-2">
          <input
            type="text"
            value={prompt}
            onChange={(e) => handlePromptChange(index, e.target.value)}
            placeholder={`e.g., Change style to pixel art`}
            disabled={disabled}
            className="flex-grow bg-gray-700 border border-gray-600 text-gray-200 rounded-lg focus:ring-purple-500 focus:border-purple-500 block w-full p-2.5 transition-colors"
          />
          <button
            onClick={() => handleRemovePrompt(index)}
            disabled={disabled || prompts.length <= 1}
            className="p-2.5 text-gray-400 bg-gray-700 rounded-lg hover:bg-red-800 hover:text-white disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            aria-label="Remove prompt"
          >
            <TrashIcon className="w-5 h-5" />
          </button>
        </div>
      ))}
      <button
        onClick={handleAddPrompt}
        disabled={disabled}
        className="flex items-center justify-center w-full px-4 py-2 text-sm font-medium text-gray-300 border-2 border-dashed border-gray-600 rounded-lg hover:bg-gray-700 hover:border-gray-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
      >
        <PlusIcon className="w-5 h-5 mr-2" />
        Add another prompt
      </button>
    </div>
  );
};

export default PromptManager;
