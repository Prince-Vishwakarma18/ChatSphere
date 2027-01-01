import React from 'react';

import ChatHeader from './ChatHeader';
import MessageList from './MessageList';
import MessageInput from './MessageInput';
import useMessages from '../hooks/useGetMessages';
import { useSelector } from 'react-redux';

function ChatWindow() {
  useMessages();
  const { selectedUser } = useSelector((state) => state.user);
  if (!selectedUser) {
    return (
      <div className="hidden md:flex flex-1 items-center justify-center bg-[#0d0f1b]">
        <div className="text-center">
          <h2 className="text-white text-xl font-semibold">
            Welcome to ChatSphere
          </h2>
          <p className="text-gray-400 mt-2">Select a user to start chatting</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-1 min-w-0 h-full flex-col bg-[#0d0f1b]">
      <ChatHeader />
      <MessageList />
      <MessageInput />
    </div>
  );
}

export default ChatWindow;
