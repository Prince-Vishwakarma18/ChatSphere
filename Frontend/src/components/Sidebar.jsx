import React from 'react';
import { Circle } from 'lucide-react';
import SearchBar from './SearchBar';
import { useDispatch, useSelector } from 'react-redux';
import { setSelectedUser } from '../store/slice/userSlice';

function Sidebar({searchInp, setSearchInp}) {
  const dispatch = useDispatch();
  const { otherUser, selectedUser, onlineUser } = useSelector((state) => state.user);
  const filteredUsers = (otherUser ?? []).filter((user) =>
    user.username.toLowerCase().includes(searchInp.toLowerCase())
  );

  return (
    <aside
      className={`w-full md:w-80 h-full bg-[#111320] border-r border-gray-800 flex flex-col ${
        selectedUser ? 'hidden md:flex' : 'flex'
      }`}
    >
      <div className="p-2 sm:hidden">
        <SearchBar setSearchInp={setSearchInp} />
      </div>
      <div className="flex-1 overflow-y-auto p-2">
        {filteredUsers.map((user) => (
          <div
            key={user._id}
            onClick={() => dispatch(setSelectedUser(user))}
            className={`flex items-center gap-3 p-3 rounded-xl cursor-pointer hover:bg-white/5 transition mb-1 border-b border-white/30  ${
              selectedUser?._id === user._id ? 'bg-white/5' : 'bg-transparent'
            }`}
          >
            <div className="relative">
              <img
                src={user.profilePic}
                alt={user.fullname}
                className="w-12 h-12 rounded-full object-cover"
              />

              {onlineUser.includes(user._id) && (
                <Circle
                  size={12}
                  fill="green"
                  className="absolute bottom-0 right-0 text-green-500 border border-[#111320] rounded-full"
                />
              )}
            </div>

            <div className="flex-1 min-w-0">
              <h3 className="text-white font-medium text-sm">
                {user.username}
              </h3>
            </div>

            {onlineUser.includes(user._id) && (
              <span className="text-green-500 text-xs">Online</span>
            )}
          </div>
        ))}
      </div>
    </aside>
  );
}

export default Sidebar;
