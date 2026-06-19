function Button({
  children,
  icon: Icon,
  variant = "primary",
  className = "",
  ...props
}) {
  const variants = {
    primary:
      "bg-[#155DFC] text-white border-[#155DFC] hover:bg-[#0F4FD6]",
    secondary:
      "bg-white text-[#0B1B35] border-[#DADDE3] hover:bg-[#F8FAFC]",
    call: "bg-white text-[#155DFC] border-[#93C5FD] hover:bg-[#EFF6FF]",
  };

  return (
    <button
      className={`inline-flex h-11 items-center justify-center gap-2 rounded-[10px] border px-4 text-sm font-semibold transition-colors ${variants[variant]} ${className}`}
      type="button"
      {...props}
    >
      {Icon ? <Icon size={17} strokeWidth={2.4} /> : null}
      <span>{children}</span>
    </button>
  );
}

export default Button;
