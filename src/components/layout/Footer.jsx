
export default function Footer({
  total,
  page,
  totalPages,
  rowsPerPage,
  onPageChange,
  onRowsChange,
}) {
  const navButtons = [
    { label: "«", title: "First page",    action: () => onPageChange(1),          disabled: page === 1          },
    { label: "‹", title: "Previous page", action: () => onPageChange(page - 1),   disabled: page === 1          },
    { label: "›", title: "Next page",     action: () => onPageChange(page + 1),   disabled: page === totalPages },
    { label: "»", title: "Last page",     action: () => onPageChange(totalPages), disabled: page === totalPages },
  ];

  return (
    <footer className="flex items-center justify-between px-6 py-3">
      {/* Left – row count */}
      <span className="text-[13px] text-gray-500 font-bold">{total} rows</span>

      {/* Right – pagination controls */}
      <div className="flex items-center gap-4 text-[13px] text-gray-600">
        {/* Rows-per-page selector */}
        <div className="flex items-center gap-2.5">
          <span className="text-gray-600 whitespace-nowrap font-bold">Rows per page</span>
          <RowsSelect value={rowsPerPage} onChange={onRowsChange} />
        </div>

        <div className="w-0.5 h-6 bg-gray-300"></div>

        {/* Page indicator */}
        <span className="text-gray-600 whitespace-nowrap font-bold">
          page {page} of {totalPages}
        </span>

        {/* Nav buttons */}
        <div className="flex items-center">
          {navButtons.map(({ label, title, action, disabled }) => (
            <button
              key={label}
              title={title}
              onClick={action}
              disabled={disabled}
              className={[
                "flex items-center justify-center w-7 h-7 border-t border-b border-r border-gray-300",
                "first:border-l first:rounded-l-md last:rounded-r-md",
                "text-[13px] text-gray-500 transition-colors bg-white",
                "hover:enabled:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed",
              ].join(" ")}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
    </footer>
  );
}

function RowsSelect({ value, onChange }) {
  return (
    <div className="relative flex items-center">
      <select
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="appearance-none bg-white border border-gray-300 rounded-md pl-2.5 pr-6 py-0.75 text-[13px] text-gray-600 cursor-pointer outline-none focus:border-primary transition-colors"
      >
        <option value={10}>10</option>
        <option value={20}>20</option>
        <option value={50}>50</option>
      </select>
      {/* Custom chevron */}
      <span className="pointer-events-none absolute right-1.5 text-gray-400 flex items-center">
        <svg width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </span>
    </div>
  );
}
