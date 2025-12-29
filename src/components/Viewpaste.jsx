import { useParams } from 'react-router-dom';
import { usePaste } from '../PasteContext';
import toast from 'react-hot-toast';
import { FaClipboard } from 'react-icons/fa';

const Viewpaste = () => {
  const { id } = useParams();
  
  // Get pastes from context instead of Redux
  const { pastes } = usePaste();
  const paste = pastes.find((p) => p._id === id);

  if (!paste) {
    return (
      <div className="px-6 py-10 max-w-3xl mx-auto text-white">
        <div className="border border-gray-700 rounded-xl p-6 bg-[#1f1f2b] shadow-md text-center">
          <p className="text-red-500">Paste not found</p>
        </div>
      </div>
    );
  }

  return (
    <div className="px-6 py-10 max-w-3xl mx-auto text-white">
      {/* Outer boundary box */}
      <div className="border border-gray-700 rounded-xl p-6 bg-[#1f1f2b] shadow-md">

        {/* Title input and clipboard icon in same line */}
        <div className="flex items-center justify-between mb-6">
          <input
            type="text"
            placeholder="Enter title here"
            value={paste.title}
            disabled
            className="flex-grow px-4 py-2 rounded-md bg-[#2a2a3b] border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder:text-gray-400 text-white"
          />

          <button
            onClick={() => {
              navigator.clipboard.writeText(paste?.content);
              toast.success("Copied to clipboard");
            }}
            className="text-white hover:text-blue-400 transition-colors ml-4"
          >
            <FaClipboard className="text-xl" />
          </button>
        </div>

        {/* Dots row */}
        <div className="flex gap-2 mb-4 px-[5px]">
          <span className="w-3 h-3 rounded-full bg-red-500"></span>
          <span className="w-3 h-3 rounded-full bg-yellow-400"></span>
          <span className="w-3 h-3 rounded-full bg-green-500"></span>
        </div>

        {/* Textarea below */}
        <div>
          <textarea
            value={paste.content}
            disabled
            placeholder="Enter content here"
            className="w-full h-64 px-4 py-2 rounded-md bg-[#2a2a3b] border border-gray-600 resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder:text-gray-400 text-white"
          ></textarea>
        </div>
      </div>
    </div>
  );
};

export default Viewpaste;
