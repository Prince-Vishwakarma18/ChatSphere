import React from 'react';
import {useSelector} from "react-redux"

function Message({ message }) {
  const { authUser, selectedUser } = useSelector((state) => state.user);

  if (!message || !authUser) return null;

  // User IDs
  const currentUserId = authUser._id || authUser.id;
  const senderId = message.senderId?._id || message.senderId;

  const isSender = String(senderId) === String(currentUserId);


  return (
    <div
      className={`flex items-end gap-3 mb-4 ${
        isSender ? 'justify-end' : 'justify-start'
      }`}
    >
      {/* Sender Avatar */}
      {!isSender && (
        <img
          src={selectedUser?.profilePic || '/default-avatar.png'}
          alt="User"
          className="w-9 h-9 rounded-full object-cover"
        />
      )}

      {/* Message Bubble */}
      <div
        className={`max-w-[70%] p-2 rounded-2xl text-white ${
          isSender
            ? 'bg-blue-800 rounded-tr-none'
            : 'bg-[#202234] rounded-tl-none'
        }`}
      >
        {message.text && <p>{message.text}</p>}

        {message.image && (
          <img
            src={message.image}
            alt="Message attachment"
            className="max-w-full max-h-60 rounded-lg mt-2 object-cover"
          />
        )}

        <span
          className={`text-xs block ${
            isSender ? 'text-violet-200' : 'text-gray-400'
          }`}
        >
          {message.createdAt &&
            new Date(message.createdAt).toLocaleTimeString([], {
              hour: '2-digit',
              minute: '2-digit',
            })}
        </span>
      </div>
    </div>
  );
}

export default Message;
