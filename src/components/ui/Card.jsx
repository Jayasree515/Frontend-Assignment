import { useState, useEffect, useRef } from "react";
import Icons from "../../icons/Icons";

export default function Card({ title, description, date, onDelete }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    if (!menuOpen) return;
    const handleOutsideClick = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, [menuOpen]);

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-4 flex flex-col gap-2 shadow-sm hover:shadow-md transition-shadow">
      {/* Header row */}
      <div className="flex items-start justify-between gap-2">
        <span className="font-semibold text-[14px] text-gray-900 leading-snug">
          {title}
        </span>

        {/* Three-dot menu */}
        <div className="relative flex-shrink-0" ref={menuRef}>
          <button
            onClick={() => setMenuOpen((v) => !v)}
            className="p-1 rounded-md text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors"
            aria-label="Card options"
          >
            {Icons.dots}
          </button>

          {menuOpen && <CardDropdown onDelete={() => { setMenuOpen(false); onDelete(); }} />}
        </div>
      </div>

      {/* Description */}
      <p className="text-xs text-gray-500 leading-relaxed flex-1">{description}</p>

      {/* Divider + date */}
      <div className="border-t border-gray-100 mt-1 pt-2">
        <p className="text-[11px] text-gray-400">Created On: {date}</p>
      </div>
    </div>
  );
}

function CardDropdown({ onDelete }) {
  return (
    <div className="absolute top-full right-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg min-w-[130px] z-50 overflow-hidden">
      <button
        onClick={onDelete}
        className="flex items-center gap-2 w-full px-3 py-2.5 text-[13px] text-red-500 hover:bg-red-50 transition-colors"
      >
        {Icons.trash}
        Delete
      </button>
    </div>
  );
}
