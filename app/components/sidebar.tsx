// src/components/Sidebar.tsx

import ChatListItem from "./ChatListItems";
import { CircleUserRound, MessageSquarePlus, Search } from "lucide-react";
import { Chat } from "@/app/page"; // Import the Chat type

// Define the props this component expects to receive
type SidebarProps = {
  chats: Chat[];
  selectedChat: Chat | null;
  onChatSelect: (chat: Chat) => void;
};

export default function Sidebar({
  chats,
  selectedChat,
  onChatSelect,
}: SidebarProps) {
  return (
    <div className="w-1/3 border-r border-gray-300 flex flex-col">
      {/* Header */}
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
        {chats.map((chat) => (
          <div key={chat.id} onClick={() => onChatSelect(chat)}>
            <ChatListItem
              name={chat.name}
              // Display the last message of the chat
              lastMessage={
                chat.messages[chat.messages.length - 1]?.text ||
                "No messages yet"
              }
              timestamp={
                chat.messages[chat.messages.length - 1]?.timestamp || ""
              }
              avatarUrl={chat.avatarUrl}
              // Set active if this chat's ID matches the selected chat's ID
              active={selectedChat?.id === chat.id}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
