import React, { useEffect, useRef } from 'react';
import Message from './Message';
import { useSelector } from 'react-redux';

function MessageList() {
  const { messages } = useSelector((state) => state.chat);
  const messageEndRef = useRef(null);

  useEffect(() => {
    messageEndRef.current?.scrollIntoView({
      behavior: 'smooth',
      block: 'end',
    });
  }, [messages]);

  return (
    <div className="flex-1 overflow-y-auto p-6 space-y-5">
      {messages.length === 0 ? (
        <p className="text-gray-400 text-center">
          No messages yet. Start a conversation!
        </p>
      ) : (
        messages.map((message) => (
          <Message key={message._id} message={message} />
        ))
      )}

      <div ref={messageEndRef} />
    </div>
  );
}

export default MessageList;
