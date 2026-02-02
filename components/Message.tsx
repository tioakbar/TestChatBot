import React from 'react';
import { type ChatMessage } from '../types';
import BotIcon from './icons/BotIcon';
import UserIcon from './icons/UserIcon';

interface MessageProps {
  message: ChatMessage;
}

// A simple component to render markdown-like code blocks
const CodeBlock: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <pre className="bg-gray-900/70 p-4 rounded-lg my-2 overflow-x-auto">
        <code className="text-sm font-mono text-gray-200">
            {children}
        </code>
    </pre>
);

// A helper to parse the message content and render code blocks
const FormattedContent: React.FC<{ content: string }> = ({ content }) => {
    const parts = content.split(/```/);
    return (
        <>
            {parts.map((part, index) => {
                if (index % 2 === 1) {
                    // This is a code block
                    const codeContent = part.split('\n').slice(1).join('\n');
                    return <CodeBlock key={index}>{codeContent}</CodeBlock>;
                } else {
                    return <span key={index}>{part}</span>;
                }
            })}
        </>
    );
};

// FIX: Changed the component definition to a const of type React.FC.
// This helps TypeScript correctly infer the component's props and recognize that 'key' is a special React prop, not a part of MessageProps.
const Message: React.FC<MessageProps> = ({ message }) => {
  const isModel = message.role === 'model';
  const messageClass = isModel
    ? 'bg-gray-700/80'
    : 'bg-blue-600/90';
  const containerClass = isModel ? 'justify-start' : 'justify-end';
  const icon = isModel ? <BotIcon className="w-8 h-8 text-teal-300" /> : <UserIcon className="w-8 h-8 text-blue-300" />;

  return (
    <div className={`flex items-start gap-3 ${containerClass}`}>
      {isModel && <div className="flex-shrink-0 p-1 bg-gray-800 rounded-full">{icon}</div>}
      <div
        className={`max-w-xl lg:max-w-2xl px-4 py-3 rounded-2xl shadow-md ${messageClass}`}
      >
        <div className="prose prose-invert prose-sm max-w-none" style={{ whiteSpace: 'pre-wrap' }}>
          <FormattedContent content={message.content} />
        </div>
      </div>
      {!isModel && <div className="flex-shrink-0 p-1 bg-gray-800 rounded-full">{icon}</div>}
    </div>
  );
};

export default Message;
