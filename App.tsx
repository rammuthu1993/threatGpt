import React, { useState, useCallback, useEffect, useRef } from 'react';
import { PriorityItem, Message } from './types';
import { getPrioritizedActions } from './services/geminiService';
import { Header } from './components/Header';
import { WinogradIcon } from './components/Icons';
import MockDashboard from './components/MockDashboard';
import ThinkingProcess from './components/ThinkingProcess';
import PriorityList from './components/PriorityList';
import ChatInput from './components/ChatInput';
import ChatMessage from './components/ChatMessage';
import "/app.css";
import ToggleThemes from './components/toggleThemes';

const App: React.FC = () => {
  const themeRef = useRef(null);
  let [showThemeToggle, setShowThemeToggle] = useState<boolean>(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'initial-0',
      sender: 'ai',
      component: 'MockDashboard',
    },
    {
      id: 'initial-1',
      sender: 'ai',
      text: "As your AI Security Analyst, I've analyzed the network. What are your instructions?",
    }
  ]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  useEffect(()=> {
    const el = themeRef.current;
    if(!el) return;
    if(themeRef.current?.classList.contains("btn-hide")) {
       themeRef.current?.classList.remove('btn-hide');
       themeRef.current?.classList.add('show-theme');
    } else {
      themeRef.current?.classList.remove('show-theme');
       themeRef.current?.classList.add('btn-hide');
    }
  
  }, [showThemeToggle]);

  const handleSend = useCallback(async (query: string) => {
    setIsLoading(true);
    setError(null);

    const userMessage: Message = { id: Date.now().toString(), sender: 'user', text: query };
    setMessages(prev => [...prev, userMessage]);

    try {
      const result = await getPrioritizedActions(query, messages);
      
      const thinkingMessage: Message = { 
        id: Date.now().toString() + '-thinking', 
        sender: 'ai',
        component: 'ThinkingProcess',
        thinkingSteps: [],
      };
      setMessages(prev => [...prev, thinkingMessage]);

      // Simulate streaming thinking steps
      for (let i = 0; i < result.thinking.length; i++) {
        await new Promise(resolve => setTimeout(resolve, 750));
        setMessages(prev => prev.map(msg => 
          msg.id === thinkingMessage.id 
            ? { ...msg, thinkingSteps: [...(msg.thinkingSteps || []), result.thinking[i]] }
            : msg
        ));
      }
      
      await new Promise(resolve => setTimeout(resolve, 1000));

      // Replace thinking message with final result
      if (result.priorities) {
        const priorityMessage: Message = { 
          id: Date.now().toString() + '-priority', 
          sender: 'ai', 
          component: 'PriorityList',
          priorityList: result.priorities,
          text: result.summary // Add summary text
        };
         setMessages(prev => prev.filter(msg => msg.id !== thinkingMessage.id).concat(priorityMessage));
      } else {
         const textResponse: Message = {
           id: Date.now().toString() + '-text',
           sender: 'ai',
           text: result.summary,
         };
         setMessages(prev => prev.filter(msg => msg.id !== thinkingMessage.id).concat(textResponse));
      }

    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred.';
      setError(errorMessage);
      const errorResponseMessage: Message = {
        id: Date.now().toString() + '-error',
        sender: 'ai',
        text: `Error: ${errorMessage}`,
        isError: true,
      };
      setMessages(prev => prev.concat(errorResponseMessage));
    } finally {
      setIsLoading(false);
    }
  }, [messages]);

  return (
    <div className="min-h-screen dash-bg text-gray-200 font-sans flex flex-col">
  <button onClick={()=> { setShowThemeToggle(!showThemeToggle)}} className="pos-fixed theme-btn">
  { showThemeToggle ? <svg width="24" height="24" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
  <path d="M8 4l8 8-8 8" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
</svg> : <svg width="24" height="24" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
  <path d="M16 4L8 12l8 8" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
</svg>
 
}
</button>
    <ToggleThemes ref={themeRef} className="btn-hide"/>
      <Header />
      
      <main className="flex-grow container mx-auto p-4 md:p-8 flex flex-col gap-8 h-[calc(100vh-120px)]">
          <div className="content-bg p-2 sm:p-4 rounded-lg border shadow-lg h-full flex flex-col">
            <div className="flex-grow overflow-y-auto space-y-4 p-2 sm:p-4">
              {messages.map((msg) => (
                <ChatMessage key={msg.id} message={msg} />
              ))}
              <div ref={chatEndRef} />
            </div>
            <ChatInput onSend={handleSend} isLoading={isLoading} />
          </div>
      </main>
      <footer className="text-center p-4 text-gray-500 text-sm">
        <div className="flex items-center justify-center gap-4">
          <p>iSteer AI Security Analyst | Powered by Google Gemini</p>
          <div className="w-px h-4 bg-gray-700"></div>
          <div className="flex items-center gap-1.5">
            <WinogradIcon className="h-4 w-4 text-gray-400"/>
            <span>Validated by Winograd</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
