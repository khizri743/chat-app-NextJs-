// src/components/Sidebar.tsx

import ChatListItem from "./ChatListItems";
import { CircleUserRound, MessageSquarePlus, Search } from "lucide-react";

// For now, we'll use hardcoded data. Later, this will come from a database.
const dummyChats = [
  {
    name: "Alice",
    lastMessage: "See you tomorrow!",
    timestamp: "10:48 AM",
    avatarUrl: "https://i.pravatar.cc/150?u=alice",
  },
  {
    name: "Next.js Devs",
    lastMessage: "Just pushed the update.",
    timestamp: "10:42 AM",
    avatarUrl: "https://i.pravatar.cc/150?u=group1",
  },
  {
    name: "Bob",
    lastMessage: "Haha, that was funny!",
    timestamp: "Yesterday",
    avatarUrl: "https://i.pravatar.cc/150?u=bob",
  },
  {
    name: "Design Team",
    lastMessage: "Can you check the new mockups?",
    timestamp: "Yesterday",
    avatarUrl: "https://i.pravatar.cc/150?u=group2",
  },
];

export default function Sidebar() {
  return (
    <div className="w-1/3 border-r border-gray-300 flex flex-col">
      {/* Sidebar Header */}
      <header className="bg-gray-100 p-3 flex justify-between items-center border-b border-gray-300">
        <CircleUserRound size={40} className="text-gray-600" />
        <div className="flex items-center space-x-4">
          <MessageSquarePlus
            size={24}
            className="text-gray-600 cursor-pointer"
          />
        </div>
      </header>

      {/* Search Bar */}
      <div className="p-3 bg-gray-50 border-b border-gray-300">
        <div className="relative">
          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
          />
          <input
            type="text"
            placeholder="Search or start new chat"
            className="w-full pl-10 pr-4 py-2 bg-gray-200 rounded-lg focus:outline-none"
          />
        </div>
      </div>

      {/* Chat List */}
      <div className="flex-1 overflow-y-auto">
        {dummyChats.map((chat, index) => (
          <ChatListItem
            key={index}
            name={chat.name}
            lastMessage={chat.lastMessage}
            timestamp={chat.timestamp}
            avatarUrl={chat.avatarUrl}
            // We'll make the first chat active for demonstration
            active={index === 1}
          />
        ))}
      </div>
    </div>
  );
}
