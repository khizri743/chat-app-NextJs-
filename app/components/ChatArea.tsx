// src/components/ChatArea.tsx

import {
  Search,
  Phone,
  MoreVertical,
  Mic,
  Paperclip,
  Smile,
} from "lucide-react";
import { Chat, Message } from "@/app/page"; // Import our types

// Define the props this component expects
type ChatAreaProps = {
  chat: Chat | null; // The chat can be null if none is selected
};

function ChatMessage({ message }: { message: Message }) {
  // Determine message alignment and color based on the sender
  const isMe = message.sender === "me";
  const alignment = isMe ? "self-end" : "self-start";
  const bgColor = isMe ? "bg-[#DCF8C6]" : "bg-white";

  return (
    <div className={`${alignment} max-w-lg`}>
      <div className={`${bgColor} p-3 rounded-lg shadow`}>
        <p className="text-sm">{message.text}</p>
        <p className="text-right text-xs text-gray-400 mt-1">
          {message.timestamp}
        </p>
      </div>
    </div>
  );
}

export default function ChatArea({ chat }: ChatAreaProps) {
  // If no chat is selected, show a welcome/placeholder screen
  if (!chat) {
    return (
      <div className="w-2/3 flex flex-col items-center justify-center bg-[#E5DDD5]">
        <h1 className="text-2xl text-gray-600">
          Select a chat to start messaging
        </h1>
        <p className="text-gray-500">WhatsApp Clone by Khizar</p>
      </div>
    );
  }

  // If a chat is selected, render the chat UI
  return (
    <div className="w-2/3 flex flex-col bg-[#E5DDD5]">
      {/* Chat Header */}
      <header className="bg-gray-100 p-3 flex justify-between items-center border-b border-gray-300">
        <div className="flex items-center">
          <img
            src={chat.avatarUrl}
            alt={`${chat.name}'s avatar`}
            className="w-10 h-10 rounded-full mr-4"
          />
          <div>
            <h2 className="font-semibold">{chat.name}</h2>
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
          {chat.messages.map((message) => (
            <ChatMessage key={message.id} message={message} />
          ))}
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
