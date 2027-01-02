import React, { useState } from 'react';
import { LogOut, ChevronDown, UserRound } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import SearchBar from './SearchBar';
import toast from 'react-hot-toast';
import { useDispatch, useSelector } from 'react-redux';
import { resetUser } from '../store/slice/userSlice';
import API from '../services/Api';

function Navbar({ setSearchInp }) {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { authUser } = useSelector((state)=>state.user);
  const [isOpen, setIsOpen] = useState(false);

  const handleLogout = async () => {
    try {
      await API.get('/auth/logout');
      dispatch(resetUser());
      navigate('/');
      toast.dismiss();
      toast.success("Logout successfully")
    } catch (error) {
      console.log('Logout Error:', error);
    }
  };

  return (
    <nav className="h-20 bg-[#0d0f1b] border-b border-gray-800 px-2 flex items-center justify-between">
      {/* Logo */}
      <div className="flex items-center gap-1">
        <div className=" ">
          <img
            className="h-10 w-10 sm:h-15 sm:w-15 rounded-full"
            src="/favicon.png"
            alt="Logo"
          />
        </div>

        <h1 className="text-lg sm:text-2xl font-bold text-white">
          Chat<span className="text-violet-500">Sphere</span>
        </h1>
      </div>

      {/* Search */}
      <div className="hidden sm:flex">
        <SearchBar setSearchInp={setSearchInp} />
      </div>

      {/* Profile Dropdown */}
      <div className="relative">
        <div
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center gap-3 cursor-pointer hover:bg-[#1a1c2b] p-2 rounded-xl"
        >
          <img
            src={authUser?.profilePic}
            alt="Profile"
            className="w-10 h-10 rounded-full object-cover border-2 border-violet-500"
          />

          <p className="text-white text-sm font-semibold uppercase">
            {authUser?.username?.slice(0, 6)}
          </p>

          <ChevronDown
            size={18}
            className={`text-gray-400 transition-transform ${
              isOpen ? 'rotate-180' : ''
            }`}
          />
        </div>

        {isOpen && (
          <div className="absolute right-0 top-full mt-2 w-48 bg-[#1a1c2b] border border-gray-700 rounded-xl shadow-xl p-2 z-50">
            <button
              onClick={() => {
                navigate('/profile');
                setIsOpen(false);
              }}
              className="flex items-center gap-3 w-full p-3 text-gray-300 hover:bg-violet-500/10 hover:text-violet-400 rounded-lg transition"
            >
              <UserRound size={18} />
              <span className="text-sm">My Profile</span>
            </button>

            <button
              onClick={handleLogout}
              className="flex items-center gap-3 w-full p-3 text-red-400 hover:bg-red-500/10 rounded-lg transition"
            >
              <LogOut size={18} />
              <span className="text-sm">Logout</span>
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
