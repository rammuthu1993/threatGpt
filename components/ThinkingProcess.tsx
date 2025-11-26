import React, { useEffect, useState } from 'react';
import { BrainCircuitIcon } from './Icons';

interface ThinkingProcessProps {
  steps: string[];
}

const ThinkingProcess: React.FC<ThinkingProcessProps> = ({ steps }) => {
  const [visibleSteps, setVisibleSteps] = useState<string[]>([]);

  useEffect(() => {
    setVisibleSteps(steps);
  }, [steps]);
  
  return (
    <div className="flex flex-col h-full p-4">
      <div className="flex items-center mb-6">
        <div className="animate-pulse">
            <BrainCircuitIcon className="h-12 w-12 text-teal-400" />
        </div>
        <div className="ml-4">
            <h2 className="text-2xl font-bold text-white">AI Analyst at Work...</h2>
            <p className="text-gray-400">Showing the agent's real-time reasoning process.</p>
        </div>
      </div>

      <div className="flex-grow space-y-3 overflow-y-auto pr-4 -mr-4 text-gray-300 font-mono text-sm">
        {visibleSteps.map((step, index) => (
          <div key={index} className="flex items-start animate-fade-in-up" style={{ animationDelay: `${index * 100}ms` }}>
            <span className="text-teal-400 mr-3 mt-0.5">&gt;</span>
            <p>{step.replace('Thought: ', '')}</p>
          </div>
        ))}
         {steps.length > 0 && <div className="animate-pulse text-gray-500 pt-4">Awaiting final priority list...</div>}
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

export default ThinkingProcess;
