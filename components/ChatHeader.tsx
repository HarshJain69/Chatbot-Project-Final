
import React from 'react';
import { AIProvider, Model } from '../types';
import { MODELS } from '../constants';

interface ChatHeaderProps {
  provider: AIProvider;
  setProvider: (provider: AIProvider) => void;
  model: string;
  setModel: (modelId: string) => void;
  onClear: () => void;
  onSummarize: () => void;
  isSummarizeDisabled: boolean;
}

const BrainIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2C9.25 2 7 4.25 7 7C7 8.67 7.84 10.13 9 11V12H5V14H9V15C7.34 15 6 16.34 6 18C6 19.66 7.34 21 9 21H15C16.66 21 18 19.66 18 18C18 16.34 16.66 15 15 15V14H19V12H15V11C16.16 10.13 17 8.67 17 7C17 4.25 14.75 2 12 2Z" />
  </svg>
);

const SparklesIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 0 0-2.456 2.456ZM16.894 20.567 16.5 21.75l-.394-1.183a2.25 2.25 0 0 0-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 0 0 1.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 0 0 1.423 1.423l1.183.394-1.183.394a2.25 2.25 0 0 0-1.423 1.423Z" />
  </svg>
);

const TrashIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
  </svg>
);


export const ChatHeader: React.FC<ChatHeaderProps> = ({
  provider,
  setProvider,
  model,
  setModel,
  onClear,
  onSummarize,
  isSummarizeDisabled,
}) => {
  const handleProviderChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newProvider = e.target.value as AIProvider;
    setProvider(newProvider);
    // Set to the first model of the new provider
    const firstModel = MODELS.find(m => m.provider === newProvider);
    if (firstModel) {
      setModel(firstModel.id);
    }
  };

  const availableModels = MODELS.filter(m => m.provider === provider);

  return (
    <header className="px-4 py-3 border-b border-gray-200 flex-shrink-0 flex items-center justify-center bg-white relative">
      <div className="flex items-center gap-3">
        {/* Model Selection */}
        <select
          value={provider}
          onChange={handleProviderChange}
          aria-label="Select AI provider"
          className="bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-700 font-medium focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none cursor-pointer hover:bg-gray-50 transition-all"
        >
          {Object.values(AIProvider).map(p => (
            <option key={p} value={p}>{p}</option>
          ))}
        </select>
        
        <select
          value={model}
          onChange={(e) => setModel(e.target.value)}
          aria-label="Select AI model"
          className="bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none cursor-pointer hover:bg-gray-50 transition-all"
        >
          {availableModels.map(m => (
            <option key={m.id} value={m.id}>{m.name}</option>
          ))}
        </select>
      </div>
    </header>
  );
};
