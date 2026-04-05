export default function Button({
  children,
  onClick,
  variant = "primary",
  size = "md",
  disabled = false,
  className = "",
  type = "button",
}) {
  const base =
    "inline-flex items-center gap-1.5 font-medium rounded-lg transition-colors disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer border-0 outline-none";

  const variants = {
    primary: "bg-primary text-white hover:bg-primary-hover",
    ghost:   "bg-transparent text-gray-500 hover:bg-gray-100",
    danger:  "bg-transparent text-red-500 hover:bg-red-50",
  };

  const sizes = {
    sm: "text-xs px-3 py-1.5",
    md: "text-[13px] px-3.5 py-[7px]",
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
    >
      {children}
    </button>
  );
}
