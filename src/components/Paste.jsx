import React, { useState } from 'react';
import { usePaste } from '../PasteContext';
import toast from 'react-hot-toast';
import { NavLink } from 'react-router-dom';
import { FaEdit, FaEye, FaTrash, FaCopy, FaShareAlt, FaCalendarAlt, FaClipboardList } from 'react-icons/fa';

const Paste = () => {
  // Get pastes and deletePaste function from context
  const { pastes, deletePaste } = usePaste();
  const [searchTerm, setSearchTerm] = useState('');

  // Search filter
  const filteredData = pastes.filter((paste) =>
    paste.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDelete = (pasteId) => {
    deletePaste(pasteId);
  };

  return (
    <div className="max-w-5xl mx-auto mt-10 mb-16 border border-gray-700 rounded-2xl bg-[#1a1a24] shadow-lg px-6 py-8 text-white">
      {/* Header */}
      <div className="flex items-center justify-center gap-3 mb-8">
        <FaClipboardList className="text-blue-400 text-2xl" />
        <h1 className="text-3xl font-bold text-white tracking-wide">All Pastes</h1>
      </div>

      {/* Search */}
      <input
        type="search"
        placeholder="Search paste here..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="mb-8 w-full px-4 py-3 rounded-xl bg-[#2a2a3b] border border-gray-700 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />

      {/* Cards */}
      <div className="flex flex-col gap-6">
        {filteredData.length > 0 &&
          filteredData.map((paste) => {
            const formattedDate = new Date(paste.createdAt).toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            });

            return (
              <div
                key={paste._id}
                className="border border-gray-700 bg-[#232334] rounded-xl p-6 hover:shadow-md transition-all duration-300"
              >
                {/* Top: Title + Icons */}
                <div className="flex justify-between items-start">
                  <h2 className="text-2xl font-bold text-white capitalize tracking-tight leading-snug">
                    {paste.title}
                  </h2>

                  <div className="flex flex-col items-end gap-3">
                    {/* Action Icons */}
                    <div className="flex gap-3">
                      <NavLink to={`/?pasteId=${paste._id}`} title="Edit">
                        <FaEdit className="text-gray-300 hover:text-blue-400 cursor-pointer text-lg" />
                      </NavLink>
                      <NavLink to={`/pastes/${paste._id}`} title="View">
                        <FaEye className="text-gray-300 hover:text-green-400 cursor-pointer text-lg" />
                      </NavLink>
                      <button onClick={() => handleDelete(paste._id)} title="Delete">
                        <FaTrash className="text-gray-300 hover:text-red-500 cursor-pointer text-lg" />
                      </button>
                      <button
                        onClick={() => {
                          navigator.clipboard.writeText(paste.content);
                          toast.success("Copied to clipboard");
                        }}
                        title="Copy"
                      >
                        <FaCopy className="text-gray-300 hover:text-yellow-400 cursor-pointer text-lg" />
                      </button>
                      <button
                        onClick={() => {
                          const shareUrl = `${window.location.origin}/pastes/${paste._id}`;
                          navigator.clipboard.writeText(shareUrl);
                          toast.success("Share link copied!");
                        }}
                        title="Share"
                      >
                        <FaShareAlt className="text-gray-300 hover:text-purple-400 cursor-pointer text-lg" />
                      </button>
                    </div>

                    {/* Date */}
                    <div className="flex items-center gap-2 text-xs text-gray-400 mt-1">
                      <FaCalendarAlt className="text-gray-500" />
                      <span>{formattedDate}</span>
                    </div>
                  </div>
                </div>

                {/* Content Below Title */}
                <p className="text-sm text-gray-300 whitespace-pre-line mt-3 leading-relaxed text-left">
                  {paste.content}
                </p>
              </div>
            );
          })}
      </div>
    </div>
  );
};

export default Paste;
