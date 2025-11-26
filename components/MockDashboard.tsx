import React from 'react';
// FIX: Import HistoryIcon to resolve the 'Cannot find name' error.
import { AlertTriangleIcon, ShieldExclamationIcon, HistoryIcon } from './Icons';

// const StatCard: React.FC<{ title: string; value: string; icon: React.ReactNode; color: string }> = ({ title, value, icon, color }) => (
//   <div className={`p-6 rounded-lg border border-w card-bg ${color}`}>
//     <div className="flex items-center justify-between">
//       <div>
//         <p className="text-sm font-medium text-white">{title}</p>
//         <p className="text-4xl font-bold text-white">{value}</p>
//       </div>
//       <div className="text-gray-500">{icon}</div>
//     </div>
//   </div>
// );

const StatCard = ({ title, value, icon, color }) => {
  return (
    <div
      className={`
        relative rounded-2xl p-6 border card-bg
        shadow-xl transition-transform duration-300
        hover:-translate-y-2 hover:shadow-2xl
        overflow-hidden group
      `}
    >
      {/* Gradient Glow Background */}
      <div className="absolute inset-0 opacity-30 group-hover:opacity-60 transition-all duration-300 
                      bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 blur-2xl -z-10" />

      {/* ROW: Icon + Info */}
      <div className="flex items-center gap-4">
        
        {/* Icon */}
        <div className="h-14 w-14 flex items-center justify-center rounded-xl 
                        bg-white/20 group-hover:bg-white/30
                        shadow-inner backdrop-blur-md transition-all">
          {icon}
        </div>

        {/* Info Text */}
        <div>
          <p className="text-sm text-white tracking-wide">{title}</p>
          <h2 className="text-3xl font-bold text-white">{value}</h2>
        </div>

      </div>
    </div>
  );
};


const MockDashboard: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center h-full text-center">
        <div className="flex items-center text-red mb-6">
            <AlertTriangleIcon className="h-10 w-10 animate-pulse" />
            <h2 className="text-3xl font-bold ml-4">Security Operations Overload</h2>
        </div>
        <p className="text-secondary max-w-2xl mb-8">
            Your team is facing thousands of alerts from hundreds of devices. It's impossible to know what to fix first. This is the chaos that leads to critical vulnerabilities being missed.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-4xl">
            <StatCard 
                title="Critical Alerts" 
                value="1,128" 
                icon={<ShieldExclamationIcon className="h-12 w-12"/>}
                color="border-red-500/50"
            />
            <StatCard 
                title="High-Risk Devices" 
                value="214" 
                icon={<AlertTriangleIcon className="h-12 w-12"/>}
                color="border-orange-500/50"
            />
            <StatCard 
                title="Mean Time to Patch" 
                value="92 Days" 
                icon={<HistoryIcon className="h-12 w-12"/>}
                color="border-yellow-500/50"
            />
        </div>
         <div className="mt-10 text-gray-500">
            <h3 className="text-lg font-semibold text-secondary mb-4">The Problem: Where do you even begin?</h3>
            <p>Traditional tools provide data. They don't provide answers.</p>
        </div>
    </div>
  );
};

export default MockDashboard;