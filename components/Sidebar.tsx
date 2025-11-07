import React, { useState } from 'react';

interface SidebarProps {
  onNewChat: () => void;
  onLogout: () => void;
  userName: string;
  isCollapsed: boolean;
  onToggleCollapse: () => void;
  onPromptSelect: (prompt: string) => void;
}

const PlusIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
  </svg>
);

const MenuIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
  </svg>
);

const LightbulbIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 18v-5.25m0 0a6.01 6.01 0 0 0 1.5-.189m-1.5.189a6.01 6.01 0 0 1-1.5-.189m3.75 7.478a12.06 12.06 0 0 1-4.5 0m3.75 2.383a14.406 14.406 0 0 1-3 0M14.25 18v-.192c0-.983.658-1.823 1.508-2.316a7.5 7.5 0 1 0-7.517 0c.85.493 1.509 1.333 1.509 2.316V18" />
  </svg>
);

const SparklesIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 0 0-2.456 2.456ZM16.894 20.567 16.5 21.75l-.394-1.183a2.25 2.25 0 0 0-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 0 0 1.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 0 0 1.423 1.423l1.183.394-1.183.394a2.25 2.25 0 0 0-1.423 1.423Z" />
  </svg>
);

const promptCategories = [
  {
    title: "✨ Quick Start",
    icon: "🚀",
    prompts: [
      "Explain quantum computing in simple terms",
      "Write a Python function to reverse a string",
      "What's the difference between SQL and NoSQL?",
      "How does async/await work in JavaScript?",
    ]
  },
  {
    title: "💻 Coding Help",
    icon: "⚡",
    prompts: [
      "Debug this React component error",
      "Optimize this algorithm for better performance",
      "Explain REST API best practices",
      "Create a responsive CSS layout",
    ]
  },
  {
    title: "🎨 Creative Writing",
    icon: "✍️",
    prompts: [
      "Write a professional email template",
      "Create a project README file",
      "Generate creative business names",
      "Draft a technical blog post outline",
    ]
  },
  {
    title: "📚 Learning",
    icon: "🎓",
    prompts: [
      "Teach me about machine learning basics",
      "Explain design patterns with examples",
      "What are the SOLID principles?",
      "Introduction to cloud computing",
    ]
  },
];

export const Sidebar: React.FC<SidebarProps> = ({
  onNewChat,
  onLogout,
  onPromptSelect,
  userName,
  isCollapsed,
  onToggleCollapse,
}) => {
  const [activeCategory, setActiveCategory] = useState(0);

  if (isCollapsed) {
    return (
      <div className="w-16 bg-white border-r border-gray-200 flex flex-col items-center py-4 gap-3">
        <button
          onClick={onToggleCollapse}
          className="p-3 hover:bg-gray-100 rounded-lg transition-colors"
          title="Expand sidebar"
        >
          <MenuIcon className="w-5 h-5 text-gray-700" />
        </button>
        <button
          onClick={onNewChat}
          className="p-3 hover:bg-gray-100 rounded-lg transition-colors"
          title="New chat"
        >
          <PlusIcon className="w-5 h-5 text-gray-700" />
        </button>
      </div>
    );
  }

  return (
    <div className="w-72 bg-gradient-to-b from-blue-50 to-white border-r border-gray-200 flex flex-col h-full">
      {/* Header */}
      <div className="p-4 border-b border-gray-200 bg-white">
        <div className="flex items-center justify-between mb-3">
          <button
            onClick={onToggleCollapse}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            title="Collapse sidebar"
          >
            <MenuIcon className="w-5 h-5 text-gray-700" />
          </button>
          <div className="flex items-center gap-2">
            <SparklesIcon className="w-5 h-5 text-blue-600" />
            <h1 className="text-lg font-bold text-gray-800">Vexera</h1>
          </div>
        </div>
        
        <button
          onClick={onNewChat}
          className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white rounded-xl transition-all font-semibold shadow-lg hover:shadow-xl"
        >
          <PlusIcon className="w-5 h-5" />
          <span>New Conversation</span>
        </button>
      </div>

      {/* Prompt Categories */}
      <div className="flex-1 overflow-y-auto px-3 py-4">
        <div className="space-y-4">
          {promptCategories.map((category, categoryIndex) => (
            <div key={categoryIndex} className="space-y-2">
              <div className="flex items-center gap-2 px-2 py-1">
                <LightbulbIcon className="w-4 h-4 text-blue-600" />
                <h3 className="text-sm font-semibold text-gray-700">{category.title}</h3>
              </div>
              <div className="space-y-1.5">
                {category.prompts.map((prompt, promptIndex) => (
                  <button
                    key={promptIndex}
                    onClick={() => onPromptSelect(prompt)}
                    className="w-full text-left px-3 py-2.5 text-sm text-gray-700 hover:bg-white hover:shadow-sm rounded-lg transition-all border border-transparent hover:border-blue-200 group"
                  >
                    <div className="flex items-start gap-2">
                      <span className="text-blue-500 mt-0.5 group-hover:scale-110 transition-transform">
                        {category.icon}
                      </span>
                      <span className="flex-1 leading-snug">{prompt}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* AI Info Card */}
        <div className="mt-6 mx-2 p-4 bg-gradient-to-br from-blue-100 to-purple-100 rounded-xl border border-blue-200">
          <div className="flex items-center gap-2 mb-2">
            <SparklesIcon className="w-5 h-5 text-blue-600" />
            <h4 className="font-semibold text-gray-800">About Vexera</h4>
          </div>
          <p className="text-xs text-gray-600 leading-relaxed">
            Your intelligent AI assistant powered by multiple AI models. Ask questions, get code help, or explore creative ideas!
          </p>
          <div className="mt-3 flex flex-wrap gap-1.5">
            <span className="px-2 py-1 bg-white rounded-full text-xs font-medium text-blue-700">OpenAI</span>
            <span className="px-2 py-1 bg-white rounded-full text-xs font-medium text-purple-700">Gemini</span>
            <span className="px-2 py-1 bg-white rounded-full text-xs font-medium text-green-700">Dialogflow</span>
          </div>
        </div>
      </div>

      {/* User Profile / Footer */}
      <div className="p-3 border-t border-gray-200 bg-white">
        <div className="flex items-center gap-3 px-3 py-2 hover:bg-gray-50 rounded-lg transition-colors cursor-pointer">
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center text-white font-semibold shadow-md">
            {userName.charAt(0).toUpperCase()}
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-sm font-semibold text-gray-800 truncate">{userName}</div>
            <div className="text-xs text-gray-500">Active User</div>
          </div>
        </div>
        <button
          onClick={onLogout}
          className="w-full mt-2 px-3 py-2 text-sm text-red-600 hover:bg-red-50 rounded-lg transition-colors text-center font-medium"
        >
          Logout
        </button>
      </div>
    </div>
  );
};
