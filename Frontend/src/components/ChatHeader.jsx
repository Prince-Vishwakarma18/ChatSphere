import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { setSelectedUser } from '../store/slice/userSlice';

function ChatHeader() {
  const dispatch = useDispatch()
  const { selectedUser, onlineUser } = useSelector((state) => state.user);
  const isOnline = onlineUser.some((user) => {
  return user === selectedUser?._id;
});
  if (!selectedUser) return null;

  return (
    <div className="py-3 px-4 border-b border-gray-800 flex items-center">
      {/* Back Button */}
      <button
        onClick={() => dispatch(setSelectedUser(null))}
        className="md:hidden mr-3 text-white hover:text-gray-400"
      >
        <ArrowLeft size={22} />
      </button>

      {/* User Profile */}
      <div className="flex items-center gap-3">
        <img
          src={selectedUser.profilePic || '/default-avatar.png'}
          alt={selectedUser.username}
          className="w-10 h-10 rounded-full object-cover"
        />

        <div>
          <h2 className="text-white font-semibold">{selectedUser.username}</h2>

          <p className={`text-sm ${isOnline ? 'text-green-400' : 'text-gray-400'}`}>
            {isOnline ? 'Online' : 'Offline'}
          </p>
        </div>
      </div>
    </div>
  );
}

export default ChatHeader;
