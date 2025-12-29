import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { usePaste } from '../PasteContext';
import { FaClipboard, FaSave, FaEdit } from 'react-icons/fa';
import toast from 'react-hot-toast';

const Home = () => {
  const [title, setTitle] = useState('');
  const [value, setValue] = useState('');
  const [searchParams, setSearchParams] = useSearchParams();
  const pasteId = searchParams.get("pasteId");

  // Get functions from context instead of Redux
  const { pastes, addPaste, updatePaste } = usePaste();

  const createPaste = () => {
    const paste = {
      title: title,
      content: value,
      _id: pasteId || Date.now().toString(36),
      createdAt: new Date().toISOString()
    };

    if (pasteId) {
      // Update paste
      updatePaste(paste);
    } else {
      // Create new paste
      addPaste(paste);
    }

    // After creation or updation
    setTitle('');
    setValue('');
    setSearchParams({});
  };

  // Logic for update - display title and value if there is pasteId in route
  useEffect(() => {
    if (pasteId) {
      const paste = pastes.find((p) => p._id === pasteId);
      if (paste) {
        setTitle(paste.title);
        setValue(paste.content);
      }
    }
  }, [pasteId, pastes]);

  return (
    <div className="px-6 py-10 max-w-3xl mx-auto text-white">
      {/* Outer boundary box */}
      <div className="border border-gray-700 rounded-xl p-6 bg-[#1f1f2b] shadow-md">

        {/* Title input and button on same line */}
        <div className="flex items-center gap-4 mb-6">
          <input
            type="text"
            placeholder="Enter title here"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="flex-grow px-4 py-2 rounded-md bg-[#2a2a3b] border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder:text-gray-400"
          />

          <button
            onClick={createPaste}
            className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors flex items-center gap-2"
          >
            {pasteId ? <FaEdit /> : <FaSave />}
            {pasteId ? "Update Paste" : "Create My Paste"}
          </button>
        </div>

        {/* Dots + Paste icon in one line */}
        <div className="flex items-center justify-between mb-4 px-[5px]">
          <div className="flex gap-2">
            <span className="w-3 h-3 rounded-full bg-red-500"></span>
            <span className="w-3 h-3 rounded-full bg-yellow-400"></span>
            <span className="w-3 h-3 rounded-full bg-green-500"></span>
          </div>

          <button
            onClick={async () => {
              try {
                const text = await navigator.clipboard.readText();
                setValue((prev) => prev + text); // append to existing content
                toast.success("Copied from clipboard");
              } catch {
                toast.error("Failed to read clipboard");
              }
            }}
            className="text-white hover:text-blue-400 transition-colors"
          >
            <FaClipboard className="text-xl" />
          </button>
        </div>

        {/* Textarea below */}
        <div>
          <textarea
            value={value}
            placeholder="Enter content here"
            onChange={(e) => setValue(e.target.value)}
            className="w-full h-64 px-4 py-2 rounded-md bg-[#2a2a3b] border border-gray-600 resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder:text-gray-400"
          ></textarea>
        </div>

      </div>
    </div>
  );
};

export default Home;
