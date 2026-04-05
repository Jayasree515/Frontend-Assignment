import Icons from "../../icons/Icons";

export default function TopBar({ onMenuToggle }) {
  return (
    <header className="flex-shrink-0 flex items-center h-[52px] px-4 gap-3 bg-gradient-to-r from-[#1b1142] via-[#2b1b63] to-[#2a1d6b] shadow-[0_8px_20px_rgba(30,27,75,0.18)]">
      <button
        onClick={onMenuToggle}
        className="md:hidden text-indigo-300 hover:bg-white/10 p-1 rounded-md transition-colors flex-shrink-0"
        aria-label="Toggle navigation"
      >
        {Icons.hamburger}
      </button>

      {/* Brand */}
      <div className="flex items-center gap-2.5 min-w-[200px]">
        {/* Logo mark */}
        <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#5b6bff] to-[#6d28d9] flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
          W
        </div>
        <span className="font-semibold text-[15px] text-white">Worcspace</span>
        {/* Workspace pill */}
        <button className="flex items-center gap-1.5 bg-white/[0.12] hover:bg-white/[0.18] px-2.5 py-1 rounded-full text-xs text-indigo-100 cursor-pointer transition-colors border-0 outline-none">
          <span>Worcspace 1</span>
          {Icons.chevronDown}
        </button>
      </div>

      <div className="flex-1 hidden md:flex justify-center">
        <div className="flex items-center gap-2 px-3 py-[7px] rounded-full bg-white/[0.12] w-[360px] max-w-full text-indigo-300">
          {Icons.search}
          <input
            className="bg-transparent border-none outline-none text-[13px] text-white placeholder:text-indigo-300 w-full"
            placeholder="Search..."
          />
          <span className="text-xs text-indigo-300 flex-shrink-0 font-medium">⌘K</span>
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-3.5 ml-auto">
        <button
          className="text-indigo-300 hover:bg-white/10 p-1 rounded-md transition-colors border-0 outline-none"
          aria-label="Notifications"
        >
          {Icons.bell}
        </button>
        <div className="w-[30px] h-[30px] rounded-full bg-indigo-200 text-indigo-900 flex items-center justify-center font-bold text-xs flex-shrink-0 select-none">
          GK
        </div>
      </div>
    </header>
  );
}
