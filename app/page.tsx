import React from "react";
import Sidebar from "./components/sidebar";
import ChatListItems from "./components/ChatListItems";
import ChatArea from "./components/ChatArea";

const HomePage = () => {
  return (
    <div className="flex h-screen w-screen">
      <Sidebar />
      <ChatArea />
    </div>
  );
};

export default HomePage;
