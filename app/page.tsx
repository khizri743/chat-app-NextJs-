// src/app/page.tsx
"use client"; // This page is now interactive, so we need this directive

import Sidebar from "./components/sidebar";
import ChatArea from "./components/ChatArea";
import { useState } from "react";

// Define the shape of our data for better type-safety
export type Message = {
  id: number;
  text: string;
  timestamp: string;
  sender: "me" | "them";
};

export type Chat = {
  id: number;
  name: string;
  avatarUrl: string;
  messages: Message[];
};

// Our single source of truth for all chat data
const initialChats: Chat[] = [
  {
    id: 1,
    name: "Alice",
    avatarUrl: "https://i.pravatar.cc/150?u=alice",
    messages: [
      {
        id: 1,
        text: "Hey, are you free this weekend?",
        timestamp: "10:40 AM",
        sender: "them",
      },
      {
        id: 2,
        text: "Yeah, I think so! What do you have in mind?",
        timestamp: "10:41 AM",
        sender: "me",
      },
      {
        id: 3,
        text: "See you tomorrow!",
        timestamp: "10:48 AM",
        sender: "them",
      },
    ],
  },
  {
    id: 2,
    name: "Next.js Devs",
    avatarUrl: "https://i.pravatar.cc/150?u=group1",
    messages: [
      {
        id: 1,
        text: "Just pushed the update.",
        timestamp: "10:42 AM",
        sender: "them",
      },
      {
        id: 2,
        text: "Awesome, I'll take a look!",
        timestamp: "10:45 AM",
        sender: "me",
      },
    ],
  },
  {
    id: 3,
    name: "Bob",
    avatarUrl: "https://i.pravatar.cc/150?u=bob",
    messages: [
      {
        id: 1,
        text: "Haha, that was funny!",
        timestamp: "Yesterday",
        sender: "them",
      },
    ],
  },
];

export default function Home() {
  const [chats, setChats] = useState(initialChats);
  // This state will hold the currently selected chat object
  const [selectedChat, setSelectedChat] = useState<Chat | null>(null);

  return (
    <main className="flex h-screen w-screen">
      {/* We will pass the data and functions down as props */}
      <Sidebar
        chats={chats}
        selectedChat={selectedChat}
        onChatSelect={setSelectedChat}
      />
      <ChatArea chat={selectedChat} />
    </main>
  );
}
