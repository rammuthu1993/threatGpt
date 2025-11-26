import React from 'react';
import { ShieldCheckIcon } from './Icons';

export const Header: React.FC = () => {
  return (
    <header className="bg-shade backdrop-blur-sm border-b border-gray-700 sticky top-0 z-10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
             <ShieldCheckIcon className="h-8 w-8 text-teal-400" />
            <h1 className="ml-3 text-2xl font-bold custom-text">
              iSteer <span className="font-light text-gray-400">AI Security Analyst</span>
            </h1>
          </div>
          <p className="text-sm text-gray-400 hidden md:block">AI Security Analyst as a Service</p>
        </div>
      </div>
    </header>
  );
};
