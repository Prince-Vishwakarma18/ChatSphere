import React, { useState } from 'react';
import Signin from './Signin';
import { X } from 'lucide-react';
import Signup from './Signup';

function AuthDrawer({ open, setOpen }) {
  if (!open) return null;
  const [isLogin, setIsLogin] = useState(true)

  return (
    <div
      onClick={() => setOpen(false)}
      className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-sm"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative h-full w-full max-w-md overflow-y-auto border-l border-white/10 bg-[#0B0F19] shadow-2xl"
      >
        {/* Close Button */}
        <button
          onClick={() => setOpen(false)}
          className="absolute right-5 top-5 z-10 rounded-full border border-white/10 p-2 text-gray-400 transition hover:bg-white/10 hover:text-white"
        >
          <X size={20} />
        </button>

        <div className="flex min-h-full items-center justify-center px-7 py-5">
          {isLogin ? <Signin setIsLogin={setIsLogin} /> : <Signup setIsLogin={setIsLogin} />}
        </div>
      </div>
    </div>
  );
}

export default AuthDrawer;
