

import { NavLink } from "react-router-dom";
import { FaHome, FaClipboardList } from "react-icons/fa";

export default function Navbar() {
  return (
    <nav className="w-full bg-[#2a2a3b] text-gray-200 shadow-md sticky top-0 z-50">
      <div className="max-w-6xl mx-auto flex items-center justify-between px-6 py-4">
        {/* Logo */}
        <h1 className="text-xl font-semibold tracking-wide text-white">
          NotesSaver
        </h1>

        {/* Navigation Links */}
        <div className="flex gap-6 text-sm">
          <NavLink
            to="/"
            className="flex items-center gap-2 px-3 py-2 rounded-md hover:bg-[#3a3a4b] transition-colors"
          >
            <FaHome className="text-blue-400" />
            Home
          </NavLink>

          <NavLink
            to="/pastes"
            className="flex items-center gap-2 px-3 py-2 rounded-md hover:bg-[#3a3a4b] transition-colors"
          >
            <FaClipboardList className="text-blue-400" />
            All Pastes
          </NavLink>
        </div>
      </div>
    </nav>
  );
}
