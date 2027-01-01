import React, { useContext, useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import ChatWindow from '../components/ChatWindow';
import useOtherUsers from '../hooks/useGetOtherUsers';

function MainLayout() {
  const [searchInp, setSearchInp] = useState("");
  useOtherUsers()
  return (
    <div className="h-screen bg-[#0d0f1b] flex flex-col overflow-hidden">
      <Navbar setSearchInp={setSearchInp} />
      {/* Main Content */}
      <div className="flex flex-1 min-h-0">
        <Sidebar searchInp={searchInp} setSearchInp={setSearchInp} />
        <ChatWindow />
      </div>
    </div>
  );
}

export default MainLayout;
