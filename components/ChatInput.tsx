import React, { useState, KeyboardEvent } from 'react';

interface ChatInputProps {
  onSend: (message: string) => void;
  isLoading: boolean;
}

const ChatInput: React.FC<ChatInputProps> = ({ onSend, isLoading }) => {
  const [input, setInput] = useState('');

  const handleSend = () => {
    if (input.trim() && !isLoading) {
      onSend(input.trim());
      setInput('');
    }
  };

  const handleKeyPress = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSend();
    }
  };

  return (
//     <div className="p-4 border-t border-gray-700">
//       <div className="flex items-center input-bg border border-gray-600 rounded-lg">
//         <input
//           type="text"
//           value={input}
//           onChange={(e) => setInput(e.target.value)}
//           onKeyPress={handleKeyPress}
//           placeholder={isLoading ? "AI is thinking..." : "Ask a follow-up or type your query..."}
//           disabled={isLoading}
//           className="flex-grow bg-transparent p-3 text-gray-200 placeholder-gray-500 focus:outline-none"
//         />
//         <button
//           onClick={handleSend}
//           disabled={isLoading || !input.trim()}
//           className={`text-white font-semibold rounded-circle transition-colors duration-200 ${
//             isLoading || !input.trim()
//               ? 'bg-gray-600 cursor-not-allowed'
//               : 'bg-teal-600 hover:bg-teal-700'
//           }`}
//         >
//           {isLoading ? (
//             <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
//                 <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
//                 <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
//             </svg>
//           ) : (
//             <span className="material-symbols-outlined">
// send
// </span>
//           )}
//         </button>
//       </div>
//     </div>

<div style={{borderRadius: '40px'}} className="p-4 input-p-bg">
  <div style={{borderWidth: '1px'}} className="
      flex items-center 
      input-bg border border-white 
      rounded-inp px-3 py-2
      shadow-lg transition-all duration-300
    "
  >
    {/* Input */}
    <input
      type="text"
      value={input}
      onChange={(e) => setInput(e.target.value)}
      onKeyPress={handleKeyPress}
      placeholder={isLoading ? "AI is thinking..." : "Ask a follow-up or type your query..."}
      disabled={isLoading}
      className="
        flex-grow bg-transparent px-3 py-2
        text-white placeholder-white
        focus:outline-none text-[15px]
      "
    />

    {/* Button */}
    <button
      onClick={handleSend}
      disabled={isLoading || !input.trim()}
      className={`
        ml-2 h-11 w-11 flex items-center justify-center
        rounded-circle transition-all duration-300
        ${
          isLoading || !input.trim()
            ? "bg-gray-700 cursor-not-allowed opacity-60"
            : "bg-teal-600 hover:bg-teal-500 active:scale-90 shadow-md"
        }
      `}
    >
      {isLoading ? (
        <svg
          className="animate-spin h-6 w-6 text-white"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          ></circle>
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
          ></path>
        </svg>
      ) : (
        <span className="material-symbols-outlined text-white text-[26px]">
          send
        </span>
      )}
    </button>
  </div>
</div>

  );
};

export default ChatInput;
