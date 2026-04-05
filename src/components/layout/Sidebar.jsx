import { NAV } from "../../data/constants";

export default function Sidebar({ isOpen, activePage, onNavChange }) {
  return (
    <aside
      className={[
        // Shared
        "bg-white border-r border-gray-200 flex flex-col overflow-y-auto scrollbar-thin text-[13px] shrink-0",
        "fixed top-0 left-0 h-full z-300 w-55",
        "shadow-[4px_0_20px_rgba(0,0,0,0.15)] transition-transform duration-250",
        isOpen ? "translate-x-0" : "-translate-x-full",
        "md:static md:translate-x-0 md:w-50 md:min-w-50 md:h-auto md:z-auto md:shadow-none",
      ].join(" ")}
    >
      <div className="pt-1.5 pb-4">
        {Object.entries(NAV).map(([group, items]) => (
          <div key={group} className="mt-4">
            {/* Group label */}
            <p className="px-4 pb-1.5 text-[10px] font-semibold tracking-widest text-gray-400 uppercase">
              {group}
            </p>

            {/* Nav items */}
            {items.map((item) => {
              const isActive = activePage === item.label;
              return (
                <div
                  key={item.label}
                  onClick={() => onNavChange(item.label)}
                  className={[
                    "flex items-center gap-2.5 py-1.75 cursor-pointer transition-colors select-none",
                    "border-l-[3px]",
                    isActive
                      ? "ml-0 mr-2 rounded-r-md bg-primary-light text-primary border-primary pl-4 pr-3"
                      : "mx-2 rounded-md text-gray-500 hover:bg-gray-50 border-transparent pl-3.25 pr-3",
                  ].join(" ")}
                >
                  <span className="flex-shrink-0">{item.icon}</span>
                  <span>{item.label}</span>
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </aside>
  );
}
