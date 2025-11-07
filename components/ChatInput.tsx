
import React, { useState, useRef, useEffect } from 'react';

interface ChatInputProps {
  onSend: (message: string) => void;
  isLoading: boolean;
}

const SendIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
    <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
  </svg>
);

const StopIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
        <path d="M0 0h24v24H0z" fill="none"/>
        <path d="M6 6h12v12H6z"/>
    </svg>
);

const LightningIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" d="m3.75 13.5 10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75Z" />
  </svg>
);


export const ChatInput: React.FC<ChatInputProps> = ({ onSend, isLoading }) => {
  const [text, setText] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const maxLength = 4000;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (text.trim()) {
      onSend(text.trim());
      setText('');
      if (textareaRef.current) {
        textareaRef.current.style.height = 'auto';
      }
    } else if (isLoading) {
      onSend(''); // This will trigger the stop signal in useChat hook
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };
  
  useEffect(() => {
    if (textareaRef.current) {
        textareaRef.current.style.height = 'auto';
        const newHeight = Math.min(textareaRef.current.scrollHeight, 160);
        textareaRef.current.style.height = `${newHeight}px`;
    }
  }, [text]);

  const charCount = text.length;
  const isNearLimit = charCount > maxLength * 0.8;

  return (
    <div className="px-4 py-4 border-t border-gray-200 bg-white flex-shrink-0">
      <form onSubmit={handleSubmit} className="relative max-w-4xl mx-auto">
        <div className={`relative rounded-2xl transition-all duration-200 ${
          isFocused 
            ? 'ring-2 ring-blue-500' 
            : 'ring-1 ring-gray-300'
        }`}>
          <div className="flex items-end gap-3 bg-white rounded-2xl p-4">
            <div className="flex-1 relative">
              <textarea
                ref={textareaRef}
                value={text}
                onChange={(e) => setText(e.target.value)}
                onKeyDown={handleKeyDown}
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
                placeholder="Message AI Assistant... (Shift + Enter for new line)"
                rows={1}
                maxLength={maxLength}
                className="w-full bg-transparent rounded-lg p-0 resize-none focus:outline-none text-gray-900 placeholder-gray-400 max-h-40 leading-relaxed"
                disabled={isLoading && text.trim() !== ''} // Allow stopping while empty
              />
              
              {/* Character Counter */}
              {charCount > 0 && (
                <div className={`absolute -bottom-5 right-0 text-xs transition-colors ${
                  isNearLimit ? 'text-orange-500' : 'text-gray-400'
                }`}>
                  {charCount} / {maxLength}
                </div>
              )}
            </div>
            
            <button
              type="submit"
              disabled={!text.trim() && !isLoading}
              className={`group relative w-10 h-10 flex items-center justify-center rounded-lg flex-shrink-0 transition-all duration-200 ${
                isLoading 
                  ? 'bg-red-600 hover:bg-red-700' 
                  : text.trim()
                    ? 'bg-blue-600 hover:bg-blue-700'
                    : 'bg-gray-200 cursor-not-allowed'
              }`}
            >
              {isLoading ? (
                <StopIcon className="w-5 h-5 text-white"/>
              ) : (
                <SendIcon className={`w-5 h-5 ${text.trim() ? 'text-white' : 'text-gray-400'}`} />
              )}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};
