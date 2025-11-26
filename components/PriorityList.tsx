import React, { useState } from 'react';
import { PriorityItem } from '../types';
import { CheckCircleIcon, ShieldCheckIcon } from './Icons';

const PriorityCard: React.FC<{ item: PriorityItem }> = ({ item }) => {
  const [ticketCreated, setTicketCreated] = useState(false);

  const handleCreateTicket = () => {
    setTicketCreated(true);
    setTimeout(() => setTicketCreated(false), 4000); // Reset after 4s
  };

  const priorityColors: { [key: string]: string } = {
    '1': 'border-red-500/80',
    '2': 'border-orange-500/80',
    '3': 'border-yellow-500/80',
  };

  return (
    <div className={`bg-gray-800/70 p-4 rounded-lg border-l-4 ${priorityColors[item.rank] || 'border-gray-600'} animate-fade-in-up`} style={{ animationDelay: `${item.rank * 100}ms` }}>
      <div className="flex justify-between items-start">
        <div>
          <span className="text-sm font-bold text-teal-400">PRIORITY #{item.rank}</span>
          <h3 className="text-lg font-semibold text-white">{item.title}</h3>
        </div>
        <div className="text-right flex-shrink-0 ml-4">
            <p className="font-mono text-xs bg-gray-900 px-2 py-1 rounded text-red-300">{item.vulnerability.split(' ')[0]}</p>
        </div>
      </div>
      <div className="text-sm text-gray-400 mt-2 grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1">
          <p><strong className="text-gray-300">Device:</strong> {item.device}</p>
          <p><strong className="text-gray-300">Location:</strong> {item.location}</p>
      </div>

      <div className="mt-4 p-3 bg-gray-900/50 rounded-md">
        <p className="text-sm text-gray-300"><strong className="text-teal-300">Reasoning:</strong> {item.reasoning}</p>
      </div>
      
      <div className="mt-4 flex justify-between items-center">
        <p className="text-sm text-gray-300"><strong className="text-gray-100">Action:</strong> {item.mitigation}</p>
        <button
          onClick={handleCreateTicket}
          disabled={ticketCreated}
          className={`flex items-center text-xs font-semibold px-3 py-1.5 rounded-md transition-all duration-200 ${
            ticketCreated 
              ? 'bg-green-600 text-white' 
              : `bg-${item.ticket.priority === 'P1' ? 'red' : 'orange'}-600/80 hover:bg-${item.ticket.priority === 'P1' ? 'red' : 'orange'}-700/80 text-white`
          }`}
        >
          {ticketCreated ? (
            <>
                <CheckCircleIcon className="h-4 w-4 mr-1.5" />
                Ticket INC12345 Created
            </>
          ) : (
            `Create ${item.ticket.priority} Ticket`
          )}
        </button>
      </div>
       <style>{`
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-up {
          animation: fade-in-up 0.5s ease-out forwards;
        }
      `}</style>
    </div>
  );
};


const PriorityList: React.FC<{ items: PriorityItem[], summary: string }> = ({ items, summary }) => {
  return (
    <div className="flex flex-col h-full">
      <div className="flex items-start mb-4">
        <ShieldCheckIcon className="h-10 w-10 text-green-400 flex-shrink-0" />
        <div className="ml-4">
            <h2 className="text-2xl font-bold text-white">Prioritized Actions</h2>
            <p className="text-gray-300">{summary}</p>
        </div>
      </div>
      <div className="flex-grow space-y-4 overflow-y-auto pr-2">
        {items.map(item => (
          <PriorityCard key={item.rank} item={item} />
        ))}
      </div>
    </div>
  );
};

export default PriorityList;
