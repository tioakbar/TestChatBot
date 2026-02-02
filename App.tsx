
import React, { useState, useCallback } from 'react';
import { type ChatMessage } from './types';
import ChatInterface from './components/ChatInterface';
import { getChatResponse } from './services/geminiService';

export default function App(): React.ReactElement {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: 'model',
      content: 'Halo! Saya AI Tutor Pak Tio. Ada yang bisa saya bantu terkait Python, Machine Learning, atau jadwal saya?'
    }
  ]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleSendMessage = useCallback(async (messageText: string) => {
    if (!messageText.trim() || isLoading) return;

    const newMessages: ChatMessage[] = [...messages, { role: 'user', content: messageText }];
    setMessages(newMessages);
    setIsLoading(true);
    setError(null);

    try {
      const response = await getChatResponse(messageText, newMessages.slice(0, -1));
      setMessages([...newMessages, { role: 'model', content: response }]);
    } catch (err) {
      const errorMessage = 'Maaf, terjadi kesalahan. Coba lagi nanti.';
      setError(errorMessage);
      setMessages([...newMessages, { role: 'model', content: errorMessage }]);
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, [messages, isLoading]);

  return (
    <div className="flex flex-col h-screen bg-gray-900 text-gray-100 font-sans">
      <header className="bg-gray-800/50 backdrop-blur-sm border-b border-gray-700 p-4 shadow-lg sticky top-0 z-10">
        <h1 className="text-xl md:text-2xl font-bold text-center text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-teal-300">
          AI Tutor Pak Tio
        </h1>
        <p className="text-center text-sm text-gray-400 mt-1">Tutor pribadi Anda untuk Python & Machine Learning</p>
      </header>
      
      <main className="flex-1 flex flex-col items-center justify-center p-4 overflow-hidden">
        <ChatInterface 
          messages={messages} 
          onSendMessage={handleSendMessage} 
          isLoading={isLoading}
        />
        {error && <p className="text-red-400 mt-4">{error}</p>}
      </main>
    </div>
  );
}
