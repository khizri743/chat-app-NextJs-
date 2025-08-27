// src/components/ChatArea.tsx

import {
  Search,
  Phone,
  MoreVertical,
  Mic,
  Paperclip,
  Smile,
} from "lucide-react";

export default function ChatArea() {
  return (
    <div className="w-2/3 flex flex-col bg-[#E5DDD5]">
      {/* Chat Header */}
      <header className="bg-gray-100 p-3 flex justify-between items-center border-b border-gray-300">
        <div className="flex items-center">
          <img
            src="https://i.pravatar.cc/150?u=group1"
            alt="Group avatar"
            className="w-10 h-10 rounded-full mr-4"
          />
          <div>
            <h2 className="font-semibold">Next.js Devs</h2>
            <p className="text-sm text-gray-500">Alice, Bob, You</p>
          </div>
        </div>
        <div className="flex items-center space-x-4">
          <Phone size={24} className="text-gray-600 cursor-pointer" />
          <Search size={24} className="text-gray-600 cursor-pointer" />
          <MoreVertical size={24} className="text-gray-600 cursor-pointer" />
        </div>
      </header>

      {/* Message Area */}
      <main className="flex-1 p-6 overflow-y-auto">
        <div className="flex flex-col space-y-2">
          {/* Received Message */}
          <div className="self-start max-w-lg">
            <div className="bg-white p-3 rounded-lg shadow">
              <p className="text-sm">Just pushed the update.</p>
              <p className="text-right text-xs text-gray-400 mt-1">10:42 AM</p>
            </div>
          </div>

          {/* Sent Message */}
          <div className="self-end max-w-lg">
            <div className="bg-[#DCF8C6] p-3 rounded-lg shadow">
              <p className="text-sm">Awesome, I'll take a look!</p>
              <p className="text-right text-xs text-gray-400 mt-1">10:45 AM</p>
            </div>
          </div>
        </div>
      </main>

      {/* Input Footer */}
      <footer className="bg-gray-100 p-3 flex items-center space-x-4">
        <Smile size={24} className="text-gray-600 cursor-pointer" />
        <Paperclip size={24} className="text-gray-600 cursor-pointer" />
        <input
          type="text"
          placeholder="Type a message"
          className="flex-1 p-2 rounded-lg focus:outline-none"
        />
        <Mic size={24} className="text-gray-600 cursor-pointer" />
      </footer>
    </div>
  );
}
