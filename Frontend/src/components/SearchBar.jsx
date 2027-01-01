import { Search } from 'lucide-react';
import React from 'react'

function SearchBar({setSearchInp}) {
  return (
    <div className="flex relative w-full max-w-md">
      <Search
        size={21}
        className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
      />

      <input
        onChange={(e)=>setSearchInp(e.target.value.trim())}
        type="text"
        placeholder="Search users..."
        className="w-full bg-[#1a1c2b] text-white pl-12 pr-4 py-3 rounded-xl outline-none border border-gray-700 focus:border-violet-500 placeholder-gray-400"
      />
    </div>
  );
}

export default SearchBar
