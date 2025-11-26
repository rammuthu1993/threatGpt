import React from 'react';
import { Message } from '../types';
import MockDashboard from './MockDashboard';
import ThinkingProcess from './ThinkingProcess';
import PriorityList from './PriorityList';
import { ShieldCheckIcon, AlertTriangleIcon } from './Icons';

interface ChatMessageProps {
  message: Message;
}

const ChatMessage: React.FC<ChatMessageProps> = ({ message }) => {
  const isUser = message.sender === 'user';

  const renderContent = () => {
    if (message.component === 'MockDashboard') {
      return <MockDashboard />;
    }
    if (message.component === 'ThinkingProcess' && message.thinkingSteps) {
      return <ThinkingProcess steps={message.thinkingSteps} />;
    }
    if (message.component === 'PriorityList' && message.priorityList) {
      return <PriorityList items={message.priorityList} summary={message.text || ''} />;
    }
    if (message.text) {
        return <p className="text-gray-200 whitespace-pre-wrap">{message.text}</p>
    }
    return null;
  };
  
  if (isUser) {
    return (
      <div className="flex justify-end">
        <div className="bg-teal-800/50 rounded-lg p-3 max-w-lg">
          <p className="text-white">{message.text}</p>
        </div>
      </div>
    );
  }

  // AI Message
  return (
    <div className="item-flex">
      <div className={`mr-3 flex-shrink-0 h-8 w-8 rounded-full flex items-center justify-center ${message.isError ? 'tri-icon' : 'bg-gray-700'}`}>
        {message.isError ? <AlertTriangleIcon className="h-5 w-5 text-red-400" /> : <ShieldCheckIcon className="h-5 w-5 text-teal-400" />}
      </div>
      <div className={`rounded-lg max-w-full w-full ${message.component ? '' : 'p-4 bg-gray-700/50'}`}>
        {renderContent()}
      </div>
    </div>
  );
};

export default ChatMessage;
